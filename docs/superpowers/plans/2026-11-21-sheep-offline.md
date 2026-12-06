# Sheep Offline Implementation Plan

Goal: Standalone offline HTML game with layered triple matching, props, local progression and playable local-only farm features.
Architecture: Pure deterministic engine separated from DOM. Classic scripts work over file URLs; Node built-in test runner tests the same engine. No external runtime dependencies or CDN.
Spec: ../specs/2026-11-21-sheep-reconstruction-design.md; user selected option C, local offline scope.

- [x] Write engine behavior tests: occlusion, type grouping, matching before full-slot failure, undo after nonmatching move, undo barrier after match, remove/restore buffer, revive-once, seeded map solvability, snapshot validation.
- [x] Run Node tests and observe missing-engine failure; implement engine.js then pass those tests.
- [x] Implement index.html, style.css and app.js: home, responsive layered board, props, pause, result, daily date seed, campaign, practice, sound, persisted game and progression, daily reward, cosmetics, farm placement, achievements, JSON save export/import.
- [x] Validate profile rewards are idempotent, saved games preserve board state, imported data is validated and no HTML injection is possible.
- [x] Use installed Playwright with local Chrome to test tutorial completion, props, losing/revival, refresh/resume, settings, farm and mobile viewport. Save screenshots; repair observed failures.
- [x] Deliver README and zip bundle; verify extracted archive and provide entry file.

Implementation files: engine.js (pure game and persistence validation), app.js (UI and local profile), style.css, index.html, tests/engine.test.cjs, tests/browser.cjs, README.md.
