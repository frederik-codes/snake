# Snake

Einfaches Snake-Spiel für den Browser – reines HTML, CSS und JavaScript, ohne Build-Schritt und ohne Abhängigkeiten.

## Starten

`index.html` im Desktop-Browser öffnen. Auf dem Startbildschirm mit **←/→** (oder A/D) die Schwierigkeitsstufe wählen, dann mit **Enter** oder **Leertaste** die Runde starten.

## Steuerung

- **Pfeiltasten oder W/A/S/D**: Richtung der Schlange ändern (eine direkte Umkehr um 180° wird ignoriert)
- **P oder Esc**: Runde pausieren und an derselben Stelle fortsetzen. Während der Pause werden Richtungseingaben ignoriert. Verliert das Browserfenster den Fokus, pausiert das Spiel automatisch.
- **Enter / Leertaste**: Spiel starten bzw. nach dem Game Over neu starten

## Regeln

- Das Spielfeld hat 20 × 20 Felder, die Schlange startet mit Länge 3.
- Jedes Futterstück gibt 10 Punkte und lässt die Schlange um ein Segment wachsen.
- Wand oder eigener Körper berühren = Game Over.
- Je 5 gefressene Futterstücke wird das Spiel etwa 10 % schneller (Start: ca. 6,7 Schritte pro Sekunde, Höchstgeschwindigkeit: 15 Schritte pro Sekunde). Bei einem Neustart beginnt wieder die Startgeschwindigkeit.
- Füllt die Schlange das gesamte Spielfeld (kein freies Feld mehr für Futter), ist die Runde gewonnen. Der Endbildschirm zeigt dann „Gewonnen!“ statt „Game Over“, dazu Punktestand und Neustart-Hinweis.

## Schwierigkeitsstufen

Auf dem Startbildschirm (und nach dem Game Over) wählst du mit **←/→** bzw. **A/D** zwischen „Leicht“, „Normal“ (vorausgewählt) und „Schwer“. Die gewählte Stufe steht während der Runde oben im Kopfbereich.

| Stufe | Start (Schritte/s) | Steigerung | Höchstgeschwindigkeit (Schritte/s) |
|---|---|---|---|
| Leicht | 5 | +5 % je 5 Futterstücke | 10 |
| Normal | ca. 6,7 | +10 % je 5 Futterstücke | 15 |
| Schwer | 10 | +15 % je 4 Futterstücke | 22 |

Die zuletzt gewählte Stufe bleibt im `localStorage` erhalten (Neuladen, Game Over). Der Highscore wird je Stufe getrennt gespeichert und angezeigt; ein früherer Highscore gilt als Highscore der Stufe „Normal“.

## Einstellungen

Die Werte aller Stufen (Startgeschwindigkeit, Steigerung, Höchstgeschwindigkeit) stehen als Konstante `LEVELS` am Anfang von `src/game.js`.

## Aufbau

- `src/game.js` – Spiellogik (Zustand, Regeln)
- `src/render.js` – Darstellung (Canvas)
- `src/main.js` – Eingabe und Spielschleife
