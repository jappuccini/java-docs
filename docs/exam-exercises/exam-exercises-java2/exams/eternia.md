---
title: Eternia
description: ''
tags:
  [
    inheritance,
    generics,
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
aufbauen: den Kämpfern des Königreichs Eternia. Setze in jeder Aufgabe die weiß
hinterlegten Klassen um.

## Allgemeine Hinweise

Die folgenden Hinweise gelten für alle drei Aufgaben.

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden
- Die Klasse _Champion_, die Aufzählung _Faction_ sowie das Interface
  _Comparable_ sind in allen Aufgaben vorgegeben
- Die Aufzählung _Faction_ enthält weitere Werte, die im Klassendiagramm mit
  `...` angedeutet werden

## Aufgabe 1: Krieger verwalten

In dieser Aufgabe setzt du die Klassen _Warrior_ und _Eternia_ um. Sie bilden
die Grundlage für die beiden folgenden Aufgaben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klassen der Aufgabe. Die weiß
hinterlegten Klassen musst du selbst erstellen.

```mermaid
classDiagram
    Champion <|-- Warrior : extends
    Comparable~T~ <|.. Warrior : implements
    Warrior o-- Faction
    Eternia~T extends Warrior~ --> Warrior : uses

    class Faction {
        <<enumeration>>
        HEROIC_WARRIORS = Heroic Warriors, true, 100
        EVIL_WARRIORS = Evil Warriors, false, 80
        SNAKE_MEN = Snake Men, false, 60
        ...
        -description: String #123;final#125;
        -isHeroic: boolean #123;final#125;
        -powerLevel: int #123;final#125;
    }

    class Champion {
        -name: String #123;final#125;
        -powerPoints: int #123;final#125;
        +Champion(name: String, powerPoints: int)
        +getName() String
        +getPowerPoints() int
    }

    class Warrior {
        -faction: Faction #123;final#125;
        +Warrior(name: String, powerPoints: int, faction: Faction)
        +getFaction() Faction
        +compareTo(other: Warrior) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Eternia~T extends Warrior~ {
        <<record>>
        champions: Map~String, T~
        +getChampionByName(name: String) Optional~T~
        +getChampionsByFaction(faction: Faction) List~T~
    }

    style Warrior fill:#fff,stroke:#000
    style Eternia fill:#fff,stroke:#000
```

### Hinweis zur Klasse _Warrior_

Die Methode `int compareTo(other: Warrior)` soll so implementiert werden, dass
Krieger absteigend nach ihren Machtpunkten sortiert werden können.

### Hinweise zur Klasse _Eternia_

Die Schlüssel-Werte-Paare des Assoziativspeichers `champions` beinhalten als
Schlüssel den Namen sowie als Wert den dazugehörigen Krieger. Für die Methoden
gilt:

- Die Methode `Optional<T> getChampionByName(name: String)` soll den Krieger zum
  eingehenden Namen zurückgeben
- Die Methode `List<T> getChampionsByFaction(faction: Faction)` soll alle
  Krieger zur eingehenden Fraktion zurückgeben

## Aufgabe 2: Unit Tests

In dieser Aufgabe testest du die Klasse _Eternia_ mit JUnit 5 und Mockito. Die
Klassen aus Aufgabe 1 sind dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Testklasse und die Klassen, auf die sie
zugreift. Erstelle die weiß hinterlegte Testklasse.

```mermaid
classDiagram
    Eternia~T extends Warrior~ --o EterniaTest
    Warrior --o EterniaTest
    Champion <|-- Warrior : extends
    Comparable~T~ <|.. Warrior : implements
    Warrior o-- Faction

    class Faction {
        <<enumeration>>
        HEROIC_WARRIORS = Heroic Warriors, true, 100
        EVIL_WARRIORS = Evil Warriors, false, 80
        SNAKE_MEN = Snake Men, false, 60
        ...
        -description: String #123;final#125;
        -isHeroic: boolean #123;final#125;
        -powerLevel: int #123;final#125;
    }

    class Champion {
        -name: String #123;final#125;
        -powerPoints: int #123;final#125;
        +Champion(name: String, powerPoints: int)
        +getName() String
        +getPowerPoints() int
    }

    class Warrior {
        -faction: Faction #123;final#125;
        +Warrior(name: String, powerPoints: int, faction: Faction)
        +getFaction() Faction
        +compareTo(other: Warrior) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Eternia~T extends Warrior~ {
        <<record>>
        champions: Map~String, T~
        +getChampionByName(name: String) Optional~T~
        +getChampionsByFaction(faction: Faction) List~T~
    }

    class EterniaTest {
        <<test>>
        -heMan: Warrior #123;Mock#125;
        -skeletor: Warrior #123;Mock#125;
        -eternia: Eternia~Warrior~
        +setUp() void
        +testGetChampionByName() void
        +testGetChampionsByFaction() void
    }

    style EterniaTest fill:#fff,stroke:#000
```

### Hinweise zur Klasse _EterniaTest_

Die Testklasse besteht aus einer Lebenszyklus-Methode und zwei Testmethoden:

- Die Lebenszyklus-Methode `void setUp()` soll alle Mock-Objekte initialisieren,
  eine Eternia-Instanz erstellen, diese dem entsprechenden Attribut zuweisen und
  in der Eternia-Instanz für den Schlüssel _He-Man_ als Wert den Krieger `heMan`
  sowie für den Schlüssel _Skeletor_ als Wert den Krieger `skeletor` setzen
- Die Testmethode `void testGetChampionByName()` soll prüfen, ob beim Aufruf der
  Methode `Optional<T> getChampionByName(name: String)` auf die Eternia-Instanz
  mit dem Namen _Battle Cat_ ein leeres Optional und beim Aufruf mit dem Namen
  _Skeletor_ der Krieger `skeletor` als Optional zurückgegeben wird
- Die Testmethode `void testGetChampionsByFaction()` soll prüfen, ob beim Aufruf
  der Methode `List<T> getChampionsByFaction(faction: Faction)` auf die
  Eternia-Instanz mit der Fraktion `HEROIC_WARRIORS` eine Liste mit dem Krieger
  `heMan` als Eintrag zurückgegeben wird. Hierzu soll das Mock-Objekt `heMan`
  beim Aufruf der Methode `Faction getFaction()` den Wert `HEROIC_WARRIORS` und
  das Mock-Objekt `skeletor` den Wert `EVIL_WARRIORS` zurückgeben

## Aufgabe 3: Abfragen mit der Java Stream API

In dieser Aufgabe wertest du eine Liste von Kriegern mit der Java Stream API
aus. Die Klasse _Warrior_ aus Aufgabe 1 ist dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klasse _WarriorQueries_ und ihre
Abhängigkeiten. Erstelle die weiß hinterlegte Klasse.

```mermaid
classDiagram
    Champion <|-- Warrior : extends
    Comparable~T~ <|.. Warrior : implements
    Warrior o-- Faction
    Warrior --o WarriorQueries

    class Faction {
        <<enumeration>>
        HEROIC_WARRIORS = Heroic Warriors, true, 100
        EVIL_WARRIORS = Evil Warriors, false, 80
        SNAKE_MEN = Snake Men, false, 60
        ...
        -description: String #123;final#125;
        -isHeroic: boolean #123;final#125;
        -powerLevel: int #123;final#125;
    }

    class Champion {
        -name: String #123;final#125;
        -powerPoints: int #123;final#125;
        +Champion(name: String, powerPoints: int)
        +getName() String
        +getPowerPoints() int
    }

    class Warrior {
        -faction: Faction #123;final#125;
        +Warrior(name: String, powerPoints: int, faction: Faction)
        +getFaction() Faction
        +compareTo(other: Warrior) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class WarriorQueries {
        <<record>>
        warriors: List~Warrior~
        +getAllHeroicWarriorsSortedByPowerPoints() List~Warrior~
        +getAveragePowerPoints() double
        +getWarriorsByFaction() Map~Faction#44; List~Warrior~~
        +getTopWarriors(n: int) List~Warrior~
    }

    style WarriorQueries fill:#fff,stroke:#000
```

### Hinweise zur Klasse _WarriorQueries_

Die Klasse _WarriorQueries_ besteht aus vier Abfragemethoden:

- Die Methode `List<Warrior> getAllHeroicWarriorsSortedByPowerPoints()` soll
  alle heldenhaften Krieger absteigend sortiert nach ihren Machtpunkten
  zurückgeben
- Die Methode `double getAveragePowerPoints()` soll die durchschnittliche Anzahl
  an Machtpunkten aller Krieger zurückgeben. Für den Fall, dass kein
  Durchschnitt berechnet werden kann (leere Liste), soll die Ausnahme
  `NoSuchElementException` ausgelöst werden
- Die Methode `Map<Faction, List<Warrior>> getWarriorsByFaction()` soll alle
  Krieger gruppiert nach ihrer Fraktion zurückgeben
- Die Methode `List<Warrior> getTopWarriors(n: int)` soll die _n_ stärksten
  Krieger absteigend nach Machtpunkten sortiert zurückgeben
