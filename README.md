# My Product: Product Management Final Project by Patrik Holmqvist

> My final project for Product School's **Product Management** certification: one product concept, **RouteLogic Velocity**, taken from a raw problem to a launch-ready concept across six in-class labs.

**Live pages:** [Final presentation](https://patrik-holmqvist.github.io/pm-final-project/final-presentation.html) · https://patrik-holmqvist.github.io/pm-final-project/ · [Working prototype](https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html)

---

## Deliverables at a glance

| # | Deliverable | Module | Status | File |
|---|---|---|---|---|
| 1 | **Strategic Discovery Map** (groundwork) | M1 | ☑ | `01-product-thinking/strategic-map.md` |
| 1 | **Problem Hook & Value Proposition** (+ hypothesis) | M1 | ☑ | `01-product-thinking/problem-hook.md` |
| 2 | **AI Synthesis**, Product Health & Insights Summary | M2 | ☑ | `02-discovery/ai-synthesis.md` |
| 2 | **Competitive Analysis & Journey Map** | M2 | ☑ | `02-discovery/competitive-and-journey.md` |
| 3 | **Hypothesis & Success Metrics** | M3 | ☑ | `03-analytics/hypothesis-and-metrics.md` |
| 4 | **Roadmap, PRD & Prototype** | M4 | ☑ | `04-roadmap/roadmap-prd-prototype.md` |
| 4 | **Interactive Roadmap** (Now / Next / Later, with Product, Engineering, Customer Success, Executive and Cost lenses; cost view is assumption-based) | M4 | ☑ | `04-roadmap/roadmap-routelogic.html` |
| 4 | **PRD & Prototype Sprint** (B1 PRD) | M4 | ☑ | `04-roadmap/prd-and-prototype.md` |
| 4 | **Working Prototype** (B1 One-Click Compliance Checklist) | M4 | ☑ | `04-roadmap/Routelogic Prototype/index.html` ([README](<04-roadmap/Routelogic Prototype/README.md>)) |
| 5 | **Experimentation Plan** (scoped to B1; desk validation, no A/B run) | M5 | ☑ | `05-experimentation/experimentation-plan.md`, `05-experimentation/desk-validation.md` |
| 6 | **GTM Strategy & Success Dashboard** | M6 | ☑ | `06-launch/gtm-and-dashboard.md` |
| 6 | **Individual Insights** (reflection) | M6 | ☑ | `06-launch/individual-insights.md` |
| ★ | **Final Project Presentation** (the deck you submit) | M6 | ◐ | `final-presentation.html`: six chapters (Strategy, Research, Blueprint, Validation, Launch, Story) with click-through evidence and the live prototype. Live: https://patrik-holmqvist.github.io/pm-final-project/final-presentation.html |

**Readiness:** see [FINAL-READINESS.md](FINAL-READINESS.md) for the submission audit and presentation outline.

## Evidence legend

- **Measured:** figures from the Module 3 workflow snapshot (31 min/day, compliance 14.6 vs 3.0 min, CSAT scores). The snapshot is scenario data supplied with the course.
- **Estimated:** analytical estimates such as the desk validation and the sample-size maths. No A/B test was run and Module 5 has no results.
- **Assumed:** every target, threshold, owner, date and cost, plus the AI-generated Module 2 findings (8-15 min lag, 20-60 min stale status, UXR/BUG IDs), which are unverified.

## The project in one sentence

RouteLogic Velocity helps dispatchers and fleet coordinators keep deliveries moving by cutting the daily time lost to manual workarounds.

## Storyline

- **M1 Hook (v2):** Coordinators now lose about 31 minutes a day to workarounds (up from about 9), NPS has fallen from +18 to -12, and a major account is testing a competitor: fix the admin around dispatch or lose fleets to tools that do.
- **M2 Persona:** Dispatchers and fleet coordinators who fall back on phone calls and WhatsApp because reassignments and status lag.
- **M3 Data:** Coordinators lose 31 min/day to workarounds; the biggest leaks are the admin steps around dispatch.
- **M3 Hypothesis:** Removing the admin work around dispatch, starting with a one-click compliance checklist, cuts daily time lost from 31 to 20 min or less (hypothesis).
- **M4 Roadmap & prototype:** Now = B1 (build and a 4-week pilot) plus a 2-week driver-channel feasibility spike; B6 and B11 are in Next to keep the pilot test clean. B1 One-Click Compliance Checklist is built as an iOS-style [working prototype](https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html) (mock data; time-on-task ≤5 min is an unmeasured hypothesis). A Test panel simulates weak signal and offline (assumption to validate in the pilot).

## How to submit

- Submit `final-presentation.html` as the final presentation, with the link to this repo.
- How to present: arrow keys, space or swipe move between slides; D opens the details behind a slide; E highlights every number you can open; a #number in the URL (for example `final-presentation.html#7`) links to a slide. The chapter strip at the top jumps between the six chapters.
- You have **7 days** from the day your cohort ends to submit your presentation and the link to this repo on the learning platform.

## Repo structure

```
pm-final-project/
├── README.md                              ← this dashboard
├── 01-product-thinking/
│   ├── strategic-map.md                   ← M1 lab 1: strategic discovery map
│   └── problem-hook.md                    ← M1 lab 2: problem hook + value prop ★ Deliverable 1
├── 02-discovery/
│   ├── ai-synthesis.md                    ← M2 lab 1: product health & insights summary
│   └── competitive-and-journey.md         ← M2 lab 2: workaround + journey map ★ Deliverable 2
├── 03-analytics/
│   └── hypothesis-and-metrics.md          ← M3: hypothesis + success metrics ★ Deliverable 3
├── 04-roadmap/
│   ├── roadmap-prd-prototype.md           ← M4 lab 1: roadmap + prioritization ★ Deliverable 4
│   ├── prd-and-prototype.md               ← M4 lab 2: PRD + prototype
│   ├── roadmap-routelogic.html            ← interactive roadmap with 5 lenses (+ roadmap-lens-*.png screenshots)
│   └── Routelogic Prototype/              ← iOS-style working prototype (open index.html)
├── 05-experimentation/
│   └── experimentation-plan.md            ← M5: experimentation plan          ★ Deliverable 5
└── 06-launch/
    └── gtm-and-dashboard.md               ← M6: GTM plan + success dashboard  ★ Deliverable 6
```
