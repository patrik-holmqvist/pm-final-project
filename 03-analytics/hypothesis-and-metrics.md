# Hypothesis & Success Metrics (Module 3)

## Pre-work · Hypothesis check
- **Role , who you are solving for (from M2):** Dispatchers and fleet coordinators at delivery fleets. They reassign routes and monitor live delivery status throughout the day, and they depend on drivers' real-time updates to keep deliveries moving.
- **Goal , what this user is ultimately trying to achieve:** Keep every delivery moving on time by redirecting drivers quickly and trusting that what the dashboard shows is what is actually happening on the road, without having to call or message drivers to confirm.
- **Friction / moment of misery , the specific pain blocking their goal:** The dispatcher reassigns a route to react to a problem, but the change takes 8-15 minutes to reach the driver with no push notification. Meanwhile, completed stops stay "in progress" on the dashboard for 20-60 minutes. She can't trust what she sees, so she drops out of the product to call drivers or message them on WhatsApp to find out what is really happening (UXR-02, UXR-09; BUG-2044, BUG-2072)
- **Current workaround , the external tool or manual process they rely on (M2):** Phone calls and WhatsApp messages to drivers. After reassigning a route, or when a stop still shows "in progress", the dispatcher calls or messages the driver to confirm the new route and to ask whether deliveries are done. Drivers also text completion updates instead of marking stops in the app.


Source: Executive Summary, Platform Sync section. The research mentions no spreadsheet for dispatchers.
- **Problem Hook , your one-sentence framing of the business crisis (M1):** Help fleets deliver faster, or risk losing them to tools that do.
- **Value Proposition , the outcome your initiative promised to deliver (M1):** For dispatchers and fleet coordinators, Velocity makes it quicker and easier to keep deliveries moving. Specialists still have the advanced tools they need, and launching now matters because frontline use is falling and a major customer is testing a competitor.

## Read your data snapshots
- **Does the funnel data confirm your M2 friction point, or does it tell a different story? Note where the numbers align with the qualitative pain you found and where they diverge.:** _(not filled in)_
- **Do the retention patterns align with the workaround your M2 persona used to find content? Note what the Mo. 0→1 drop suggests about the onboarding experience your persona described as frustrating.:** _(not filled in)_
- **Does the LTV gap and the content mix (61% trending for Wanderers) confirm the moment of misery your persona described? Note which segment your persona is in and whether the data confirms their pain.:** _(not filled in)_
- **Does the low adoption confirm your persona is burdened by tools they don’t use? Note whether the low scheduling adoption (42%) for coordinators matches your M2 moment of misery.:** **Reflection, Snapshot 1**

**Does low adoption confirm the persona is burdened by tools they don't use? Partly.**
- Coordinators concentrate on three core features: Live Dispatch Board 91%, Route Optimizer 85%, Compliance Checklist 77%. That supports the "simplify the everyday path" strategy.
- The rest sits below 45%: Shift Scheduling 42% and AI Predictive ETAs 23%. That is clutter relative to their daily work.
- Low adoption isn't proof of burden. It could mean the features are irrelevant to the role, or simply unused. You need research on whether the clutter slows them down.

**Does the 42% scheduling adoption match the moment of misery? No.**
- My moment of misery is reassignment lag and stale dashboard status. That lives in the Live Dispatch Board and Route Optimizer, which coordinators use heavily (91% and 85%).
- Scheduling is a different job. Its 42% adoption doesn't relate to the 8-15 minute lag or the 20-60 minute stale status.

**Nuance:**
- The friction is in the most-used feature, not an ignored one. That strengthens the case: she can't avoid the tool, so the damage is trust, not discoverability.
- Compliance Checklist is high-use at 77% yet flagged as high friction in Snapshot 2. That is a possible second pain point to watch.
- Snapshot 1 is by role, so it says nothing about lag, and it doesn't show how often coordinators fall back to WhatsApp.

