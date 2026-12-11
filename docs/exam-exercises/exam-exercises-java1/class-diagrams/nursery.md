---
title: Baumschule
description: ''
tags: [oo, enumerations]
---

Setze das abgebildete Klassendiagramm vollständig um. Erstelle zum Testen eine
ausführbare Klasse.

## Klassendiagramm

```mermaid
classDiagram
    Nursery o-- Plant
    Plant o-- PlantType
    Plant o-- CareInstructions

    class Nursery {
        -name: String #123;final#125;
        -plants: List~Plant~ #123;final#125;
        +Nursery(name: String)
        +addPlant(plant: Plant) void
        +getPlantsByType(type: PlantType) List~Plant~
        +getPlantBySunlight(minSunlightHours: double) Plant
        +toString() String
    }

    class Plant {
        -name: String #123;final#125;
        -priceInEuro: double
        -type: PlantType #123;final#125;
        -careInstructions: CareInstructions
        +Plant(name: String, type: PlantType)
    }

    class CareInstructions {
        -wateringIntervalInDays: int #123;final#125;
        -sunlightHoursPerDay: double #123;final#125;
        +CareInstructions(wateringIntervalInDays: int, sunlightHoursPerDay: double)
    }

    class PlantType {
        <<enumeration>>
        TREE
        SHRUB
        FLOWER
        VEGETABLE
        -description: String #123;final#125;
    }
```

## Allgemeine Hinweise

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden

## Hinweis zur Aufzählung _PlantType_

Die Pflanzentypen sollen die deutschen Bezeichnungen _Baum_ (`TREE`), _Strauch_
(`SHRUB`), _Blume_ (`FLOWER`) und _Gemüse_ (`VEGETABLE`) als Beschreibung
(`description`) erhalten.

## Hinweise zur Klasse _Nursery_

- Der Konstruktor soll die Pflanzenliste (`plants`) mit einer leeren Liste
  initialisieren
- Die Methode `void addPlant(plant: Plant)` soll der Pflanzenliste die
  eingehende Pflanze hinzufügen
- Die Methode `List<Plant> getPlantsByType(type: PlantType)` soll alle Pflanzen
  vom eingehenden Typ zurückgeben
- Die Methode `Plant getPlantBySunlight(minSunlightHours: double)` soll die
  erste Pflanze zurückgeben, die mindestens die eingehende Anzahl an
  Sonnenstunden benötigt
- Die Methode `String toString()` soll die Baumschule in der Form
  `[Name], Sortiment: [Pflanzen]` zurückgeben
