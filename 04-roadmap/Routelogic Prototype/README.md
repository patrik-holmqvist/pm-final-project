# RouteLogic Prototype · One-Click Compliance Checklist

Working prototype (iOS-style, in an iPhone frame) of the B1 feature from [../prd-and-prototype.md](../prd-and-prototype.md). Mock data only, no external APIs, no login. All targets are hypotheses.

## Run it (one step)

Online: https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html (GitHub Pages, deployed from main).

Locally:

Open **`index.html`** in any browser (double-click it). No install, no build, no server.

The UI is styled as an iOS app inside an iPhone frame (system font stack, grouped lists, emoji and SVG graphics; no external fonts or CDNs). React 18 is vendored in `vendor/`, and state uses `useState` only. Prototype tests: open `tests.html` (all lines should read PASS; 69 checks).

## Screens

| # | Screen | File | What it does |
|---|--------|------|--------------|
| 1 | Entry point | `src/screens/EntryScreen.js` | Persistent flow header (Step X of 3, ring, bar), day progress, tap a task card to start |
| 2 | Feature core | `src/screens/ChecklistScreen.js` | Pre-filled fields, 5 required checks, level and coach strip, state-driven primary button, ✕ cancel |
| 3 | Confirmation | `src/screens/ConfirmationScreen.js` | Success, record summary, elapsed time, time card (prototype vs 14.6 min today and ≤5 min target, hypothesis), Next route |

The flow is continuous: no back navigation, one primary button that changes label ("N checks left" → "Confirm compliance ✅"), and checks are never auto-ticked. Level and time comparison are prototype feedback, not measured data.

### Test panel: weak signal scenario

The card to the **left of the phone** (below it on narrow screens) simulates the driver's connection. Mock only, no real network. The status bar shows signal bars and a banner appears in the flow.

| Setting | What happens |
|---|---|
| 📶 Good | Saves at once. Any queued records sync automatically ("Synced ✅"). |
| 🟠 Weak | Route pre-fill loads slowly, Confirm shows "Saving…", the first save times out (simulated) and Retry succeeds. Ticks and edits are kept. |
| 🔴 Offline | Checks can still be ticked; Confirm queues the complete record ("Saved on device, will sync ⏳", pending badge). It syncs when you set Good. |
| ↺ Reset | Back to Good, entry screen, nothing queued. |

Rules unchanged: checks are never auto-ticked, an incomplete record is never queued or synced, missing data is never guessed. Weak signal is an assumption to validate in the pilot, not a measured finding; the delays are simulated and excluded from the time card.

Screenshots: `screenshots/` (entry, blocked submit, in-progress, missing data flagged, confirmation, `4-weak-save-retry`, `5-offline-checklist`, `6-offline-queued`, and `7-driver-*` for the B11 driver companion).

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
    ├── components/       StatusBar/Header/Badge/Button/Ring, FieldRow, CheckItem, DriverPhone (B11 companion)
    └── styles.css
```

Demo deep links (append to the URL): `#attempt/t1` (blocked submit), `#checklist/t3` (missing vehicle), `#done/t1` (confirmation with sample record), plus screenshot-only demos `#demo-half/t1` (3/5 pre-ticked) and `#demo-day` (one route done), `#demo-weak-failed`, `#demo-offline`, `#demo-offline-queued`; B11 driver companion: `#driver`, `#driver-delivered`, `#driver-weak-delayed`, `#driver-offline-queued`, `#driver-acked`.

**B11 driver companion (illustrative):** the Test panel has "Show driver phone" and "Send reassignment to driver". A second iPhone shows the driver's push and a one-tap Acknowledge (Sent / Delivered / Acknowledged), driven by the same Good / Weak / Offline setting. Weak delays delivery (Retry); Offline queues the acknowledgement on the device and the coordinator phone shows "waiting for driver signal"; Good syncs it. Nothing is auto-acknowledged. B1 is the only Now build; B6 and B11 are in Next, after a 2-week driver-channel feasibility spike in weeks 3 to 4; all of this is a hypothesis, not a measured finding.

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
- [x] 0 lost submissions when the signal drops (tests: weak, offline, queue, sync, mid-flow changes; connection is simulated)
- [ ] Time-on-task ≤5 min vs 14.6 min today: needs real prototype sessions with coordinators. The 1 min 34 s on the demo confirmation is sample data, not a result.

Not in scope (PRD "Features out"): audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.

## Success confetti (swappable)

The confirmation screen drops original wrapped-candy illustrations (inline SVG, falling and spinning; hidden when the OS asks for reduced motion). To use your own image instead, put it in `assets/` (for example `assets/polly.png`) and set `RL.CONFETTI_IMAGE = "assets/polly.png"` in `src/data/confetti.js` (`null` = built-in candy). Count and colours are in the same file. You are responsible for having the rights to any image you add; no third-party artwork is bundled and the built-in candy is generic, not any brand's product.