**Verdict:** Nuance. Adoption data supports focusing on the dispatch board, and it doesn't match the scheduling angle.
- **Does the workflow data match the manual process or hack you documented in M2? Note whether the specific drop-offs or time gaps explain why your persona avoids the digital tool.:** **Reflection, Snapshot 2**

**Does it match the M2 workaround? Partly, and it points somewhere new.**
- My workaround is calls and WhatsApp after reassignment lag and stale status. The funnel shows no step for that, so it can't confirm the lag or the stale status.
- It does confirm that coordinators leave the product. Only 71% reach route assignment and 18% file the daily report. Work is evidently finished outside RouteLogic.
- **Route assignment is slow:** 8.2 min against a 4.0 benchmark, +4.2 min. That is the step closest to my reassignment friction.

**Do the drop-offs and time gaps explain avoidance? Yes, but not the way I framed it.**
- The biggest gaps are downstream of dispatch: Compliance Checks 14.6 vs 3.0 (+11.6), Shift Handoff 11.3 vs 4.5 (+6.8), Daily Report 9.7 vs 3.0 (+6.7).
- Drop-off compounds: 94% → 71% → 48% → 31% → 18%. The steepest single steps are Assign → Compliance (-23 pts) and Compliance → Handoff (-17 pts), with 29% lost already at assignment.
- So coordinators avoid the tool for admin-heavy steps, not only for the dispatch lag.

**Contradiction to flag:** The "69% abandon after route assignment" line doesn't match the funnel. The funnel shows 29% leaving at that step and 69% gone by the handoff.

**Verdict:** Nuance with some contradiction. My moment of misery, dispatch trust, is real but is not where the data's biggest leak is. Compliance logging is, at nearly 5x the benchmark. That is the pivot to consider, with dispatch lag as the second leak.
- **Look at the CSAT heatmap. Which specific cell most directly maps to your persona’s friction? Note how the NPS trend justifies the urgency of your M1 Problem Hook.:** **Reflection, Snapshot 3**

**Cell that maps to the friction: Coordinators × Core Dispatch (4.1).** My friction is reassignment lag and stale status, which live in dispatch. Its score is the strongest in the row, so the data contradicts a "dispatch is broken" story.

- The coordinator row is weak elsewhere: Compliance 2.2, Reporting 1.3, AI/Predictions 2.4, Scheduling 2.6. The frustration sits around dispatch, not in it.
- The nuance is that 4.1 measures overall satisfaction with the cluster. It doesn't capture the specific lag or trust issue. Coordinators can rate dispatch well and still call drivers to verify.
- The closest evidence for dispatch is the Velocity pilot: route-assign speed is +34%, which supports speed as a lever.

**How NPS justifies the urgency of the hook: it does.**
- Coordinator NPS went from +18 to −12, a 30-point collapse.
- Daily time lost to manual workarounds rose from about 9 to 31 minutes, 3.4x.
- 4 of 5 accounts now cite complexity as a churn reason, against 1 of 8.
- That backs "risk losing them to tools that do" and the major customer testing a competitor. The time lost is also the manual workaround at scale.

**Caveats:**
- Compliance (2.2) and Scheduling (2.6) drive most of the frontline dissatisfaction, as in Snapshot 2.
- The NPS printed as "−12" in your snapshot, and I've read it as −12 because the drop is stated as 30 points.
- None of the three snapshots shows the reassignment lag or the WhatsApp and phone hack directly.

**Verdict across the three snapshots:**
- The crisis is confirmed: NPS, time lost and churn all support the hook.
- The persona and workaround are only partly confirmed.
- The data points to complexity and admin steps, mainly Compliance and handoff, as the leak.
- Dispatch speed is the lever that has evidence behind it, through the pilot.

The next step is the hypothesis. I'd anchor it on complexity and time lost, with dispatch speed as the first thing to test.

