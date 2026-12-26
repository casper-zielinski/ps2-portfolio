# Plan

Ein Spaß-Portfolio, das sich wie das Menü einer Konsole der 2000er bedient. Referenz für Look und Verhalten ist der Prototyp in [`docs/mockup`](./mockup/index.html).

## Leitplanken

- **Kein** Minispiel. Der neue Job kommt vorerst nicht vor.
- Der Lebenslauf bleibt herunterladbar.
- Credit an [imsaud.me](https://www.imsaud.me/) in der Systemkonfiguration. Code, Sounds und Grafiken von dort oder von Sony werden nicht übernommen.
- Alles ist mit Tastatur, Maus, Touch und Gamepad bedienbar und funktioniert auch ohne WebGL.

## Architektur

| Thema   | Entscheidung                                         | Grund                                                                |
| ------- | ---------------------------------------------------- | -------------------------------------------------------------------- |
| Screens | Eigene Routen (`/de/projects/blink`)                 | Zurück-Button, teilbare Links und SEO funktionieren von selbst       |
| 3D      | Eine Canvas im Layout, reagiert auf die Route        | Kein Neuladen beim Seitenwechsel, weiche Übergänge                   |
| Text    | Echtes HTML über der Canvas                          | Lesbar, übersetzbar, barrierefrei                                    |
| Inhalte | `content/*.ts` (Daten) und `messages/*.json` (Texte) | Neues Projekt = ein Eintrag plus Texte, Tests prüfen Vollständigkeit |
| Zustand | Zustand-Store für Auswahl, Sound, Scanlines          | HTML und Canvas teilen sich die aktuelle Auswahl                     |
| Sound   | WebAudio, synthetisch erzeugt                        | Keine Dateien, keine Lizenzfragen                                    |

## Meilensteine

### M0: Setup (erledigt)

- [x] Next.js, TypeScript, Tailwind, React Three Fiber, next-intl
- [x] Inhalte aus dem alten Portfolio und dem CV in DE/EN/PL
- [x] Alle Routen als einfache, statische Seiten
- [x] Lichter des Hauptmenüs als erste R3F-Szene
- [x] Tests, Lint, Prettier, CI

### M1: Menü und Navigation (erledigt)

- [x] Store für Auswahl und Einstellungen (Einstellungen in `localStorage`)
- [x] Eingabe-Hook: Pfeiltasten, Enter, Esc, Maus, Touch, Gamepad
- [x] Menü-Optik, Fußzeile mit Tastenhinweisen, Scanlines
- [x] Fokus beim Seitenwechsel setzen und beim Zurückgehen wiederherstellen

Fertig, wenn man die ganze Seite nur mit Pfeiltasten, Enter und Esc bedienen kann.

### M2: Memory Cards (erledigt)

- [x] Spielstand-Icons in 3D (Würfel, Münze, Karte, Handy), an HTML-Position verankert
- [x] Projekte und Zertifikate als Raster, Detailansicht mit großem Icon
- [x] Mobile-Layout

Fertig, wenn Projekte und Zertifikate auf 390 px und 1440 px wie im Prototyp aussehen.

### M3: Über mich, Kontakt, Systemkonfiguration (erledigt)

- [x] Porträt mit Glaswürfeln, Tabs für Profil, Skills, Werdegang
- [x] Speicherdialog mit CV-Download
- [x] Stab-Uhr, Schalter für Sprache, Sound, Scanlines

### M4: Boot-Sequenz und Sound (erledigt)

- [x] Intro mit Kameraflug über ein Blockfeld, startet von selbst, überspringbar, einmal pro Browser-Tab
- [x] Nahtloser Übergang: Die Lichter aus dem Intro werden zur Lichterkette im Menü
- [x] Musik zum Intro, Menü-Sounds und leise Hintergrundfläche, Ton standardmäßig an

### M5: Launch

- [ ] Lighthouse mobil: Performance über 85, Accessibility über 95
- [x] Betrieb ohne WebGL und ohne JavaScript geprüft
- [x] OG-Bild, Favicon
- [ ] Gamepad mit echtem Controller testen
- [ ] Vercel-Deployment
- [ ] Repo auf öffentlich stellen

## Offen

- **Domain:** Alte Vercel-URL übernehmen oder neue Adresse?
