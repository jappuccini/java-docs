---
title: Würfelspiel 18
description: ''
tags: [console-applications, oo, enumerations]
---

Setze das abgebildete Klassendiagramm vollständig um. Orientiere Dich bei der
Konsolenausgabe am abgebildeten Beispiel.

## Klassendiagramm

```mermaid
classDiagram
    MainClass o-- Player
    MainClass o-- TerrainDice
    TerrainDice o-- Terrain

    class MainClass {
        -scanner: Scanner$
        -player1: Player$
        -player2: Player$
        -dice: TerrainDice$
        +main(args: String[]) void$
    }

    class Player {
        -name: String #123;final#125;
        -stamina: int
        +Player(name: String, stamina: int)
        +reduceStamina(value: int) void
    }

    class TerrainDice {
        +rollTheDice() Terrain
    }

    class Terrain {
        <<enumeration>>
        MOUNTAIN
        FOREST
        PLAINS
        SWAMP
        -description: String #123;final#125;
        -staminaCost: int #123;final#125;
    }
```

## Allgemeine Hinweise

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden

## Hinweis zur Aufzählung _Terrain_

Die Geländearten sollen die folgenden Beschreibungen (`description`) und
Ausdauerkosten (`staminaCost`) erhalten:

| Gelände    | Beschreibung | Ausdauerkosten |
| ---------- | ------------ | -------------- |
| `MOUNTAIN` | Gebirge      | 3              |
| `FOREST`   | Wald         | 2              |
| `PLAINS`   | Ebene        | 1              |
| `SWAMP`    | Sumpf        | 4              |

## Hinweis zur Klasse _Player_

Die Methode `void reduceStamina(value: int)` soll die Ausdauer des Spielers um
den eingehenden Wert verringern.

## Hinweis zur Klasse _TerrainDice_

Die Methode `Terrain rollTheDice()` soll mit einer gleichverteilten
Wahrscheinlichkeit eine der Geländearten zurückgeben.

## Spielablauf

- Zu Beginn des Spiels sollen die Spieler ihre Namen eingeben können; beide
  Spieler starten mit einer Ausdauer von 10
- In jeder Runde soll jeder Spieler einmal mit dem Geländewürfel würfeln;
  anschließend sollen die Ausdauerkosten des gewürfelten Geländes von der
  Ausdauer des Spielers abgezogen werden
- Das Spiel soll enden, wenn mindestens ein Spieler keine Ausdauer mehr hat
- Abschließend soll der Gewinner bzw. ein Unentschieden ausgegeben werden

## Beispielhafte Konsolenausgabe

```console
Spieler 1, bitte Namen eingeben: Anna
Spieler 2, bitte Namen eingeben: Bob

Runde 1:
Anna würfelt Gebirge (Kosten: 3) - Ausdauer: 7
Bob würfelt Ebene (Kosten: 1) - Ausdauer: 9

Runde 2:
Anna würfelt Sumpf (Kosten: 4) - Ausdauer: 3
Bob würfelt Wald (Kosten: 2) - Ausdauer: 7

Runde 3:
Anna würfelt Gebirge (Kosten: 3) - Ausdauer: 0
Bob würfelt Wald (Kosten: 2) - Ausdauer: 5

Anna hat keine Ausdauer mehr - Bob gewinnt!
```
