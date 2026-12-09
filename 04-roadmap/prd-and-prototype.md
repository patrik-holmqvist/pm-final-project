# PRD & Prototype Sprint (Module 4)

**Author:** Patrik Holmqvist · **Status:** Draft · **Target:** High-Fidelity Prototype

Roadmap context: see [roadmap-prd-prototype.md](roadmap-prd-prototype.md) and the [interactive roadmap](roadmap-routelogic.html). Live prototype: [open on GitHub Pages](https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html) ([folder](<Routelogic Prototype/README.md>)). All targets below are hypotheses.

## Pick & scope with MoSCoW
- **The "Now" feature you are scoping (name and one-line core description):** B1 One-Click Compliance Checklist. A coordinator completes route compliance on one pre-filled screen with one confirm tap.
- **Your finalized Must-Haves (after overriding the AI):** Pre-fill route, vehicle and driver; one screen with one-tap confirm; required-check validation that blocks an incomplete record.
- **What you demoted from Must to Should or Won't, and why:**
  - Should: time-on-task capture, save draft and resume, inline edit of pre-filled values, because 3 Musts is what 2 engineers can deliver in the build weeks.
  - Could: mobile polish, remembered defaults, reassignment-aware pre-fill.
  - Won't this pilot: B6 and B11 builds (Next, so the pilot isolates B1), audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.

## Generate your Simplified PRD
- **One thing your PRD makes explicit that a vague brief would have missed:** Required checks are never auto-ticked and a missing source field is flagged and left blank, never guessed, so faster logging cannot mean weaker logging.

The PRD follows.

### 1. The Big Picture

**Vision:** A coordinator completes compliance on one pre-filled screen with one confirm tap.

**Press release:** RouteLogic Velocity coordinators lose 14.6 min on each compliance step, against a 3.0 min benchmark. The One-Click Compliance Checklist pre-fills route, vehicle and driver, so coordinators review instead of retyping. In the pilot, coordinators confirm in one tap, and required checks still block an incomplete record. Target: 14.6 → ≤5 min (hypothesis).

**Success metrics:**
- Primary: average daily time lost to manual workarounds per coordinator, 31 → ≤20 min (hypothesis).
- Guardrail: compliance-record completeness stays at 100% of required checks (no baseline yet; hypothesis).

### 2. The Details

**User stories**
1. As a coordinator, I want known fields pre-filled so that I don't retype them. AC: route, vehicle and driver are populated on open.
2. As a coordinator, I want one confirm tap so that I finish quickly. AC: all required checks done → one tap submits.
3. As a coordinator, I want to be blocked on missed checks so that records stay valid. AC: submit disabled and the missing check highlighted.

**Screens (3)** (built as an iOS-style app inside an iPhone frame, with emoji and simple graphics: a 3-step progress bar, a checks progress ring, circular checkmarks)
1. Entry point: "Compliance due" task cards (🚚 route, 🪪 driver, ⚠️ when data is missing). Tapping a card starts the checklist directly (no separate Start step); a day-progress card shows routes done today.
2. Feature core: one scrollable screen with pre-filled fields and required checks (large tappable rows), a coach strip and level label, and one primary button that changes with state ("N checks left" → "Confirm compliance ✅"). A ✕ cancels (nothing saved).
3. Confirmation: 🎉 success state, record summary, elapsed time, and a time card comparing this run with 14.6 min today and the ≤5 min target (prototype session, not measured data; hypothesis). "Next route ›" continues the flow.

A persistent header shows "Step X of 3", a progress ring (checks done, e.g. 3/5) and a 3-segment bar, so there is no back-and-forth navigation.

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
- Weak signal (assumption, hypothesis) → loading and saving are slower, the screen shows "Saving…", a timed-out save keeps all ticks and edits and offers Retry.
- B11 companion (hypothesis): Sent → Delivered → Acknowledged on a second, driver-side iPhone. Acknowledge is enabled only after delivery and only by a driver tap; the coordinator phone shows a live status chip only after a reassignment is sent, so the B1 flow is unchanged.
- Offline → checks can still be ticked locally; Confirm (once all required checks are ticked) saves the record on the device with a pending badge ("Saved on device, will sync ⏳"), and it syncs automatically when the connection is Good ("Synced ✅"). The record is never marked synced before that.

**Technical constraints:** no external APIs, no login, mock data; offline behaviour is a simulation.

