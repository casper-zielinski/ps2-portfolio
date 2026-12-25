# PS2 Portfolio

Portfolio von Casper Zielinski als Konsolen-Menü im Stil der 2000er: Projekte und Zertifikate liegen als 3D-Spielstände auf Memory Cards. Verfügbar auf Deutsch, Englisch und Polnisch.

**Status:** M0 (Setup) fertig. Nächste Schritte stehen im [Plan](./docs/PLAN.md), der Prototyp liegt in [`docs/mockup`](./docs/mockup).

## Starten

```bash
npm install
npm run dev
```

Danach http://localhost:3000 öffnen. Benötigt Node.js 22 oder neuer.

## Befehle

| Befehl              | Zweck                      |
| ------------------- | -------------------------- |
| `npm run dev`       | Entwicklungsserver         |
| `npm run build`     | Produktions-Build          |
| `npm test`          | Tests                      |
| `npm run typecheck` | Routentypen und TypeScript |
| `npm run lint`      | ESLint                     |
| `npm run format`    | Prettier                   |

## Struktur

```
app/[locale]/       Routen, eine pro Screen
components/scene/   3D-Szene (React Three Fiber)
components/ui/      HTML-Bausteine
content/            Daten: Projekte, Zertifikate, Profil
messages/           Texte: de, en, pl
i18n/, proxy.ts     Sprach-Routing
```

**Neues Projekt:** Eintrag in `content/projects.ts`, Texte in allen drei `messages/*.json`, Icon und Screenshot in `public/`. `npm test` meldet, was fehlt.

## Credits

Inspiriert von [imsaud.me](https://www.imsaud.me/). Dieses Projekt steht in keiner Verbindung zu Sony.
