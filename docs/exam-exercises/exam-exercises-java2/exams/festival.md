---
title: Festival
description: ''
tags:
  [
    records,
    comparators,
    maps,
    optionals,
    exceptions,
    enumerations,
    unit-tests,
    java-stream-api,
  ]
---

Diese Klausur besteht aus drei Aufgaben, die alle auf demselben Szenario
aufbauen: dem Spielplan eines Musikfestivals. Setze in jeder Aufgabe die weiß
hinterlegten Klassen um.

## Allgemeine Hinweise

Die folgenden Hinweise gelten für alle drei Aufgaben.

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden
- Die Ausnahmeklasse _DuplicatePerformanceException_ ist vorgegeben. Sie ist
  eine ungeprüfte Ausnahme und wird im Klassendiagramm nicht dargestellt
- Die Aufzählungen _MusicGenre_ und _StageSize_, die Klasse _Stage_ sowie das
  Interface _Comparable_ sind in allen Aufgaben vorgegeben

## Aufgabe 1: Spielplan verwalten

In dieser Aufgabe setzt du die Klassen _Performance_ und _Festival_ um. Sie
bilden die Grundlage für die beiden folgenden Aufgaben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klassen der Aufgabe. Die weiß
hinterlegten Klassen musst du selbst erstellen.

```mermaid
classDiagram
    MusicGenre --o Performance
    Stage --o Festival
    Performance --o Festival
    StageSize --o Stage
    Comparable~T~ <|.. Performance : implements

    class MusicGenre {
        <<enumeration>>
        ROCK = Rock
        POP = Pop
        JAZZ = Jazz
        METAL = Metal
        ELECTRONIC = Electronic
        -description: String #123;final#125;
        +toString() String
    }

    class StageSize {
        <<enumeration>>
        SMALL = Small
        MEDIUM = Medium
        LARGE = Large
        -description: String #123;final#125;
        +toString() String
    }

    class Stage {
        <<record>>
        name: String
        size: StageSize
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Performance {
        <<record>>
        bandName: String
        startTime: LocalTime
        genre: MusicGenre
        +compareTo(other: Performance) int
    }

    class Festival {
        <<record>>
        name: String
        schedule: Map~Performance, Stage~
        +addPerformance(performance: Performance, stage: Stage) void
        +getStageByBandName(bandName: String) Optional~Stage~
        +getPerformancesByGenre(genre: MusicGenre) List~Performance~
    }

    style Performance fill:#fff,stroke:#000
    style Festival fill:#fff,stroke:#000
```

### Hinweis zur Klasse _Performance_

Die Methode `int compareTo(other: Performance)` soll so implementiert werden,
dass Auftritte aufsteigend nach ihrer Startzeit sortiert werden können.

### Hinweise zur Klasse _Festival_

Die Schlüssel-Werte-Paare des Assoziativspeichers `schedule` beinhalten als
Schlüssel den Auftritt sowie als Wert die dazugehörige Bühne. Für die Methoden
gilt:

- Die Methode
  `void addPerformance(performance: Performance, stage: Stage) throws DuplicatePerformanceException`
  soll einen neuen Schlüssel-Werte-Eintrag im Spielplan anlegen. Existiert der
  Auftritt bereits im Spielplan, soll die Ausnahme
  `DuplicatePerformanceException` ausgelöst werden
- Die Methode `Optional<Stage> getStageByBandName(bandName: String)` soll die
  Bühne zum eingehenden Bandnamen zurückgeben
- Die Methode `List<Performance> getPerformancesByGenre(genre: MusicGenre)` soll
  alle Auftritte des eingehenden Genres aufsteigend sortiert nach der Startzeit
  zurückgeben

## Aufgabe 2: Unit Tests

In dieser Aufgabe testest du die Klasse _Festival_ mit JUnit 5 und Mockito. Die
Klassen aus Aufgabe 1 sind dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Testklasse und die Klassen, auf die sie
zugreift. Erstelle die weiß hinterlegte Testklasse.

```mermaid
classDiagram
    Festival --o FestivalTest
    Performance --o FestivalTest
    Stage --o FestivalTest
    MusicGenre --o Performance
    StageSize --o Stage
    Comparable~T~ <|.. Performance : implements

    class MusicGenre {
        <<enumeration>>
        ROCK = Rock
        POP = Pop
        JAZZ = Jazz
        METAL = Metal
        ELECTRONIC = Electronic
        -description: String #123;final#125;
        +toString() String
    }

    class StageSize {
        <<enumeration>>
        SMALL = Small
        MEDIUM = Medium
        LARGE = Large
        -description: String #123;final#125;
        +toString() String
    }

    class Stage {
        <<record>>
        name: String
        size: StageSize
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Performance {
        <<record>>
        bandName: String
        startTime: LocalTime
        genre: MusicGenre
        +compareTo(other: Performance) int
    }

    class Festival {
        <<record>>
        name: String
        schedule: Map~Performance, Stage~
        +addPerformance(performance: Performance, stage: Stage) void
        +getStageByBandName(bandName: String) Optional~Stage~
        +getPerformancesByGenre(genre: MusicGenre) List~Performance~
    }

    class FestivalTest {
        <<test>>
        -festival: Festival
        -performanceA: Performance #123;Mock#125;
        -performanceB: Performance #123;Mock#125;
        -stageLarge: Stage #123;Mock#125;
        +setUp() void
        +addPerformanceDuplicateThrows() void
        +getPerformancesByGenreReturnsMatchingPerformances() void
    }

    style FestivalTest fill:#fff,stroke:#000
```

