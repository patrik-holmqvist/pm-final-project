# Roadmap, PRD & Prototype (Module 4)

The 8-15 min reassignment lag, the 20-60 min stale status and the UXR/BUG IDs come from `02-discovery/ai-synthesis.md`, which is AI-generated. They are unverified and are to be validated with coordinators in the pilot. The "old" AI scores below are illustrative and unverified.

## Your strategic anchors
- **Persona (Module 2): who are you solving for?:** Dispatchers and fleet coordinators at delivery fleets. They reassign routes and monitor live delivery status all day, and they depend on drivers' real-time updates to keep deliveries moving. They lose about 31 min a day to calls, WhatsApp and manual admin around route reassignment, compliance logging and shift handoff.
- **Primary success metric (Module 3): your leading indicator:** Average daily time lost to manual workarounds per coordinator. Baseline 31 min/day (up from about 9). Target 20 min or less, a 35% cut (hypothesis). It is measured as minutes per coordinator per day on calls, messages or manual re-entry outside RouteLogic. Compliance task time (14.6 min, benchmark 3.0) is the nearer signal that B1 can move inside the 4-week pilot.
- **Moment of misery (Module 2): the specific friction blocking the goal:** After reassigning a route, the dispatcher cannot tell whether the driver received it. The change takes 8-15 minutes to arrive with no push notification, and completed stops stay "in progress" for 20-60 minutes (UXR-02, UXR-09; BUG-2044, BUG-2072; unverified). The dispatcher stops trusting the dashboard and leaves RouteLogic to call or WhatsApp drivers. Around that sit the admin steps coordinators avoid: compliance logging (14.6 vs 3.0 min) and shift handoff (11.3 vs 4.5 min).
- **Guardrail metric (Module 3): what must not drop or break:**
  - Manager Reporting CSAT at 4.2 or above (baseline 4.5).
  - Coordinator Core Dispatch CSAT at 4.0 or above (baseline 4.1, investigate at 4.05). This is the one place the frontline is satisfied, so simplifying must not break it.
  - Compliance completeness: no more missed or incomplete compliance records than today (hypothesis; no baseline in the repo).

## Scan the backlog & set a human baseline
- **Your instinctive "quick wins" before touching the AI (2 to 3 feature IDs and why):**
  - B6 Driver Alert Notifications: a push on route changes removes the "did the driver get it?" wait and hits the moment of misery.
  - B1 One-Click Compliance Checklist: it collapses the biggest measured leak (14.6 vs 3.0 min). Highest value of the three.
  - B5 Step Progress Indicator: a small UI change showing where you are in the workflow. Low effort, modest value.
  - These are gut calls, not scored. Effort estimates need engineering to confirm.

## Audit, override & decide
- **Where you overrode the AI (feature, old and new score, why):**
  - B11 Reassignment Delivery Confirmation, Value 4 to 5: reassignment lag is the moment of misery. The lag figure is unverified, so this override is illustrative.
  - B7 Contextual AI ETA Display, Value 3 to 1: adoption is 23% and AI/Predictions CSAT is 2.4. It does not reduce time lost to workarounds.
  - B8 Fleet Analytics Manager View, Value 3 to 1: reporting is already a strength (manager Reporting CSAT 4.5), and it does nothing for coordinators' time lost.
  - B2 Smart Daily Report Auto-Fill, Effort 4 to 5 (Value stays 4): only 18% file the daily report and it takes 9.7 vs 3.0 min, but auto-fill risks the compliance-completeness guardrail and is too large for a 4-week pilot. It goes to Later.
- **Did the AI over-value a Sales or Engineering request your Module 2 interviews do not support?:** Yes, two features.
  - B8 Fleet Analytics Manager View (origin: Sales), Value 3 to 1. No interview asks for it and coordinators do not use manager dashboards.
  - B9 Compliance Audit Trail Export (origin: Legal/Customer Success), Value 3 to 2. The compliance friction in the data is the 14.6 min to complete the checklist, not exporting records. It is cut for this pilot.
  - B7 is a product idea, not a Sales or Engineering request, and was already dropped for low adoption.
- **Did it underweight something your Module 3 cohort or funnel data strongly supports?:** Yes, B3 Shift Handoff Wizard. Handoff takes 6.8 min over the benchmark and only 31% of the funnel reaches it (the 48% before it is unverified), so it is the second-largest leak after compliance. Value goes 3 to 4 and it lands in Next. B11 is supported more by Module 2 than by Module 3.

| Feature | Old (V/E) | New (V/E) | Why |
| --- | --- | --- | --- |
| B11 Delivery Confirmation | 4/3 | 5/3 | Reassignment lag (unverified); drives the supporting signal |
| B3 Shift Handoff Wizard | 3/3 | 4/3 | Handoff 11.3 vs 4.5 min |
| B2 Daily Report Auto-Fill | 4/4 | 4/5 | Value holds; effort rises for the guardrail risk |
| B7 AI ETA | 3/3 | 1/3 | CSAT 2.4, not a coordinator pain |
| B8 Fleet Analytics | 3/4 | 1/4 | Sales ask; Reporting CSAT already 4.5 |
| B9 Audit Export | 3/3 | 2/3 | Not a Module 2 pain |

## Generate your interactive roadmap
- **Your "Now" lane: the 2 to 3 quick wins you will build first:** Now is B1 plus a driver-channel spike.
  - B1 One-Click Compliance Checklist (Value 5, Effort 2): build and a 4-week pilot. Compliance takes 14.6 vs 3.0 min, the biggest single leak.
  - Driver-channel feasibility spike (weeks 3 to 4, 2 weeks): learning, not shipping. It checks whether the driver side can acknowledge a reassignment, so B11 is not built on a guess.
  - Next: B6 Driver Alert Notifications (Value 4, Effort 2, behind a flag if built), B11 Reassignment Delivery Confirmation (Value 5, Effort 3, after the spike), B3 Shift Handoff Wizard.
  - Why B6 and B11 are not in Now: test isolation and evidence risk. Building them alongside B1 would mix their effect into the pilot result, and B11 depends on a driver app and on an unverified lag figure. The 2-engineer budget is a placeholder and is not the reason.
  - The prototype in `Routelogic Prototype/` has an illustrative B11 driver companion (second iPhone). It is a hypothesis, not a measured finding.
- **What you cut, and the "no" you are protecting the scope from:**
  - B8 Fleet Analytics Manager View (Sales): serves managers, whose Reporting CSAT is already 4.5.
  - B7 Contextual AI ETA Display: AI/Predictions CSAT is 2.4 and adoption is 23%.
  - B9 Compliance Audit Trail Export (Legal/Customer Success): the pain is completing compliance, not exporting records.
  - B10 In-App Coordinator Training (Customer Success): training treats the symptom, not the friction.
  - The "no": no Sales, Legal or Customer Success requests this pilot. Only work that cuts coordinators' daily time lost (31 to 20 min or less) gets built. Revisit when the pilot shows the metric moving, or when an account makes a request a renewal condition.
- **Prototype or roadmap screenshot link:**
  - Roadmap screenshot: [roadmap-screenshot.png](roadmap-screenshot.png). Interactive roadmap: [roadmap-routelogic.html](roadmap-routelogic.html), with Product, Engineering, Customer Success, Executive and Cost lenses. The cost lens is assumption-based with editable engineer-weeks and day rate. Per-lens screenshots are `roadmap-lens-*.png`.
  - Working prototype of B1: https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html. Folder: [Routelogic Prototype](<Routelogic Prototype/README.md>). PRD: [prd-and-prototype.md](prd-and-prototype.md).
