---
title: Fluggesellschaft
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
aufbauen: der Flotte einer Fluggesellschaft. Setze in jeder Aufgabe die weiß
hinterlegten Klassen um.

## Allgemeine Hinweise

Die folgenden Hinweise gelten für alle drei Aufgaben.

- Aus Gründen der Übersicht werden im Klassendiagramm keine Object-Methoden und
  keine Getter der Aufzählung _AircraftType_ dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden
- Die Klasse _Aircraft_, die Aufzählung _AircraftType_ sowie das Interface
  _Comparable_ sind in allen Aufgaben vorgegeben
- Die Aufzählung _AircraftType_ enthält weitere Werte, die im Klassendiagramm
  mit `...` angedeutet werden

## Aufgabe 1: Flotte verwalten

In dieser Aufgabe setzt du die Klassen _Airliner_ und _AirlineFleet_ um. Sie
bilden die Grundlage für die beiden folgenden Aufgaben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klassen der Aufgabe. Die weiß
hinterlegten Klassen musst du selbst erstellen.

```mermaid
classDiagram
    AirlineFleet~T extends Aircraft~ --> Aircraft : uses
    Aircraft <|-- Airliner : extends
    Comparable~T~ <|.. Airliner : implements
    Airliner o-- AircraftType

    class AircraftType {
        <<enumeration>>
        NARROWBODY = narrowbody, 180, true
        WIDEBODY = widebody, 350, false
        REGIONAL = regional, 80, true
        ...
        -description: String #123;final#125;
        -maxPassengers: int #123;final#125;
        -shortHaul: boolean #123;final#125;
    }

    class Aircraft {
        <<abstract>>
        -registrationCode: String #123;final#125;
        -deliveryDate: LocalDate #123;final#125;
        +Aircraft(registrationCode: String, deliveryDate: LocalDate)
        +getRegistrationCode() String
        +getDeliveryDate() LocalDate
    }

    class Airliner {
        -aircraftType: AircraftType #123;final#125;
        +Airliner(registrationCode: String, deliveryDate: LocalDate, aircraftType: AircraftType)
        +getAircraftType() AircraftType
        +compareTo(other: Airliner) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }


    class AirlineFleet~T extends Aircraft~ {
        <<record>>
        aircraft: Map~String, T~
        +getAircraftByRegistrationCode(registrationCode: String) Optional~T~
        +getAircraftByDeliveryYear(deliveryYear: int) List~T~
    }

    style Airliner fill:#fff,stroke:#000
    style AirlineFleet fill:#fff,stroke:#000
```

### Hinweis zur Klasse _Airliner_

Die Methode `int compareTo(other: Airliner)` soll so implementiert werden, dass
Flugzeuge aufsteigend nach der maximalen Passagieranzahl ihres Flugzeugtyps
sortiert werden können.

### Hinweise zur Klasse _AirlineFleet_

Die Schlüssel-Werte-Paare des Assoziativspeichers `aircraft` beinhalten als
Schlüssel den Registrierungscode sowie als Wert das dazugehörige Flugzeug. Für
die Methoden gilt:

- Die Methode
  `Optional<T> getAircraftByRegistrationCode(registrationCode: String)` soll das
  Flugzeug zum eingehenden Registrierungscode zurückgeben
- Die Methode `List<T> getAircraftByDeliveryYear(deliveryYear: int)` soll alle
  Flugzeuge zum eingehenden Lieferjahr zurückgeben

## Aufgabe 2: Unit Tests

In dieser Aufgabe testest du die Klasse _AirlineFleet_ mit JUnit 5 und Mockito.
Die Klassen aus Aufgabe 1 sind dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Testklasse und die Klassen, auf die sie
zugreift. Erstelle die weiß hinterlegte Testklasse.

```mermaid
classDiagram
    AirlineFleet --o AirlineFleetTest
    Airliner --o AirlineFleetTest
    Aircraft <|-- Airliner : extends
    Comparable~T~ <|.. Airliner : implements
    Airliner o-- AircraftType

    class AircraftType {
        <<enumeration>>
        NARROWBODY = narrowbody, 180, true
        WIDEBODY = widebody, 350, false
        REGIONAL = regional, 80, true
        ...
        -description: String #123;final#125;
        -maxPassengers: int #123;final#125;
        -shortHaul: boolean #123;final#125;
    }

    class Aircraft {
        <<abstract>>
        -registrationCode: String #123;final#125;
        -deliveryDate: LocalDate #123;final#125;
        +Aircraft(registrationCode: String, deliveryDate: LocalDate)
        +getRegistrationCode() String
        +getDeliveryDate() LocalDate
    }

    class Airliner {
        -aircraftType: AircraftType #123;final#125;
        +Airliner(registrationCode: String, deliveryDate: LocalDate, aircraftType: AircraftType)
        +getAircraftType() AircraftType
        +compareTo(other: Airliner) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }


    class AirlineFleet~T extends Aircraft~ {
        <<record>>
        aircraft: Map~String, T~
        +getAircraftByRegistrationCode(registrationCode: String) Optional~T~
        +getAircraftByDeliveryYear(deliveryYear: int) List~T~
    }

    class AirlineFleetTest {
        <<test>>
        -a320: Airliner #123;Mock#125;
        -b777: Airliner #123;Mock#125;
        -fleet: AirlineFleet~Airliner~
        +setUp() void
        +testGetAircraftByRegistrationCode() void
        +testGetAircraftByDeliveryYear() void
    }

    style AirlineFleetTest fill:#fff,stroke:#000
```

