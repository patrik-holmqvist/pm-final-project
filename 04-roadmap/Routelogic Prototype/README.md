# RouteLogic Prototype · One-Click Compliance Checklist

Working prototype (iOS-style, in an iPhone frame) of the B1 feature from [../prd-and-prototype.md](../prd-and-prototype.md). Mock data only, no external APIs, no login. All targets are hypotheses.

## Run it (one step)

Online: https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html (GitHub Pages, deployed from main).

Locally:

Open **`index.html`** in any browser (double-click it). No install, no build, no server.

The UI is styled as an iOS app inside an iPhone frame (system font stack, grouped lists, emoji and SVG graphics; no external fonts or CDNs). React 18 is vendored in `vendor/`, and state uses `useState` only. Prototype tests: open `tests.html` (all lines should read PASS; 34 checks).

## Screens

| # | Screen | File | What it does |
|---|--------|------|--------------|
| 1 | Entry point | `src/screens/EntryScreen.js` | Persistent flow header (Step X of 3, ring, bar), day progress, tap a task card to start |
| 2 | Feature core | `src/screens/ChecklistScreen.js` | Pre-filled fields, 5 required checks, level and coach strip, state-driven primary button, ✕ cancel |
| 3 | Confirmation | `src/screens/ConfirmationScreen.js` | Success, record summary, elapsed time, time card (prototype vs 14.6 min today and ≤5 min target, hypothesis), Next route |

The flow is continuous: no back navigation, one primary button that changes label ("N checks left" → "Confirm compliance ✅"), and checks are never auto-ticked. Level and time comparison are prototype feedback, not measured data.

Screenshots: `screenshots/` (entry, blocked submit, in-progress, missing data flagged, confirmation).

## Structure

```
Routelogic Prototype/
├── index.html            open this
├── tests.html            in-browser tests of the unhappy paths
├── vendor/               React 18 (production builds)
└── src/
    ├── App.js            screen flow (useState)
    ├── logic.js          PRD rules (canConfirm, isEdited, isMissing)
    ├── data/mock.js      3 mock tasks + 5 required checks
    ├── screens/          the 3 screens
    ├── components/       StatusBar/Header/Badge/Button/Ring, FieldRow, CheckItem
    └── styles.css
```

Demo deep links (append to the URL): `#attempt/t1` (blocked submit), `#checklist/t3` (missing vehicle), `#done/t1` (confirmation with sample record), plus screenshot-only demos `#demo-half/t1` (3/5 pre-ticked) and `#demo-day` (one route done).

## Requirement traceability

| PRD requirement | Where |
|---|---|
| FR1 Pre-fill route, vehicle, driver | `ChecklistScreen.js` (initial fields from task) |
| FR2 All required checks on one screen | `ChecklistScreen.js` + `data/mock.js` |
| FR3 Confirm disabled until all ticked | `logic.js` `canConfirm`, `ui.js` Button (`aria-disabled`) |
| FR4 Highlight unticked checks on attempt | `CheckItem.js` (`showErrors`) |
| FR5 One tap submits when complete | `ChecklistScreen.js` `confirm()` |
| FR6 Elapsed time on confirmation | `App.js` (timer from Start) → `ConfirmationScreen.js` |
| FR7 Edit pre-filled values | `FieldRow.js` |
| Edited → marked "edited" | `FieldRow.js`, `logic.js` `isEdited` |
| Missing data → blank + flagged, never guessed | `FieldRow.js`, task `t3` |
| Never auto-tick | `logic.js` `initialChecks` (all false) |

Design note: a missing source field is flagged and stays blank; the PRD does not make it a blocker, so Confirm is gated only by the required checks, and the record shows "Not provided".

## Evals checklist (hypotheses)

- [x] 100% of incomplete submissions blocked (tests: blocked submit, one check missing)
- [x] 0 auto-ticked checks (test: no check auto-ticked)
- [ ] Time-on-task ≤5 min vs 14.6 min today: needs real prototype sessions with coordinators. The 1 min 34 s on the demo confirmation is sample data, not a result.

Not in scope (PRD "Features out"): audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.
