# Desk validation: B1 One-Click Compliance Checklist

> **Analytical estimate, not an A/B test. No user data, no participants, no pilot.** No real experiment was run. This file replaces "experiment results" in the experimentation plan until the pilot (see `experimentation-plan.md`). Every operator time and every manual-process step below is an **assumption**.

## Question

Does the B1 prototype flow need fewer steps, taps and screen switches than a manual compliance task, on a keystroke-level model (KLM) estimate?

## Method

Keystroke-Level Model (Card, Moran and Newell), using textbook operator times. I counted operators for two flows and summed them. Nothing was timed with people.

| Operator | Meaning | Assumed time (s) |
|---|---|---|
| K | Keystroke (average skilled typist) | 0.28 |
| P | Point at a target | 1.10 |
| B | Click or tap | 0.20 (assumed for touch) |
| H | Move hands between devices | 0.40 |
| M | Mental preparation (read, decide) | 1.35 |

## Flow A: manual compliance task (assumed; the repo does not describe the real manual steps)

Assumption: the coordinator opens a compliance form, looks up route, vehicle and driver in other screens, retypes them, ticks five checks and submits.

| Step | Operators | Time (s) |
|---|---|---|
| Open the compliance form | M + P + B | 2.65 |
| Look up and retype 3 fields (route, vehicle, driver; about 52 characters in total) | 3 × (M + H) + 52 K | 5.25 + 14.56 = 19.81 |
| Switch to the source screen and back, once per field (6 switches) | 6 × (P + B) | 7.80 |
| Tick 5 required checks | 5 × (M + P + B) | 13.25 |
| Submit | M + P + B | 2.65 |
| **Total** | | **46.2 s** |

Counts: 3 screens or tools, 6 screen switches, about 52 keystrokes, 7 taps or clicks (form, 5 ticks, submit).

## Flow B: B1 prototype (the actual flow in `04-roadmap/Routelogic Prototype/`)

| Step | Operators | Time (s) |
|---|---|---|
| Tap the "Compliance due" card (entry screen) | M + P + B | 2.65 |
| Scan the pre-filled route, vehicle and driver | M | 1.35 |
| Tick 5 required checks (never auto-ticked) | 5 × (M + P + B) | 13.25 |
| Tap Confirm (enabled only when all 5 are ticked) | M + P + B | 2.65 |
| **Total** | | **19.9 s** |

Counts: 3 screens (entry, checklist, confirmation), 0 screen switches to other tools, 0 keystrokes, 7 taps (card, 5 ticks, Confirm).

## Result (analytical estimate)

| | Manual (assumed) | B1 prototype | Change |
|---|---|---|---|
| Estimated execution time | 46.2 s | 19.9 s | about -57% |
| Keystrokes | about 52 | 0 | -52 |
| Screen switches to other tools | 6 | 0 | -6 |
| Taps or clicks | 7 | 7 | 0 |

## Limits (read before quoting any number)

- **This does not validate the 14.6 → ≤5 min hypothesis.** The measured 14.6 min (Module 3) is far above this model's 46 s. KLM covers only error-free execution; it excludes waiting, interruptions, hunting for data, rework after mistakes, and calls to drivers. Those probably dominate the 14.6 min, and this file cannot show whether B1 removes them.
- The manual flow is my assumption, not an observed process. Real accounts may differ in steps, tools and typing.
- Operator times are textbook averages, not measured for RouteLogic coordinators or touch screens.
- The prototype uses mock data and has no weak-signal or real-system latency in this estimate. The weak-signal and offline behaviour is an assumption to validate in the pilot.
- Tap count is unchanged on purpose: validation (all checks ticked) is a Must, so speed must not come from skipped checks.

## What it supports, and what it does not

- Supports (weakly): pre-fill removes retyping and tool switching, which is the mechanism B1 relies on.
- Does not support: any claim about minutes saved per day, the 31 → ≤20 min primary metric, adoption, or CSAT.

## Next step

Run the real pilot (see `experimentation-plan.md`) to measure time on task, adoption and guardrails with coordinators.