## Step 3 · Craft your hypothesis
- **Qualitative evidence (from M2) , quote the specific friction / moment of misery for your persona:** The dispatcher reassigns a route to react to a problem, but the change takes 8-15 minutes to reach the driver with no push notification. Meanwhile, completed stops stay "in progress" on the dashboard for 20-60 minutes. She can't trust what she sees, so she drops out of the product to call drivers or message them on WhatsApp to find out what is really happening (UXR-02, UXR-09; BUG-2044, BUG-2072).
- **Quantitative evidence (from M3) , name the metric or data point that confirms the pain; cite the number:** **Quantitative evidence (M3):** Coordinators spend an average of 31 minutes a day on manual workarounds, up from about 9 two years ago (3.4x). Coordinator NPS fell from +18 to −12. Route assignment takes 8.2 min against a 4.0 benchmark (+4.2 min), and only 71% of coordinators reach that step.


Of these, the 31 minutes of daily time lost is the number that most directly confirms the pain, since it is the cost of the call-and-WhatsApp workaround. The data doesn't isolate the reassignment lag itself, so the table should say the data confirms the pain in aggregate.
- **Persona , role, goal, and the friction you confirmed in the reconciliation steps:** **Persona:** Dispatchers and fleet coordinators at delivery fleets.

**Role:** They reassign routes and monitor live delivery status throughout the day, and they depend on drivers' real-time updates to keep deliveries moving.

**Goal:** Keep every delivery moving on time by redirecting drivers quickly and trusting that what the dashboard shows is what is actually happening on the road, without having to call or message drivers to confirm.

**Friction confirmed in the reconciliation:** Coordinators lose time to manual workarounds, and route assignment is slow. The data supports this overall pain but doesn't isolate the reassignment lag:
- They lose 31 minutes a day to manual workarounds, up from about 9, and NPS fell from +18 to −12.
- Route assignment takes 8.2 min against a 4.0 benchmark.
- Core Dispatch satisfaction is high (4.1), but the surrounding steps are weak: Compliance 14.6 vs 3.0 min, Handoff 11.3 vs 4.5 min.

The friction you confirmed is therefore wider than the original reassignment lag. It is the time lost around dispatch, which includes compliance and handoff. The original lag and stale-status friction still stands from the qualitative research (UXR-02, UXR-09; BUG-2044, BUG-2072), but the data doesn't isolate it.
- **Problem you are solving , one sentence describing the specific friction this initiative removes:** **Problem you are solving:** Dispatchers and coordinators lose about 31 minutes a day to slow, hard-to-trust everyday work, so they fall back on phone calls and WhatsApp to confirm routes and delivery status.
- **Strategic outcome , what behaviour change do you expect, and how does it map to retention / revenue / churn?:** **Strategic outcome:** Coordinators do their everyday dispatch work inside RouteLogic instead of confirming by phone or WhatsApp, and they finish the daily workflow instead of abandoning it.

**Expected behaviour change**
- They assign and reassign routes faster, trusting that the driver and dashboard are current.
- Fewer calls and messages to confirm status.
- More coordinators complete the daily workflow (today 31% finish the handoff and 18% file the report).

**Mapping to the business**
- **Churn:** 4 of 5 accounts cite complexity as a churn reason. Less friction and less time lost (31 min a day today) directly attack that reason.
- **Retention:** Frontline use is falling and coordinator NPS dropped from +18 to −12. A faster, simpler everyday path should reverse the decline and keep the major customer who is testing a competitor.
- **Revenue:** Retained accounts protect existing revenue. The Velocity pilot's +34% route-assign speed is early evidence the lever works. Any revenue figure beyond that would be a hypothesis, since there is no revenue data in the snapshots.

**Caveat:** The data links complexity and time lost to churn and NPS. It doesn't prove that fixing dispatch lag alone will reverse them.
- **Primary success metric (initiative signal) , the leading indicator that tells you the gap is closing:** **Primary success metric:** Average daily time lost to manual workarounds per coordinator.

