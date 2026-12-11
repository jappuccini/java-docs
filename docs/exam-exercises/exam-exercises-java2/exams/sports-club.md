---
title: Sportverein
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
aufbauen: der Mitgliederverwaltung eines Sportvereins. Setze in jeder Aufgabe
die weiß hinterlegten Klassen um.

## Allgemeine Hinweise

Die folgenden Hinweise gelten für alle drei Aufgaben.

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden
- Die Ausnahmeklasse _DuplicateMemberException_ ist vorgegeben. Sie ist eine
  geprüfte Ausnahme mit der Nachricht _Member already exists_ und wird im
  Klassendiagramm nicht dargestellt
- Die Aufzählungen _SportType_ und _MembershipLevel_ sowie das Interface
  _Comparable_ sind in allen Aufgaben vorgegeben

## Aufgabe 1: Mitgliederverwaltung

In dieser Aufgabe setzt du die Klassen _Member_ und _SportsClub_ um. Sie bilden
die Grundlage für die beiden folgenden Aufgaben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klassen der Aufgabe. Die weiß
hinterlegten Klassen musst du selbst erstellen.

```mermaid
classDiagram
    SportType --o Member
    MembershipLevel --o Member
    Member --o SportsClub
    Comparable~T~ <|.. Member : implements

    class SportType {
        <<enumeration>>
        FOOTBALL = Football
        SWIMMING = Swimming
        TENNIS = Tennis
        ATHLETICS = Athletics
        -description: String #123;final#125;
        +getDescription() String
        +toString() String
    }

    class MembershipLevel {
        <<enumeration>>
        JUNIOR = Junior
        ADULT = Adult
        SENIOR = Senior
        -monthlyFee: double #123;final#125;
        +getMonthlyFee() double
        +toString() String
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Member {
        <<record>>
        memberId: String
        fullName: String
        sport: SportType
        level: MembershipLevel
        +compareTo(other: Member) int
    }

    class SportsClub {
        <<record>>
        name: String
        members: Map~String, Member~
        +addMember(member: Member) void
        +getMemberById(memberId: String) Optional~Member~
        +getMembersBySport(sport: SportType) List~Member~
    }

    style Member fill:#fff,stroke:#000
    style SportsClub fill:#fff,stroke:#000
```

### Hinweis zur Klasse _Member_

Die Methode `int compareTo(other: Member)` soll so implementiert werden, dass
Mitglieder aufsteigend nach ihrem vollständigen Namen sortiert werden können.

### Hinweise zur Klasse _SportsClub_

Die Schlüssel-Werte-Paare des Assoziativspeichers `members` beinhalten als
Schlüssel die Mitglieds-ID sowie als Wert das dazugehörige Mitglied. Für die
Methoden gilt:

- Die Methode `void addMember(member: Member) throws DuplicateMemberException`
  soll einen neuen Schlüssel-Werte-Eintrag im Assoziativspeicher anlegen.
  Existiert das Mitglied bereits (d. h. die Mitglieds-ID ist bereits als
  Schlüssel vorhanden), soll die Ausnahme `DuplicateMemberException` ausgelöst
  werden
- Die Methode `Optional<Member> getMemberById(memberId: String)` soll das
  Mitglied zur eingehenden Mitglieds-ID zurückgeben
- Die Methode `List<Member> getMembersBySport(sport: SportType)` soll alle
  Mitglieder der eingehenden Sportart aufsteigend sortiert nach ihrem
  vollständigen Namen zurückgeben

## Aufgabe 2: Unit Tests

In dieser Aufgabe testest du die Klasse _SportsClub_ mit JUnit 5 und Mockito.
Die Klassen aus Aufgabe 1 sind dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Testklasse und die Klassen, auf die sie
zugreift. Erstelle die weiß hinterlegte Testklasse.

