<div align="center">

# PS2 Portfolio

**Kein Lebenslauf zum Scrollen, sondern eine Konsole zum Einschalten.**

Ein vom PS2-Menü inspiriertes Portfolio von [Casper Zielinski](https://github.com/casper-zielinski), mit Intro, Memory Cards und Systemkonfiguration.

[![CI](https://github.com/casper-zielinski/ps2-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/casper-zielinski/ps2-portfolio/actions/workflows/ci.yml)

<img src="./docs/media/demo.webp" alt="Intro mit Kameraflug über ein Blockfeld, sieben Lichter öffnen sich zum Hauptmenü, dann die Memory Card mit den Projekten" width="800">

**Interaktive Mockups:** [Intro und Menü](https://claude.ai/artifact/1CJFfLR35uRXkf6PzgQjU5) · [Erste Version der ganzen Seite](https://claude.ai/artifact/4ekuu91s7yHnAm2v2QoaQr)

</div>

## Was drin ist

- **Intro:** Die Kamera schwebt über einem Blockfeld und stürzt durch die Mitte ins Schwarze. Die sieben Lichter, die dabei mitfliegen, werden zu den Lichtern im Menü.
- **Memory Cards:** Projekte und Zertifikate sind 3D-Spielstände. Wählt man einen aus, fliegt er auf die Detailseite.
- **Speicherdialog:** Der Lebenslauf wird „auf die Memory Card" gespeichert und landet als PDF in den Downloads.
- **Systemkonfiguration:** Sprache (DE, EN, PL), Sound, Scanlines und eine Uhr aus zwölf Glasstäben.
- **Sound:** komplett im Browser erzeugt, ohne eine einzige Audiodatei. Browser geben ihn oft erst nach der ersten Eingabe frei, er steigt dann an der richtigen Stelle ein.

| Memory Card                                                     | Über mich                                               |
| --------------------------------------------------------------- | ------------------------------------------------------- |
| ![Zertifikate als 3D-Spielstände](./docs/media/memory-card.jpg) | ![Porträt zwischen Glaswürfeln](./docs/media/about.jpg) |

## Steuerung

|           | Tastatur    | Gamepad            | Maus / Touch     |
| --------- | ----------- | ------------------ | ---------------- |
| Bewegen   | Pfeiltasten | Steuerkreuz, Stick | Zeigen           |
| Auswählen | `Enter`     | Untere Taste       | Klicken / Tippen |
| Zurück    | `Esc`, `⌫`  | Rechte Taste       | „Zurück" unten   |
| Ton       | `M`         | –                  | „Sound" unten    |
| Intro     | `R` im Menü | –                  | „Intro nochmal"  |

`Enter` oder `Esc` überspringt das Intro. Auf Seiten mit langem Text scrollen `▲` und `▼`, `◀` und `▶` wechseln den Eintrag.

## Starten

Benötigt Node.js 22 oder neuer.

```bash
git clone https://github.com/casper-zielinski/ps2-portfolio.git
cd ps2-portfolio
npm install
npm run dev
```

Danach http://localhost:3000 öffnen. Das Intro läuft einmal pro Browser-Tab von selbst, im Hauptmenü lässt es sich wiederholen. Nach einem `git pull` immer auch `npm install` ausführen.

| Befehl              | Zweck                      |
| ------------------- | -------------------------- |
| `npm run build`     | Produktions-Build          |
| `npm test`          | Unit-Tests                 |
| `npm run typecheck` | Routentypen und TypeScript |
| `npm run lint`      | ESLint                     |
| `npm run format`    | Prettier                   |

## Wie es funktioniert

Next.js, TypeScript, Tailwind CSS, React Three Fiber, next-intl und Zustand.

Texte und Links sind echtes HTML, 3D ist nur die Kulisse. Ein HTML-Element meldet sich als Anker an, und die eine gemeinsame Canvas zeichnet das passende Objekt an dessen Position:

```tsx
<Anchor id="icon:blink" />              // HTML: hier ist Platz für das Icon
<SaveIcon id="blink">…</SaveIcon>       // 3D: folgt dem Anker, auch beim Seitenwechsel
```

Die Auswahl ist einfach der Browser-Fokus. Tastatur, Gamepad und Maus bewegen alle denselben Fokus. Ohne WebGL erscheinen flache Icons, und bei `prefers-reduced-motion` steht die Szene still.

```
app/[locale]/       Routen, eine pro Screen
components/scene/   3D-Szene
components/ui/      HTML-Bausteine
content/            Daten: Projekte, Zertifikate, Profil
lib/                Navigation, Sound, Zustand
messages/           Texte: de, en, pl
```

### Neues Projekt hinzufügen

1. Eintrag in `content/projects.ts`, inklusive Form (`cube`, `coin`, `card`, `phone`) und Farben
2. Schlüssel und Texte in `messages/de.json`, `en.json` und `pl.json`
3. Icon und Screenshot in `public/icons` und `public/shots`

`npm test` meldet, falls etwas fehlt.

## Credits

Inspiriert vom Menü der PlayStation 2 und vom Portfolio auf [imsaud.me](https://www.imsaud.me/). Code, Grafiken und Sounds sind eigenständig. Fan-Projekt ohne Verbindung zu Sony; „PlayStation" und „PS2" sind Marken von Sony Interactive Entertainment.
