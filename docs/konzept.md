# Konzept: Snake – Business Requirements

Status: Entwurf, Version 0.1. Umfang: nur das *Was* und *Für wen*; Technik, Architektur und UI-Design folgen später.

## 1. Vision

- Ein klassisches Snake-Spiel: Eine Schlange sammelt Futter, wächst dabei und darf weder sich selbst noch die Wand berühren.
- Das Spiel ist sofort verständlich, in Sekunden gestartet und für kurze Pausenrunden gemacht.
- Der Reiz entsteht durch steigende Schwierigkeit und den Wunsch, den eigenen Highscore zu schlagen.

## 2. Zielgruppe und Nutzungskontext

- **Zielgruppe:** Gelegenheitsspieler:innen aller Altersgruppen, ohne Vorkenntnisse; Fans von Retro-Spielen.
- **Nutzungskontext:** kurze Runden (ca. 1–5 Minuten) zwischendurch, z. B. in Pausen.
- **Ort/Gerät:** Annahme: im Browser am Desktop-Rechner; mobile Nutzung ist nachrangig (siehe Abschnitt 7).
- **Modus:** Einzelspieler, keine Anmeldung nötig.

## 3. Ziele und Erfolgskriterien

| Ziel | Erfolgskriterium (messbar) |
|---|---|
| Schneller Einstieg | Neue Spieler:innen starten innerhalb von 10 Sekunden nach dem Öffnen ihre erste Runde, ohne Anleitung. |
| Spielbarkeit | Eingaben wirken spürbar ohne Verzögerung (siehe NFR-02); keine unfairen Game-Overs durch Fehlverhalten des Spiels. |
| Wiederspielwert | Annahme: mindestens 50 % der Spieler:innen starten nach Game Over eine weitere Runde. |
| Stabilität | Keine Abstürze oder Fehlzustände in 100 aufeinanderfolgenden Testrunden. |
| Vollständigkeit | Alle Must-Anforderungen aus Abschnitt 4 sind erfüllt und abgenommen. |

## 4. Funktionale Anforderungen

Priorisierung nach MoSCoW: **M** = Must, **S** = Should, **C** = Could, **W** = Won't (in dieser Version).

### Spielmechanik

| ID | Anforderung | Prio |
|---|---|---|
| BR-01 | Das Spiel zeigt ein begrenztes rechteckiges Spielfeld mit der Schlange und genau einem Futterstück. | M |
| BR-02 | Die Schlange bewegt sich fortlaufend in ihre aktuelle Richtung, ohne dass der Spieler dafür etwas tun muss. | M |
| BR-03 | Der Spieler kann die Richtung ändern; eine direkte Umkehr um 180° ist nicht möglich. | M |
| BR-04 | Frisst die Schlange das Futter, wird sie um ein Segment länger und ein neues Futterstück erscheint auf einem freien Feld. | M |
| BR-05 | Berührt die Schlange die Spielfeldwand oder sich selbst, endet die Runde (Game Over). | M |
| BR-06 | Die Schlange wird mit der Zeit bzw. mit wachsender Länge schneller. | S |
| BR-07 | Füllt die Schlange das gesamte Spielfeld, gilt die Runde als gewonnen. | S |
| BR-08 | Wählbare Schwierigkeitsstufen (z. B. Startgeschwindigkeit). | C |
| BR-09 | Sonderfutter mit Bonuspunkten oder Hindernisse auf dem Spielfeld. | W |

### Punkte und Highscore

| ID | Anforderung | Prio |
|---|---|---|
| BR-10 | Für jedes gefressene Futterstück erhält der Spieler Punkte; der aktuelle Punktestand ist während der Runde sichtbar. | M |
| BR-11 | Nach Game Over wird der erreichte Punktestand angezeigt. | M |
| BR-12 | Der beste Punktestand (Highscore) wird angezeigt und bleibt über Spielrunden hinweg erhalten. | M |
| BR-13 | Der Highscore bleibt auch nach dem Schließen und erneuten Öffnen des Spiels erhalten (Annahme: nur lokal auf dem Gerät). | S |
| BR-14 | Online-Bestenliste mit mehreren Spieler:innen. | W |

