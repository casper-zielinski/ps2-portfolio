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

### M1: Menü und Navigation

- [ ] Store für Auswahl und Einstellungen (Einstellungen in `localStorage`)
- [ ] Eingabe-Hook: Pfeiltasten, Enter, Esc, Maus, Touch, Gamepad
- [ ] Menü-Optik, Fußzeile mit Tastenhinweisen, Scanlines
- [ ] Fokus beim Seitenwechsel setzen und beim Zurückgehen wiederherstellen

Fertig, wenn man die ganze Seite nur mit Pfeiltasten, Enter und Esc bedienen kann.

### M2: Memory Cards

- [ ] Spielstand-Icons in 3D (Würfel, Münze, Karte, Handy), an HTML-Position verankert
- [ ] Projekte und Zertifikate als Raster, Detailansicht mit großem Icon
- [ ] Mobile-Layout

Fertig, wenn Projekte und Zertifikate auf 390 px und 1440 px wie im Prototyp aussehen.

### M3: Über mich, Kontakt, Systemkonfiguration

- [ ] Porträt mit Glaswürfeln, Tabs für Profil, Skills, Werdegang
- [ ] Speicherdialog mit CV-Download
- [ ] Stab-Uhr, Schalter für Sprache, Sound, Scanlines

### M4: Boot-Sequenz und Sound

- [ ] Startbild mit Türmen, Kamerafahrt, überspringbar, nur beim ersten Besuch
- [ ] Menü-Sounds und leise Hintergrundfläche

### M5: Launch

- [ ] Lighthouse mobil: Performance über 85, Accessibility über 95
- [ ] `prefers-reduced-motion` und Betrieb ohne WebGL geprüft
- [ ] OG-Bild, Favicon, Vercel-Deployment
- [ ] Repo auf öffentlich stellen

## Offen

- **CV für die öffentliche Version:** Die aktuelle PDF enthält die Handynummer und ist deshalb absichtlich nicht im Repo. Sie bliebe sonst in der Git-Historie, auch wenn das Repo später öffentlich wird.
- **CV auf EN und PL:** Die alten Versionen verwenden oder neu erstellen?
- **Domain:** Alte Vercel-URL übernehmen oder neue Adresse?
