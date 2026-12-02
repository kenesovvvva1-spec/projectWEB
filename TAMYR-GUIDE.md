# TAMYR — university demonstration guide

## Run the application

No account, API key, or database is required.

For this project's source on your own computer:
1. Install Bun (or Node.js and npm).
2. Run `bun install` in the project directory.
3. Run `bun run dev` and open the address printed in your terminal.
4. Run `bun run test` to check the automated tests.

**Framework constraint:** this implementation uses the React/TanStack Start framework, not the standalone HTML/CSS/vanilla JavaScript structure requested in the brief. It cannot be run by double-clicking an HTML file. The app's progress is browser-local, with no backend database. Images and fonts are hosted, so a completely disconnected first load is not supported.

## Feature list

- Eight complete sections: Home, Explore Map, Heritage Library, Stories and Legends, Cultural Quiz, My Collection, Achievements, and Settings.
- Twelve heritage locations, eight stories, eight artifacts, fifteen four-option quiz questions.
- Complete Kazakh (default), English, and Russian content and interface dictionaries; instant switching without losing progress.
- Responsive museum design with real landscape photographs, attributed licenses, and original SVG cultural illustrations.
- Illustrative geographic map with approximate marker positions, keyboard-operable markers, a region filter, category filter, search, reset, and mobile list.
- Searchable and sortable heritage archive, artifact tab, favorites-only filtering, and global multilingual search including regions.
- Reusable details with cultural significance, facts, source links, related stories and artifacts, discovery and bookmark actions.
- Story reading progress, restored reading position, font controls, bookmarks, read completion, related content, and optional device speech when a voice for the selected language is available.
- Quiz explanations, locked submitted answers, final scoring, replay, and saved attempt history.
- Personal collection, favorites, recent discoveries, completion percentage, points, levels, and seven action-based achievements.
- Light/dark appearance, reduced motion, language and font settings, confirmed progress reset, collection/favorites clearing, and full local data reset.
- Versioned and validated localStorage; corrupted data resets safely. Storage errors are visible.
- Historical facts and folklore are explicitly distinguished. Sources link to UNESCO and Kazakhstan Travel; broad contextual accounts deliberately avoid unsupported dates.

## Architecture and responsibilities

`src/routes/` contains separate typed content routes and reusable dynamic detail routes. The root provides the shared navigation and progress provider.

`src/features/heritage/i18n.ts` centralizes interface translations. `data.ts` holds translated heritage entries, stories, artifact records, quiz questions, and sources. `progress.ts` owns pure, tested reward rules and save validation. `context.tsx` handles hydrated localStorage access and settings. Screen modules handle exploration, reading, quizzes, and settings. `visuals.tsx` contains SVG illustrations and safe image fallback. `src/styles.css` owns semantic design tokens, typography, responsive layout, and animation rules. CDN pointer files reference externally hosted photos; credits are accessible at `/credits`.

### Progress rules

- Discovering a place: 20 points, once per place.
- Reading a story: 15 points, once per story.
- Collecting an artifact: 10 points, once per artifact.
- Correct quiz answer: 5 points, once per question across all attempts.
- First quiz completion: 30 points, once overall.
- Level: 1 + floor(total points / 100).
- Clearing the collection does not revoke earned points or allow the same rewards twice. Resetting progress starts a new journey and resets awards.
- Achievements: first place; all twelve places; three stories; 500 points; five artifacts; at least 12/15 quiz score; discoveries in three distinct regions.

## Three-minute presentation

**0:00–0:25 — Purpose and design.** Introduce TAMYR: an educational digital museum helping young people connect with Kazakhstan's heritage. Show the home screen and explain that displayed statistics describe the sample archive, not all Kazakhstan heritage.

**0:25–0:55 — Exploration.** Open the map. Explain that it is an illustrative educational map, not an official boundary map. Filter by Turkistan and open the Yasawi Mausoleum. Point to cultural significance and the UNESCO source. Mark it discovered and save a favorite.

**0:55–1:20 — Search and language.** Open the library, search for Charyn, then change to Russian and Kazakh. Demonstrate that names, descriptions, and controls change immediately while discovery progress remains intact.

**1:20–1:45 — Stories and artifacts.** Read the Aisha Bibi story, show its folklore label, change font size, and mark it read. Open the dombra artifact and add it to the collection.

**1:45–2:15 — Quiz.** Start a quiz, select an answer, submit it, and show the explanation and prevention of resubmission. Complete the remaining questions beforehand if a final score is needed during a strict three-minute demonstration.

**2:15–2:40 — Progress and persistence.** Open My Collection and Achievements. Show discovered places, read stories, collected artifacts, actual earned points, and First Discovery. Refresh: progress survives.

**2:40–3:00 — Quality and team.** Switch to dark appearance and narrow the window. Mention local validated storage, accessible controls, deliberate separation of folklore from evidence, and tests for rewards and all three languages.

## Four-person division of work

1. **Design and shared interface:** museum visual system, responsive navigation, home screen, accessibility, visual assets and credits.
2. **Content and exploration:** heritage research, translations, archive filters, global search, map markers, dynamic detail data.
3. **Learning and storytelling:** stories, reading experience, artifact illustrations, quiz questions, explanations, quiz interaction.
4. **Progress and quality:** local save validation, achievements, collections, settings, tests, regression checks, documentation and demonstration coordination.

## Limitations to describe honestly

- The React/TanStack Start framework differs from the requested vanilla JavaScript/no-install delivery.
- Progress belongs to the current browser and origin; there is no account or cross-device sync.
- Photos/fonts require network access on first load; no offline service worker is included.
- Map locations are approximate; it is not an official geographic or navigation map.
- Audio uses installed browser/device voices. When the chosen language has no voice, an explicit message appears.
- Four places use original educational illustrations rather than falsely identified photographs.
- Historical accounts are curated introductory material, not a substitute for academic editions or travel advice.