### 3. The Logistics

**Features out:** B6 driver alerts and the B11 driver build (Next, so the pilot isolates B1), audit PDF export (B9), daily report auto-fill (B2), manager analytics (B8), AI-suggested answers (B7), custom templates.

**Edge cases**
- Required check missed → submit blocked.
- Source data missing → field blank and flagged (⚠️). It does not block Confirm, only unticked checks do.
- Coordinator abandons midway → nothing saved (draft is a Should).
- Safety guard: the prototype never auto-ticks a check.
- Weak signal or offline (assumption, hypothesis; no repo evidence yet, to validate in the pilot) → no ticks, edits or submissions are lost when the signal drops mid-flow; an incomplete record is never queued. A Test panel to the left of the phone simulates Good / Weak / Offline (mock only, no real network).
- B11 companion (illustrative): weak signal → push delivery is delayed once and the dispatcher sees a Retry; offline → the driver's Acknowledge is saved on the device ("Saved on device ⏳") and the dispatcher sees "waiting for driver signal"; on Good it syncs to Acknowledged ✅. Nothing is auto-acknowledged.

**Decision log**
1. Time-on-task logging and draft-save demoted to Should, keeping 3 Musts for 2 engineers in 4 weeks.
2. Validation kept as a Must, because speed must not come from skipped checks.
3. A missing source field is flagged and left blank but does not block Confirm, because only unticked required checks block. The record shows "Not provided".
4. Prototype restyled as an iOS app in an iPhone frame, with emoji and simple graphics; behaviour unchanged.
5. Fewer taps and a continuous flow: card tap starts the checklist, checks and fields share one screen, the primary button label follows state, no back navigation. No "tick all" shortcut, because checks are never auto-ticked.
6. Tasteful gamification (progress ring, levels, coach text, time card, confetti) so users see how far along they are. Levels and the comparison are prototype feedback only, not measured data (hypothesis).
7. Weak-signal scenario kept deliberately small: a simulated offline queue of finished records (kept in the browser session, mock) that syncs when the Test panel is set to Good. It is not the "save draft and resume" Should: unfinished work is still not saved and ✕ still saves nothing. Only a complete record (all required checks ticked) can be queued, so offline tolerance never skips validation. Weak signal is an assumption to validate in the pilot, not a finding.
8. B11 driver companion: B1 is the only Now build and the coordinator flow is unchanged. A small second iPhone ("Driver", toggled from the Test panel) shows the driver side of B11: reassignment push, one-tap Acknowledge, Sent / Delivered / Acknowledged, driven by the same Good / Weak / Offline panel. It is illustrative only (mock, useState only, never auto-acknowledges) and B11 stays in Next; a 2-week driver-channel feasibility spike in weeks 3 to 4 comes first. Weak-signal framing now covers both the coordinator (in depot or mobile) and the driver in the field; it remains an assumption to validate in the pilot.

**Evals (hypotheses)**
1. Time-on-task ≤5 min in prototype tests vs 14.6 min. Not yet measured (hypothesis); the 1 min 34 s on the demo confirmation is sample data.
2. 100% of incomplete submissions blocked. Prototype tests pass (69/69 in `tests.html`, headless Chrome).
3. 0 auto-ticked checks. Prototype tests pass (69/69).
4. 0 lost submissions when signal drops (weak or offline): records are saved on the device and sync later (hypothesis). Prototype tests pass for weak, offline, queue, sync and no data loss; how often drivers lose signal is not measured, to validate in the pilot.
5. B11 driver companion (illustrative, hypothesis): 0 acknowledgements auto-sent, and an offline acknowledgement is queued on the driver device and shown to the dispatcher as "waiting for driver signal" until it syncs. Prototype tests pass for good, weak and offline; real driver-app behaviour is not measured.

## Prompt-to-prototype sprint
- **Where the prototype revealed a gap in your PRD logic (what you updated):** The PRD did not say what happens when a source field is missing. The prototype showed that blocking Confirm on missing data stalls the coordinator, so the rule is now: a missing field is flagged and shown as "Not provided", and only unticked required checks block Confirm (decision log item 3).
- **Your prototype, as a link or a screenshot:** [Working prototype on GitHub Pages](https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html) and its [folder](<Routelogic Prototype/README.md>). The prototype uses mock data, and offline behaviour is a simulation.
