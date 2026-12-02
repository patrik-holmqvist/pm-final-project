# One-Click Compliance Checklist · PRD

**Author:** Patrik Holmqvist · **Status:** Draft · **Target:** High-Fidelity Prototype

Roadmap context: see [roadmap-prd-prototype.md](roadmap-prd-prototype.md) and the [interactive roadmap](roadmap-routelogic.html). Live prototype: [open on GitHub Pages](https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html) ([folder](<Routelogic Prototype/README.md>)). All targets below are hypotheses.

## 1. The Big Picture

**Vision:** A coordinator completes compliance on one pre-filled screen with one confirm tap.

**Press release:** RouteLogic Velocity coordinators lose 14.6 min on each compliance step, against a 3.0 min benchmark. The One-Click Compliance Checklist pre-fills route, vehicle and driver, so coordinators review instead of retyping. In the pilot, coordinators confirm in one tap, and required checks still block an incomplete record. Target: 14.6 → ≤5 min (hypothesis).

**Success metrics:**
- Primary: average daily time lost to manual workarounds per coordinator, 31 → ≤20 min (hypothesis).
- Guardrail: compliance-record completeness stays at 100% of required checks (no baseline yet; hypothesis).

## 2. The Details

**User stories**
1. As a coordinator, I want known fields pre-filled so that I don't retype them. AC: route, vehicle and driver are populated on open.
2. As a coordinator, I want one confirm tap so that I finish quickly. AC: all required checks done → one tap submits.
3. As a coordinator, I want to be blocked on missed checks so that records stay valid. AC: submit disabled and the missing check highlighted.

**Screens (3)** (built as an iOS-style app inside an iPhone frame, with emoji and simple graphics: a 3-step progress bar, a checks progress ring, circular checkmarks)
1. Entry point: task list with "Compliance due" cards (🚚 route, 🪪 driver, ⚠️ when data is missing), Start button.
2. Feature core: pre-filled fields, required-check list with progress ring, Confirm button at the bottom.
3. Confirmation: 🎉 success state, record summary, elapsed time.

**Functional requirements**
1. Pre-fill route, vehicle, driver on open.
2. Show all required checks on one screen.
3. Disable Confirm until every required check is ticked.
4. Highlight any unticked required check on a submit attempt.
5. Submit in one tap once complete.
6. Show elapsed time on the confirmation screen.
7. Allow editing of pre-filled values before confirming.

**Smart behaviors**
- All fields pre-filled and checks ticked → Confirm enabled.
- A required check unticked → Confirm disabled, check highlighted.
- Pre-filled value edited → marked "edited".
- Data missing for a field → left blank and flagged, never guessed.

**Technical constraints:** no external APIs, no login, useState only, mock data.

## 3. The Logistics

**Features out:** audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.

**Edge cases**
- Required check missed → submit blocked.
- Source data missing → field blank and flagged (⚠️). It does not block Confirm, only unticked checks do.
- Coordinator abandons midway → nothing saved (draft is a Should).
- Safety guard: the prototype never auto-ticks a check.

**Decision log**
1. Time-on-task logging and draft-save demoted to Should, keeping 3 Musts for 2 engineers in 4 weeks.
2. Validation kept as a Must, because speed must not come from skipped checks.
3. A missing source field is flagged and left blank but does not block Confirm, because only unticked required checks block. The record shows "Not provided".
4. Prototype restyled as an iOS app in an iPhone frame, with emoji and simple graphics; behaviour unchanged.

**Evals (hypotheses)**
1. Time-on-task ≤5 min in prototype tests vs 14.6 min. Not yet measured (hypothesis); the 1 min 34 s on the demo confirmation is sample data.
2. 100% of incomplete submissions blocked. Prototype tests pass (19/19 in `tests.html`, headless Chrome).
3. 0 auto-ticked checks. Prototype tests pass (19/19).

## MoSCoW

- **Must:** pre-fill, one-screen one-tap confirm, required-check validation.
- **Should:** time-on-task capture, save draft and resume, inline edit of pre-filled values.
- **Could:** mobile polish, remembered defaults, reassignment-aware pre-fill.
- **Won't:** audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.
