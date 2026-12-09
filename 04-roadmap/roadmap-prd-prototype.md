# Roadmap, PRD & Prototype (Module 4)

> **Evidence status:** the 8-15 min reassignment lag, 20-60 min stale status and the UXR/BUG IDs come from `02-discovery/ai-synthesis.md`, which is AI-generated. They are **unverified** (IDs cannot be checked in this repo) and should be validated with coordinators in the pilot.

## Your strategic anchors
- **Persona (Module 2): who are you solving for?:** Dispatchers and fleet coordinators at delivery fleets.

They reassign routes and monitor live delivery status all day, and they depend on drivers' real-time updates to keep deliveries moving. Their goal is to keep every delivery on time without calling or messaging drivers to confirm.

For this roadmap, a one-line version is: "Dispatchers and fleet coordinators who lose about 31 min/day to calls, WhatsApp and manual admin, mostly around route reassignment, compliance logging and shift handoff."
- **Primary success metric (Module 3): your leading indicator:** Average daily time lost to manual workarounds per coordinator.

- **Baseline:** 31 min/day (up from about 9).
- **Target:** 20 min or less, a 35% cut (hypothesis).
- **Definition:** minutes per coordinator per day on calls, messages or manual re-entry to confirm routes or status outside RouteLogic.
- **Supporting signal:** % of route reassignments confirmed in-app without a call or WhatsApp.

Since the pilot is only 4 weeks, the supporting signal and compliance time (14.6 → closer to 3.0 min) are the ones you can realistically move and read inside that window.
- **Moment of misery (Module 2): the specific friction blocking the goal:** After reassigning a route, the dispatcher has no way to know whether the driver received it. The change takes 8-15 minutes to arrive, with no push notification. Completed stops also stay "in progress" for 20-60 minutes. She can't trust the dashboard, so she leaves RouteLogic to call or WhatsApp drivers (UXR-02, UXR-09; BUG-2044, BUG-2072).

Because the scenario goal is compliance friction, add that this is compounded by slow compliance logging (14.6 vs 3.0 min) and shift handoff (11.3 vs 4.5 min). Those are the admin steps coordinators avoid.
- **Guardrail metric (Module 3): what must not drop or break:**

- **Manager Reporting CSAT:** at 4.2 or above (baseline 4.5). It protects the specialists and managers who are happiest today.
- **Coordinator Core Dispatch CSAT:** at 4.1 or above (baseline 4.1). It is the one place the frontline is satisfied, so simplifying must not break it.

Because the goal is compliance friction, also protect compliance completeness: no more missed or incomplete compliance records than today. Faster logging must not mean weaker logging. That one is my suggestion (a hypothesis), and the repo has no baseline for it.

## Scan the backlog & set a human baseline
- **Your instinctive "quick wins" before touching the AI (2 to 3 feature IDs and why):**

- **B6 Driver Alert Notifications:** a push on route changes removes the "did the driver get it?" wait. It hits my moment of misery (8–15 min lag, no confirmation) and is probably small to build.
- **B1 One-Click Compliance Checklist:** it collapses the biggest measured leak (14.6 vs 3.0 min), which fits the compliance-friction goal. It is the highest value of the three.
- **B5 Step Progress Indicator:** a small UI change showing where you are in the workflow. Low effort, but modest value.

These are gut calls, not scored. Effort estimates need engineering to confirm.

## Audit, override & decide
- **Where you overrode the AI (feature, old and new score, why):**

**B11 Reassignment Delivery Confirmation: Value 4 → 5.**

Route changes take 8-15 minutes to reach drivers with no push notification (UXR-02, UXR-09; BUG-2044, BUG-2072). This is my exact moment of misery, and it drives my supporting signal, the share of reassignments confirmed in-app.

**B7 Contextual AI ETA Display: Value 3 → 1.**

Adoption is low (23%) and coordinator CSAT for AI/Predictions is 2.4. It does not reduce time lost to workarounds, so it can't score high.

**B8 Fleet Analytics Manager View: Value 3 → 1.**

Admin reporting is already a strength (manager Reporting CSAT 4.5), and Sales requested it. It does nothing for coordinators' time lost.

**B2 Smart Daily Report Auto-Fill: Effort 4 → 5 (Value stays 4).**

The gap is real: only 18% file the daily report (Module 3 snapshot), and it takes 9.7 vs 3.0 min. But AI auto-fill risks my compliance-completeness guardrail, and a 4-week pilot with 2 engineers is too short to validate it. It becomes a Major Project and goes to Later.
- **Did the AI over-value a Sales or Engineering request your Module 2 interviews do not support?:** **Yes, on two features.** The AI over-valued requests that come from Sales and Legal/Customer Success, which my M2 research doesn't support.

**B8 Fleet Analytics Manager View (origin: Sales): Value 3 → 1.**

- No M2 interview asks for it, and my persona (dispatchers and coordinators) doesn't use manager dashboards.
- Admin reporting is already a strength ("a clear strength", `ai-synthesis.md`), with manager Reporting CSAT at 4.5.
- It does nothing for coordinators' daily time lost. It also tempts the team to spend its 2 engineers on a Sales ask.