### Hinweise zur Klasse _FestivalTest_

Die Testklasse besteht aus einer Lebenszyklus-Methode und zwei Testmethoden:

- Die Lebenszyklus-Methode `void setUp()` soll alle Mock-Objekte initialisieren,
  ein Festival erstellen und dieses dem entsprechenden Attribut zuweisen.
  Anschließend soll der Auftritt `performanceA` mit der Bühne `stageLarge` sowie
  der Auftritt `performanceB` mit der Bühne `stageLarge` zum Festival
  hinzugefügt werden. Außerdem sollen die Mock-Objekte so konfiguriert werden,
  dass `performanceA` die Startzeit _12:00 Uhr_ und das Genre `ROCK` sowie
  `performanceB` das Genre `POP` und die Startzeit _09:00 Uhr_ zurückgibt.
  Zusätzlich soll `stageLarge` beim Aufruf der Methode `size()` die Bühnengröße
  `LARGE` zurückgeben
- Die Testmethode `void addPerformanceDuplicateThrows()` soll prüfen, ob beim
  erneuten Hinzufügen des bereits vorhandenen Auftritts `performanceA` die
  Ausnahme `DuplicatePerformanceException` ausgelöst wird
- Die Testmethode `void getPerformancesByGenreReturnsMatchingPerformances()`
  soll prüfen, ob beim Aufruf der Methode
  `List<Performance> getPerformancesByGenre(genre: MusicGenre)` mit dem Genre
  `ROCK` eine Liste mit einem Eintrag zurückgegeben wird, wobei `performanceA`
  an erster Stelle steht

## Aufgabe 3: Abfragen mit der Java Stream API

In dieser Aufgabe wertest du den Spielplan eines Festivals mit der Java Stream
API aus. Die Klassen _Performance_ und _Stage_ sind dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klasse _FestivalQueries_ und ihre
Abhängigkeiten. Erstelle die weiß hinterlegte Klasse.

```mermaid
classDiagram
    Performance --o FestivalQueries
    Stage --o FestivalQueries
    MusicGenre --o Performance
    StageSize --o Stage
    Comparable~T~ <|.. Performance : implements

    class MusicGenre {
        <<enumeration>>
        ROCK = Rock
        POP = Pop
        JAZZ = Jazz
        METAL = Metal
        ELECTRONIC = Electronic
        -description: String #123;final#125;
        +toString() String
    }

    class StageSize {
        <<enumeration>>
        SMALL = Small
        MEDIUM = Medium
        LARGE = Large
        -description: String #123;final#125;
        +toString() String
    }

    class Stage {
        <<record>>
        name: String
        size: StageSize
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Performance {
        <<record>>
        bandName: String
        startTime: LocalTime
        genre: MusicGenre
        +compareTo(other: Performance) int
    }

    class FestivalQueries {
        <<record>>
        schedule: Map~Performance, Stage~
        +getAllBandNamesSorted() List~String~
        +getAllStagesSortedByName() List~Stage~
        +getPerformancesByStartTime() Map~LocalTime#44; List~Performance~~
        +numberOfPerformancesByStageSize(size: StageSize) long
    }

    style FestivalQueries fill:#fff,stroke:#000
```

### Hinweise zur Klasse _FestivalQueries_

Die Klasse _FestivalQueries_ besteht aus vier Abfragemethoden:

- Die Methode `List<String> getAllBandNamesSorted()` soll die Bandnamen aller
  Auftritte ohne Dopplungen aufsteigend sortiert zurückgeben
- Die Methode `List<Stage> getAllStagesSortedByName()` soll alle Bühnen ohne
  Dopplungen aufsteigend sortiert nach ihrem Namen zurückgeben
- Die Methode `Map<LocalTime, List<Performance>> getPerformancesByStartTime()`
  soll alle Auftritte gruppiert nach ihrer Startzeit zurückgeben
- Die Methode `long numberOfPerformancesByStageSize(size: StageSize)` soll die
  Anzahl der Auftritte im Spielplan zurückgeben, deren Bühne die eingehende
  Bühnengröße besitzt
