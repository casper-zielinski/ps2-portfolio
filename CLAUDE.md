@AGENTS.md

# PS2 Portfolio

Projektbeschreibung: @README.md. Meilensteine und Entscheidungen: @docs/PLAN.md.

## Konventionen

- Inhalte: Daten in `content/*.ts`, Texte in allen drei `messages/*.json`. Kein Text in Komponenten.
- Jede Seite und das Layout rufen `setRequestLocale` auf, bevor sie Übersetzungen nutzen. Sonst wird die Route dynamisch statt statisch.
- Interne Links über `Link` aus `@/i18n/navigation`, externe über `ExternalLink` (neuer Tab). Ausnahme: PDF-Downloads.
- Es gibt genau eine `<Canvas>` (`components/scene/Scene.tsx`). Screens fügen dort Gruppen hinzu.
- Alles Auswählbare braucht `data-nav="<eindeutiger Name>"` und die Klasse `entry`. Die Auswahl ist der Browser-Fokus, siehe `lib/useNavigation.ts`.
- 3D-Gruppen hängen an HTML-Elementen: `<Anchor id>` im HTML, `<Anchored id>` oder `<SaveIcon id>` in der Szene.
- Zeiten des Intros stehen nur in `lib/intro.ts`. Bild, Titel und Musik lesen sie dort.
- `data-boot` ist nur während des Intros sichtbar, `data-console` nur danach.
- three.js nur in `components/scene` importieren. Rechenlogik ohne three.js gehört nach `lib/` und bekommt Tests.
- Animationen respektieren `prefers-reduced-motion`.
- Nicht committen: ungekürztes ECDL-Zertifikat (Geburtsdatum).
- Commits: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `chore:`, englisch, Verb klein, ohne Punkt.

Vor dem Commit: `npm run format && npm run lint && npm run typecheck && npm test`.