**B9 Compliance Audit Trail Export (origin: Legal/Customer Success): Value 3 → 2.**

- No interview names audit export as a pain. The compliance friction in my data is the time it takes to complete the checklist (14.6 vs 3.0 min), not exporting records.
- It is a plausible later need, but it doesn't move my primary metric, so it can't score high. It is Cut for this pilot, to match the interactive roadmap.

**Not over-valued:** B7 (AI ETA) is a product idea, not a Sales or Eng request, and I already dropped it for low adoption.

**Caveat:** my "old" scores are illustrative and unverified (not in the repo). If your AI scored B8 and B9 lower than I assumed, adjust the old-to-new numbers. The reasoning stands either way.
- **Did it underweight something your Module 3 cohort or funnel data strongly supports?:** Yes, B3 (see below). Consolidated override set, with the "old" AI scores illustrative and unverified until a real run is pasted.


| Feature | Old (V/E) | New (V/E) | Why |
| --- | --- | --- | --- |
| B11 Delivery Confirmation | 4/3 | **5/3** | M2 reassignment lag; drives my supporting signal |
| B3 Shift Handoff Wizard | 3/3 | **4/3** | M3: handoff 11.3 vs 4.5 min |
| B2 Daily Report Auto-Fill | 4/4 | **4/5** | Value holds, since the report is a leak; effort rises for the guardrail risk |
| B7 AI ETA | 3/3 | **1/3** | CSAT 2.4, and not a coordinator pain |
| B8 Fleet Analytics | 3/4 | **1/4** | Sales ask; Reporting CSAT is already 4.5 |
| B9 Audit Export | 3/3 | **2/3** | Not an M2 pain |

**Did it underweight something M3 strongly supports? Yes, B3.**

- Handoff takes +6.8 min over benchmark.
- The funnel reaches 31% at handoff (the 48% before it is unverified, not in the repo), so it is the second-largest leak after compliance.
- It sits squarely in my time-lost metric, so Value goes 3 → 4 and it lands in Next.

**Caveat:** B11 is supported more by M2 than by M3.

## Generate your interactive roadmap
- **Your "Now" lane: the 2 to 3 quick wins you will build first:** **My "Now" lane (4-week pilot, 2 engineers + 1 designer)**

1. **B1 One-Click Compliance Checklist.** Compliance takes 14.6 vs 3.0 min, the biggest single leak in the funnel. Value 5, Effort 2.
2. **B6 Driver Alert Notifications.** Push alerts remove the call-and-WhatsApp confirmation loop. Value 4, Effort 2.
3. **B11 Reassignment Delivery Confirmation.** A driver-acknowledged receipt with live status for the dispatcher targets the moment of misery (8-15 min lag). Value 5, Effort 3.

**Why these three:** each directly cuts daily time lost per coordinator (31 → ≤20 min, hypothesis). Together they fit the 2-engineer capacity. None touches manager Reporting CSAT.

**Risk:** B11 depends on the driver-side app. Confirm that early.
**Prototype note:** `Routelogic Prototype/` now includes an illustrative B11 driver companion (second iPhone, same Good / Weak / Offline panel). B1 remains the scoped Now feature; B11 stays Next pending the driver-app feasibility spike, and the companion is a hypothesis, not a measured finding.
- **What you cut, and the "no" you are protecting the scope from:**

**What I cut (for this pilot):**

- **B8 Fleet Analytics Manager View (Sales).** It serves managers, whose Reporting CSAT is already 4.5. It does nothing for coordinator time lost.
- **B7 Contextual AI ETA Display.** AI/Predictions CSAT is 2.4. Surfacing it more widely amplifies a weak feature (adoption 23%).
- **B9 Compliance Audit Trail Export (Legal/Customer Success).** The pain is completing compliance, not exporting records.
- **B10 In-App Coordinator Training (Customer Success).** Training treats the symptom, not the friction. Fix the workflow first.

**The "no" I'm protecting scope from:** "No Sales, Legal or Customer Success requests this pilot. Only work that cuts coordinators' daily time lost (31 → ≤20 min) gets built."

**Why:** with 2 engineers and 4 weeks, each added item pushes out a Now item.

**Revisit when:** the pilot shows the metric moving, or an account makes a request a renewal condition.
- **Prototype or roadmap screenshot link:**
  - Roadmap screenshot: [roadmap-screenshot.png](roadmap-screenshot.png), interactive roadmap: [roadmap-routelogic.html](roadmap-routelogic.html) (lenses: Product, Engineering, Customer/Customer Success, Executive, Cost; the cost lens is assumption-based with editable engineer-weeks and day rate, no real cost data; per-lens screenshots `roadmap-lens-*.png`)
  - Working prototype (iOS-style, B1 One-Click Compliance Checklist): https://patrik-holmqvist.github.io/pm-final-project/04-roadmap/Routelogic%20Prototype/index.html, folder: [Routelogic Prototype](<Routelogic Prototype/README.md>), PRD: [prd-and-prototype.md](prd-and-prototype.md)
