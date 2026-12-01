# Hypothesis & Success Metrics

> **Module 3 · ★ Deliverable 3.** Repo file `03-analytics/hypothesis-and-metrics.md` — part of your submission.
> Do the lab in the **Module 3 · Exercise Guide** (linked from the Module 3 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Problem, Value & Hypothesis** slide of your Module 6 final deck.

## Finalized product hypothesis

> Based on qualitative evidence that dispatchers wait 8-15 minutes for reassignments to reach drivers and see stale delivery status for 20-60 minutes (UXR-02, UXR-09; BUG-2044, BUG-2072), and quantitative evidence that coordinators now lose 31 minutes a day to manual workarounds (up from about 9), with NPS down from +18 to -12 and 4 of 5 accounts citing complexity as a churn reason, I believe that simplifying and speeding up everyday dispatch work (route assignment, compliance logging and shift handoff) for dispatchers and fleet coordinators will result in them working inside RouteLogic instead of phoning and WhatsApping drivers, as measured by a 35% reduction (31 to 20 minutes or less) in average daily time lost to manual workarounds. I will protect manager Reporting CSAT (baseline 4.5, floor 4.2) and coordinator Core Dispatch CSAT (baseline 4.1) and make a go/no-go decision after a 12-week pilot with a week-6 check-in.

**Problem:** Coordinators lose about 31 min/day to slow, hard-to-trust everyday work, so they fall back on phone calls and WhatsApp.
**Persona:** Dispatchers and fleet coordinators.

**Evolution from the Module 1 hook:** The M1 hook focused on dispatch speed and trust. The data showed coordinators are happiest with Core Dispatch (CSAT 4.1) and the biggest leaks are the admin steps around it (Compliance 14.6 vs 3.0 min, Handoff 11.3 vs 4.5 min), so the bet widened to total time lost.

## Success metrics

| Metric | Type | Target | Why it matters |
|---|---|---|---|
| North-star: avg daily time lost to manual workarounds per coordinator | North-star | Baseline 31 min; target 20 min or less (hypothesis) | Direct measure of coordinators leaving RouteLogic for phone and WhatsApp |
| Route assignment time | Leading indicator | 8.2 min vs 4.0 benchmark; pilot +34% speed | Early signal that everyday dispatch is getting faster |
| Workflow completion | Leading indicator | 31% complete handoff, 18% file report (baselines) | Shows whether admin steps around dispatch are being finished in-product |
| Manager Reporting CSAT | Guardrail | Baseline 4.5; floor 4.2 | Simplifying must not hurt managers' reporting experience |
| Manager Compliance CSAT | Guardrail | Baseline 3.9 | Compliance logging changes must not make it worse |
| Financial Reporting Suite usage | Guardrail | 86% of managers (baseline) | Specialist tools must stay in use |
| Coordinator Core Dispatch CSAT | Guardrail | Baseline 4.1 | Protect what coordinators like today |
| Driver Core Dispatch CSAT | Guardrail | Baseline 4.3 | Driver experience must not regress |

## Decision window and criteria

- **Window:** 12 weeks, check-ins at week 6 and week 12.
- **Scale:** Target met and no guardrail breached.
- **Pivot:** Time lost falls under ~15% or a guardrail is breached (shift focus to Compliance/Handoff).
- **Kill:** No measurable improvement by week 12.

_Targets and thresholds are hypotheses to agree with the team._