### Start, Pause, Neustart

| ID | Anforderung | Prio |
|---|---|---|
| BR-15 | Das Spiel startet erst nach einer bewussten Aktion des Spielers (Startbildschirm), nicht automatisch beim Öffnen. | M |
| BR-16 | Der Spieler kann die laufende Runde pausieren und fortsetzen. | M |
| BR-17 | Nach Game Over kann der Spieler sofort eine neue Runde starten. | M |
| BR-18 | Bei Pause oder Neustart ist der Zustand eindeutig erkennbar (z. B. Hinweis „Pausiert“). | S |

### Steuerung

| ID | Anforderung | Prio |
|---|---|---|
| BR-19 | Die Schlange ist per Pfeiltasten steuerbar. | M |
| BR-20 | Alternativ ist die Steuerung per WASD möglich. | S |
| BR-21 | Pause und Neustart sind per Tastatur auslösbar. | M |
| BR-22 | Touch-/Wischsteuerung für mobile Geräte. | C |
| BR-23 | Gamepad-Unterstützung. | W |

## 5. Nicht-funktionale Anforderungen

- **NFR-01 Plattform:** Annahme: läuft im aktuellen Desktop-Browser ohne Installation; Mobil ist optional.
- **NFR-02 Performance:** Spiel läuft flüssig (Annahme: ≥ 30 Bilder/s); Eingabe-zu-Reaktion unter 100 ms.
- **NFR-03 Bedienbarkeit:** Steuerung und Regeln sind ohne Anleitung erkennbar; ein kurzer Hinweis zur Steuerung ist sichtbar.
- **NFR-04 Barrierefreiheit:** Ausreichender Farbkontrast; Spielzustand nicht nur über Farbe unterscheidbar; vollständig per Tastatur bedienbar.
- **NFR-05 Zuverlässigkeit:** Keine Abstürze im normalen Spielbetrieb; Spielzustand ist nach Neustart immer sauber zurückgesetzt.
- **NFR-06 Datenschutz:** Keine Erhebung personenbezogener Daten; keine Anmeldung.
- **NFR-07 Sprache:** Oberfläche auf Deutsch (Annahme).

## 6. Abgrenzung (Out of Scope)

Bewusst nicht Teil der ersten Version:

- Mehrspielermodus und Online-Bestenliste
- Benutzerkonten und Anmeldung
- Sonderfutter, Hindernisse, Level, Power-ups
- Sound und Musik (Annahme: nicht in v1)
- Gamepad-Unterstützung
- Monetarisierung, Werbung, Analytics

## 7. Offene Fragen

1. **Plattform:** Nur Desktop-Browser oder auch Smartphone/Tablet (Touch-Steuerung)? Alternativ eine andere Plattform wie Terminal oder App?
2. **Technologie:** Welche Sprache bzw. welches Framework wird verwendet, und wie wird das Spiel bereitgestellt (Hosting)? *(bewusst noch nicht entschieden)*
3. **Spielfeld:** Feste oder variable Größe? Wände tödlich oder „Wrap-around“?
4. **Schwierigkeit:** Wie stark und wodurch steigt die Geschwindigkeit (BR-06)?
5. **Punktelogik:** Feste Punkte pro Futter oder gestaffelt (z. B. nach Geschwindigkeit)?
6. **Highscore:** Reicht lokale Speicherung, oder ist später ein gemeinsames Ranking gewünscht?
7. **Sound:** Gewünscht, und wenn ja, ab welcher Version?
8. **Sprache:** Reicht Deutsch, oder wird Mehrsprachigkeit benötigt?
9. **Erfolgskriterien:** Sind die angenommenen Zielwerte (z. B. 50 % Wiederspiel, 30 Bilder/s) passend, und wie werden sie gemessen?