### Hinweise zur Klasse _AirlineFleetTest_

Die Testklasse besteht aus einer Lebenszyklus-Methode und zwei Testmethoden:

- Die Lebenszyklus-Methode `void setUp()` soll alle Mock-Objekte initialisieren,
  eine Flugzeugflotte erstellen, diese Flugzeugflotte dem entsprechenden
  Attribut zuweisen und in der Flugzeugflotte für den Schlüssel `D-AIBL` als
  Wert den Airliner `a320` sowie für den Schlüssel `D-ALBB` als Wert den
  Airliner `b777` setzen
- Die Testmethode `void testGetAircraftByRegistrationCode()` soll prüfen, ob
  beim Aufruf der Methode
  `Optional<T> getAircraftByRegistrationCode(registrationCode: String)` auf die
  Flugzeugflotte mit dem Registrierungscode _D-AXXX_ ein leeres Optional und
  beim Aufruf mit dem Registrierungscode _D-ALBB_ der Airliner `b777` als
  Optional zurückgegeben wird
- Die Testmethode `void testGetAircraftByDeliveryYear()` soll prüfen, ob beim
  Aufruf der Methode `List<T> getAircraftByDeliveryYear(deliveryYear: int)` auf
  die Flugzeugflotte mit dem Wert _2018_ eine Liste mit dem Airliner `a320` als
  Eintrag zurückgegeben wird. Hierzu soll das Mock-Objekt `a320` beim Aufruf der
  Methode `LocalDate getDeliveryDate()` das Datum _15.03.2018_ und das
  Mock-Objekt `b777` das Datum _22.11.2021_ zurückgeben

## Aufgabe 3: Abfragen mit der Java Stream API

In dieser Aufgabe wertest du eine Liste von Flugzeugen mit der Java Stream API
aus. Die Klasse _Airliner_ aus Aufgabe 1 ist dabei vorgegeben.

### Klassendiagramm

Das folgende Klassendiagramm zeigt die Klasse _AirlinerQueries_ und ihre
Abhängigkeiten. Erstelle die weiß hinterlegte Klasse.

```mermaid
classDiagram
    Aircraft <|-- Airliner : extends
    Comparable~T~ <|.. Airliner : implements
    Airliner o-- AircraftType
    Airliner --o AirlinerQueries

    class AircraftType {
        <<enumeration>>
        NARROWBODY = narrowbody, 180, true
        WIDEBODY = widebody, 350, false
        REGIONAL = regional, 80, true
        ...
        -description: String #123;final#125;
        -maxPassengers: int #123;final#125;
        -shortHaul: boolean #123;final#125;
    }

    class Aircraft {
        <<abstract>>
        -registrationCode: String #123;final#125;
        -deliveryDate: LocalDate #123;final#125;
        +Aircraft(registrationCode: String, deliveryDate: LocalDate)
        +getRegistrationCode() String
        +getDeliveryDate() LocalDate
    }

    class Airliner {
        -aircraftType: AircraftType #123;final#125;
        +Airliner(registrationCode: String, deliveryDate: LocalDate, aircraftType: AircraftType)
        +getAircraftType() AircraftType
        +compareTo(other: Airliner) int
    }

    class Comparable~T~ {
        <<interface>>
        +compareTo(o: T) int
    }

    class AirlinerQueries {
        <<record>>
        airliners: List~Airliner~
        +getAllUniqueTypeDescriptions() List~String~
        +getAllShortHaulAirlinersSortedByDeliveryDate() List~Airliner~
        +getAverageMaxPassengers() double
        +getAirlinersByAircraftType() Map~AircraftType#44; List~Airliner~~
    }

    style AirlinerQueries fill:#fff,stroke:#000
```

### Hinweise zur Klasse _AirlinerQueries_

Die Klasse _AirlinerQueries_ besteht aus vier Abfragemethoden:

- Die Methode `List<String> getAllUniqueTypeDescriptions()` soll die
  Typbeschreibungen aller Flugzeuge ohne Dopplungen zurückgeben
- Die Methode `List<Airliner> getAllShortHaulAirlinersSortedByDeliveryDate()`
  soll alle Kurzstreckenflugzeuge aufsteigend sortiert nach ihrem Lieferdatum
  zurückgeben
- Die Methode `double getAverageMaxPassengers()` soll die durchschnittliche
  maximale Passagieranzahl aller Flugzeuge zurückgeben. Für den Fall, dass kein
  Durchschnittswert berechnet werden kann (leere Liste), soll die Ausnahme
  `NoSuchElementException` ausgelöst werden
- Die Methode `Map<AircraftType, List<Airliner>> getAirlinersByAircraftType()`
  soll alle Flugzeuge gruppiert nach ihrem Flugzeugtyp zurückgeben
