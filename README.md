# Snake

Einfaches Snake-Spiel für den Browser – reines HTML, CSS und JavaScript, ohne Build-Schritt und ohne Abhängigkeiten.

## Starten

`index.html` im Desktop-Browser öffnen. Auf dem Startbildschirm mit **Enter** oder **Leertaste** die Runde starten.

## Steuerung

- **Pfeiltasten oder W/A/S/D**: Richtung der Schlange ändern (eine direkte Umkehr um 180° wird ignoriert)
- **P oder Esc**: Runde pausieren und an derselben Stelle fortsetzen. Während der Pause werden Richtungseingaben ignoriert. Verliert das Browserfenster den Fokus, pausiert das Spiel automatisch.
- **Enter / Leertaste**: Spiel starten bzw. nach dem Game Over neu starten

## Regeln

- Das Spielfeld hat 20 × 20 Felder, die Schlange startet mit Länge 3.
- Jedes Futterstück gibt 10 Punkte und lässt die Schlange um ein Segment wachsen.
- Wand oder eigener Körper berühren = Game Over.

## Aufbau

- `src/game.js` – Spiellogik (Zustand, Regeln)
- `src/render.js` – Darstellung (Canvas)
- `src/main.js` – Eingabe und Spielschleife