- **Baseline:** 31 minutes a day (up from about 9 two years ago).
- **Target (hypothesis):** Reduce it toward the 9-minute level, which would be a 70% cut. Treat this as a hypothesis to validate.
- **Why this one:** It measures the call-and-WhatsApp hack directly, it moves faster than NPS or churn, and it ties to the complexity churn reason.

**Supporting signals**
- Route assignment time: 8.2 min today against a 4.0 benchmark. The pilot already shows +34% speed.
- Workflow completion: 31% finish the handoff and 18% file the report today.

The success metric should be the time lost, with route assignment speed as a supporting signal. Speed alone is already proven in the pilot and doesn't show that the workaround is gone.
- **Guardrail metric (product signal) , the metric that must NOT drop; it protects your existing base:** **Guardrail metric:** Manager and specialist satisfaction (CSAT) with Reporting and Compliance, and Reporting/Financial Suite usage.

- **Baseline:** Managers rate Reporting 4.5 and Compliance 3.9. 86% of managers use the Financial Reporting Suite.
- **Threshold (hypothesis):** No drop below those levels, so no more than about 0.3 points lost on either, and usage stays near 86%.
- **Why this one:** Simplifying for coordinators is the tension in your strategy. Cutting or hiding specialist tools could damage the managers who are happiest today and protect the base.

**Secondary guardrail:** Core Dispatch CSAT for coordinators and drivers must not fall below 4.1 and 4.3. It is the one place the frontline is satisfied, and simplifying must not break it.
- **Decision window , how much time or data before you scale, pivot, or kill? minimum threshold to proceed?:** **Decision window:** 12 weeks of pilot data (hypothesis). Your roadmap is 12 weeks, and it is long enough to cover several full shift cycles. Review at week 6 (an early read) and week 12 (the decision).

**Minimum threshold to proceed (hypotheses to confirm):**
- **Primary metric:** Daily time lost drops from 31 min to 20 min or less (about a 35% cut) among pilot coordinators, against a control group.
- **Supporting signal:** Route assignment time keeps the pilot's +34% speed gain.
- **Guardrail:** Manager Reporting CSAT stays at 4.2 or above (baseline 4.5), and coordinator Core Dispatch CSAT stays at 4.1 or above.

**Decision rules**
- **Scale:** The threshold is met and no guardrail is breached, so roll out to the wider base and the at-risk major customer.
- **Pivot:** Time lost falls less than about 15%, or a guardrail is breached. Shift focus to the admin steps (Compliance and Handoff) or revisit the persona.
- **Kill:** There is no measurable improvement by week 12 and the pilot accounts still show falling use.

**Caveat:** The numbers here are hypotheses to agree with your team. The data gives the baselines (31 min, 4.5 CSAT, +34% pilot speed), but not what size of change is enough.
- **Draft your full hypothesis sentence , one to three sentences; quote the metric, name the persona, name the outcome:** Based on qualitative evidence that dispatchers wait 8-15 minutes for reassignments to reach drivers and see stale status for 20-60 minutes (UXR-02, UXR-09; BUG-2044, BUG-2072), and quantitative evidence that coordinators lose 31 minutes a day to manual workarounds (NPS +18 to −12, 4 of 5 accounts citing complexity as a churn reason), I believe that simplifying and speeding up everyday dispatch work (route assignment, compliance logging and shift handoff) for dispatchers and fleet coordinators will result in them working inside RouteLogic instead of phoning and WhatsApping drivers. I'll measure this as a **35% reduction (31 to 20 minutes or less)** in average daily time lost to manual workarounds. I will protect manager Reporting CSAT (baseline 4.5, floor 4.2) and coordinator Core Dispatch CSAT (baseline 4.1), and make a go/no-go decision after a **12-week pilot** with a week-6 check-in.


The 35% target and the CSAT floors are my hypotheses, so agree them with your team.


**Key-learning line:** "My Module 1 hook bet on dispatch speed and trust, but the data showed coordinators are happiest with core dispatch and the real leak is the admin work around it, so my bet widened to total time lost to workarounds."
