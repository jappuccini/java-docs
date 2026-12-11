---
title: Fußballmannschaft
description: ''
tags: [oo, inheritance, polymorphism, io-streams]
---

Setze das abgebildete Klassendiagramm vollständig um. Erstelle zum Testen eine
ausführbare Klasse.

## Klassendiagramm

```mermaid
classDiagram
    SoccerTeam o-- AbstractPlayer
    AbstractPlayer <|-- FieldPlayer : extends
    AbstractPlayer <|-- GoalKeeper : extends

    class SoccerTeam {
        -name: String #123;final#125;
        -players: List~AbstractPlayer~
        +SoccerTeam(name: String, players: List~AbstractPlayer~)
        +hasGoalkeeperWithNoSaves() boolean
        +getTotalGoalsScored() int
    }

    class AbstractPlayer {
        <<abstract>>
        -name: String #123;final#125;
        -jerseyNumber: int #123;final#125;
        +AbstractPlayer(name: String, jerseyNumber: int)
    }

    class FieldPlayer {
        -goalsScored: int
        +FieldPlayer(name: String, jerseyNumber: int)
    }

    class GoalKeeper {
        -savePercentage: double #123;final#125;
        +GoalKeeper(name: String, jerseyNumber: int, savePercentage: double)
    }

    class PlayerReader {
        +readPlayers(file: File) List~AbstractPlayer~$
    }
```

## Allgemeine Hinweise

- Aus Gründen der Übersicht werden im Klassendiagramm keine Getter und
  Object-Methoden dargestellt
- So nicht anders angegeben, sollen Konstruktoren, Setter, Getter sowie die
  Object-Methoden wie gewohnt implementiert werden

## Hinweise zur Klasse _SoccerTeam_

- Die Methode `boolean hasGoalkeeperWithNoSaves()` soll zurückgeben, ob das Team
  einen Torwart mit einer Fangquote von 0 % hat
- Die Methode `int getTotalGoalsScored()` soll die Gesamtanzahl aller Tore aller
  Feldspieler zurückgeben

## Hinweis zur Klasse _PlayerReader_

Die statische Methode `List<AbstractPlayer> readPlayers(file: File)` soll alle
Spieler der eingehenden Datei zurückgeben.

## Beispielhafter Aufbau der Spielerdatei

Jede Zeile enthält den Namen, die Trikotnummer und den Typ eines Spielers,
getrennt durch Semikolons. Der Typ `G` steht für einen Torwart, der Typ `F` für
einen Feldspieler. Bei Torhütern folgt als viertes Feld die Fangquote in
Prozent.

```
Müller;10;F
Neuer;1;G;92.5
Lewandowski;9;F
```