```mermaid
classDiagram
    SportsClub --o SportsClubTest
    Member --o SportsClubTest
    SportType --o Member
    MembershipLevel --o Member
    Comparable~T~ <|.. Member : implements

    class SportType {
        <<enumeration>>
        FOOTBALL = Football
        SWIMMING = Swimming
        TENNIS = Tennis
        ATHLETICS = Athletics
        -description: String #123;final#125;
        +getDescription() String
        +toString() String
    }

    class MembershipLevel {
        <<enumeration>>
        JUNIOR = Junior
        ADULT = Adult
        SENIOR = Senior
        -monthlyFee: double #123;final#125;
        +getMonthlyFee() double
        +toString() String
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Member {
        <<record>>
        memberId: String
        fullName: String
        sport: SportType
        level: MembershipLevel
        +compareTo(other: Member) int
    }

    class SportsClub {
        <<record>>
        name: String
        members: Map~String, Member~
        +addMember(member: Member) void
        +getMemberById(memberId: String) Optional~Member~
        +getMembersBySport(sport: SportType) List~Member~
    }

    class SportsClubTest {
        <<test>>
        -club: SportsClub
        -memberA: Member #123;Mock#125;
        -memberB: Member #123;Mock#125;
        +setUp() void
        +addMemberDuplicateThrows() void
        +getMembersBySportReturnsMatchingMembers() void
    }

    style SportsClubTest fill:#fff,stroke:#000
```

### Hinweise zur Klasse _SportsClubTest_

Die Testklasse besteht aus einer Lebenszyklus-Methode und zwei Testmethoden:

- Die Lebenszyklus-Methode `void setUp()` soll alle Mock-Objekte initialisieren
  und so konfigurieren, dass `memberA` die Mitglieds-ID _M001_, den
  vollständigen Namen _Anna Müller_ und die Sportart `TENNIS` sowie `memberB`
  die Mitglieds-ID _M002_, den vollständigen Namen _Bernd Schmidt_ und die
  Sportart `FOOTBALL` zurückgibt. Anschließend soll ein Sportverein erstellt,
  dem entsprechenden Attribut zugewiesen und die Mitglieder `memberA` sowie
  `memberB` zum Sportverein hinzugefügt werden
- Die Testmethode `void addMemberDuplicateThrows()` soll prüfen, ob beim
  erneuten Hinzufügen des bereits vorhandenen Mitglieds `memberA` die Ausnahme
  `DuplicateMemberException` ausgelöst wird
- Die Testmethode `void getMembersBySportReturnsMatchingMembers()` soll prüfen,
  ob beim Aufruf der Methode `List<Member> getMembersBySport(sport: SportType)`
  mit der Sportart `TENNIS` eine Liste mit einem Eintrag zurückgegeben wird,
  wobei `memberA` an erster Stelle steht

## Aufgabe 3: Abfragen mit der Java Stream API

In dieser Aufgabe wertest du die Mitglieder eines Sportvereins mit der Java
Stream API aus. Die Klasse _Member_ aus Aufgabe 1 ist dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klasse _SportsClubQueries_ und ihre
Abhängigkeiten. Erstelle die weiß hinterlegte Klasse.

```mermaid
classDiagram
    Member --o SportsClubQueries
    SportType --o Member
    MembershipLevel --o Member
    Comparable~T~ <|.. Member : implements

    class SportType {
        <<enumeration>>
        FOOTBALL = Football
        SWIMMING = Swimming
        TENNIS = Tennis
        ATHLETICS = Athletics
        -description: String #123;final#125;
        +getDescription() String
        +toString() String
    }

    class MembershipLevel {
        <<enumeration>>
        JUNIOR = Junior
        ADULT = Adult
        SENIOR = Senior
        -monthlyFee: double #123;final#125;
        +getMonthlyFee() double
        +toString() String
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class Member {
        <<record>>
        memberId: String
        fullName: String
        sport: SportType
        level: MembershipLevel
        +compareTo(other: Member) int
    }

    class SportsClubQueries {
        <<record>>
        members: Map~String, Member~
        +getAllFullNamesSorted() List~String~
        +getMembersByLevel(level: MembershipLevel) List~Member~
        +getAverageMonthlyFee() OptionalDouble
        +getMembersBySport() Map~SportType, List~Member~~
    }

    style SportsClubQueries fill:#fff,stroke:#000
```

### Hinweise zur Klasse _SportsClubQueries_

Die Klasse _SportsClubQueries_ besteht aus vier Abfragemethoden:

- Die Methode `List<String> getAllFullNamesSorted()` soll die vollständigen
  Namen aller Mitglieder ohne Dopplungen aufsteigend sortiert zurückgeben
- Die Methode `List<Member> getMembersByLevel(level: MembershipLevel)` soll alle
  Mitglieder der eingehenden Mitgliedsstufe zurückgeben
- Die Methode `OptionalDouble getAverageMonthlyFee()` soll den
  durchschnittlichen Monatsbeitrag aller Mitglieder zurückgeben
- Die Methode `Map<SportType, List<Member>> getMembersBySport()` soll alle
  Mitglieder gruppiert nach ihrer Sportart zurückgeben
