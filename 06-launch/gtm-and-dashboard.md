# GTM Strategy & Success Dashboard (Module 6)

## Get your prior work ready
- **The feature you're launching from your M4 PRD, one feature, not a list:** **Feature:** B1 One-Click Compliance Checklist.
- **What your M5 experiment told you shipped / iterating, the evidence behind the launch:** No A/B test has been run. The launch begins as a pilot, which serves as the first validation. We will iterate based on pilot results against the guardrails."
- **Your persona pull your M2 persona, this anchors your audience:** **M2 persona (from the repo): Dispatchers and fleet coordinators** at delivery fleets.

For the GTM audience line: "Dispatchers and fleet coordinators who lose about 31 min a day to manual workarounds, starting with compliance paperwork."

## Set your goal, then your audience
- **Primary GTM goal awareness · engagement · conversion, pick one:** Engagement
- **Why this goal? what makes this the right goal for this feature right now:** 1. **The audience already owns the product.** These are existing Velocity customers, so awareness adds nothing.
2. **There's nothing to convert.** B1 is a free improvement inside an existing workflow, with no purchase or sign-up.
3. **It matches your metric.** Time lost per coordinator (31 → ≤20 min) only falls if coordinators actually use the checklist.
4. **It fits the evidence.** The 23% AI ETA adoption shows that shipping a feature doesn't mean it gets used. Adoption is the real risk.


**One-line answer for the builder:** "Engagement: get existing dispatchers and coordinators to use the One-Click Compliance Checklist regularly, because the time-saved metric only moves with repeat use."
- **Target audience the specific segment your goal implies, be precise:** **Target audience:** Dispatchers and fleet coordinators at existing Velocity delivery-fleet customers who complete route compliance paperwork manually each day, starting with a pilot cohort of those accounts.


**Why this is precise:**


- **Role:** coordinators and dispatchers, not drivers. B1 is coordinator-side, and drivers come with B11 later.
- **Existing users:** accounts already on Velocity, so there's no acquisition.
- **Behavior:** people who do compliance checks by hand today, where the evidence is strongest (14.6 vs 3.0 min).
- **Starting point:** a pilot cohort first, then wider rollout once the guardrails hold.


**Placeholders to fill from real data:** the cohort size and the account selection criteria. The repo has none, so I won't invent them. A sensible rule is to choose accounts with high compliance volume and a named CS owner.

## Size your launch
- **Launch tier S (minimal) · M (targeted) · L (multi-channel) · XL (full GTM):** **M (targeted).**


It fits because B1 is a core daily workflow for a defined segment, not the whole base. The impact is on retention and satisfaction rather than revenue, and the effort is small (Effort 2). Silence would hurt adoption, so S is too quiet, but L and XL would be over-investment for an internal improvement.
- **Justification reach + revenue impact + what silence would risk:** **Reach:** B1 affects every coordinator who does compliance paperwork. That's a core daily task for a defined segment of existing Velocity users, so it's targeted rather than broad. The exact user count isn't in the repo.

**Revenue impact:** indirect. It supports retention and satisfaction (NPS +18 → −12, 31 min per day lost) rather than creating new revenue or an upsell, so it doesn't justify L or XL.

**Risk of silence:** moderate. A quiet release would likely go unnoticed and adoption would stall, as the 23% AI ETA adoption shows. Engagement is the goal, so S is too light.

**Conclusion:** M. It's enough to drive awareness inside the product and in CS conversations, without over-investing in a low-effort, internal improvement.
- **Is this a launch or a release? does it need go-to-market, or can it just ship?:** **A launch, at a small scale.** It needs a light go-to-market and shouldn't just ship.


**Why it's more than a release:**


- Your goal is engagement, and the metric (31 → ≤20 min) only moves if coordinators change a daily habit.
- The 23% AI ETA adoption shows that shipping a feature doesn't mean it gets used.
- Coordinators have to learn a new way of doing compliance, so they need a nudge and support from CS.


**Why it's not a big launch:**


- It's Effort 2.
- It's an internal improvement for existing users.
- It brings no new revenue and needs no external marketing.


**Answer for the builder:** "Launch (tier M). It changes a daily workflow, so it needs a targeted rollout with in-app prompts and CS onboarding. A plain release would risk low adoption."

## Choose your top three channels and plan assets
- **Channel 1 owned / earned / paid, and why it reaches your audience:** **Owned, in-app prompt and banner on the dispatch screen.**


**Why it reaches your audience:** coordinators spend their day inside Velocity, and the compliance task happens on that screen. A prompt at the moment they start the paperwork reaches them at the point of need, at no media cost, and it's measurable (views, clicks, completions). Pilot accounts are chosen for daily activity, so the prompt reaches the whole cohort. Any low-activity account gets direct outreach from its Customer Success contact instead.
- **Channel 2 owned / earned / paid, and why:** **Channel 2: Owned, Customer Success-led onboarding.** A short call or walkthrough for each pilot account.


**Why it reaches your audience:** the pilot cohort is small and defined, and each account has a named Customer Success contact. A walkthrough builds trust and habit better than a banner alone, which matters for a daily workflow change. It also surfaces early feedback, such as weak-signal issues. It's low cost, because it uses existing Customer Success time.
- **Channel 3 owned / earned / paid, and why:** **Channel 3: Earned, pilot customer champions.** A pilot coordinator shares their time saved with peers, through a short quote or a Customer Success-hosted peer session.


**Why it reaches your audience:** coordinators trust other coordinators more than vendor messaging. Peer proof helps move the wider rollout from the pilot cohort to everyone.


**Caveat:** this is a hypothesis. It only works if the pilot shows a real result. Without one, there's nothing to share, so you'd fall back to the release note.
- **Enablement & assets what Sales / CS / Support need, plus the assets to build (one-pager, demo, etc.):** **What each team needs**


- **Sales:** a one-line message ("Compliance in one screen: pre-filled, one confirm tap"), who it's for, and a note that no new revenue or pricing is attached. Sales shouldn't promise time savings, because the targets are hypotheses.
- **Customer Success:** a pilot account list, a walkthrough script, the success measures to track (time on task, weekly use) and a way to collect feedback.
- **Support:** an FAQ and troubleshooting notes. They need the known limits: weak-signal and offline behaviour are hypotheses, and Confirm is blocked until every required check is ticked.


**Assets to build**


1. One-page quick guide
2. 2-minute demo video (the prototype screens can serve as the source)
3. Release note
4. Customer Success walkthrough script and Support FAQ
5. Pilot feedback form
6. In-app banner copy


**Message for everyone:** B1 is for coordinators, not drivers. The driver-side feature (B11) comes later.

## Make it executable
- **Ownership named owner per key activity, individual, not department:** **Ownership (fictional placeholders):**

- **Launch lead and go/no-go:** The Dude, Product Manager
- **In-app prompt and banner copy:** The Dude
- **Build and release of B1:** Bob the Builder, Engineering Lead
- **Customer Success walkthroughs and pilot feedback:** Mary Poppins, Customer Success Lead
- **Support FAQ and troubleshooting:** Winnie the Pooh, Support Lead
- **Demo video, quick guide, release note:** Alice, Product Marketing
- **Metrics and pilot review:** Sherlock Bones, Analytics Lead
- **Budget & resource gaps what costs extra, and any asset you can't currently build:** **What costs extra (assumptions, no real cost data in the repo):**
- **Engineering:** about 1 engineer-week for B1 (Effort 2, cost-lens placeholder). It's likely already in the roadmap capacity.
- **Demo video:** extra cost only if it's produced outside the team. A screen recording of the prototype costs nothing.
- **Analytics events:** a small engineering add-on to track prompt views and checklist completions.
- **Customer Success and Support time:** internal hours for walkthroughs and the FAQ, with no cash cost.
- **Paid media:** none.

**Assets you can't currently build:**
- **Real usage data and pilot results:** these don't exist yet, because no A/B test was run.
- **Customer quotes or case studies:** none until the pilot runs.
- **Production-quality video or design:** not available without a designer, so use the prototype screenshots instead.
- **Real names, cohort size and cost figures:** these need real inputs.

**Workaround:** use the prototype screens and screen recordings for the demo and guide, and add quotes after the pilot.
- **Timeline Phase 1 beta → Phase 2 launch moment → Phase 3 post-launch:** **Timeline (12 weeks, hypothesis):**


**Phase 1: Beta (weeks 1-4)**


- Weeks 1-2: finalize the assets, brief Customer Success, Support and Sales, select active pilot accounts, and set up tracking.
- Weeks 3-4: closed beta with the pilot cohort, with Customer Success walkthroughs and a feedback form.
- **Gate:** the checklist works, with no blocking issues and the guardrails (CSAT floors) holding.


**Phase 2: Launch moment (weeks 5-6)**


- Release to all coordinators.
- In-app prompt and banner go live, plus the release note and demo video.
- Customer Success and Support are ready with the FAQ.


**Phase 3: Post-launch (weeks 7-12)**


- Track time lost (31 → ≤20 min), compliance time (14.6 → ≤5 min), weekly use and CSAT.
- Share pilot results and peer stories.
- Decide at week 12: scale, iterate, or pivot (15% miss trigger).
- Start the B11 driver-app feasibility spike.


All dates and targets are hypotheses.

## Define how you'll know it worked
- **Success metrics 2 to 3 metrics that match your GTM goal:** **Three metrics for the engagement goal** (targets are hypotheses):


1. **Weekly adoption:** share of eligible coordinators who complete the checklist at least once a week. This measures whether the launch drives use. Set the target after the pilot, since there's no baseline.
2. **Compliance task time:** 14.6 → ≤5 min. This shows the feature delivers the benefit.
3. **Time lost per coordinator per day:** 31 → ≤20 min. This is your primary product metric, so it links the launch to the M3 hypothesis.


**Guardrail (not counted as a metric):** CSAT stays at or above 4.2 and 4.1.
- **Bad signal to watch for e.g. high reach, zero signups = message-market mismatch:** **Bad signals, one per metric:**


1. **Weekly adoption:** high prompt reach but low weekly use. That points to a message or value mismatch: coordinators see it but don't see why to switch. Next step: ask pilot coordinators, then rework the message or flow.
2. **Compliance task time:** use is high but time isn't falling. The checklist works as a process but isn't faster, so check for friction (pre-fill errors, weak-signal issues).
3. **Time lost per coordinator:** compliance time falls but total time lost doesn't. Compliance isn't the main driver, so the hypothesis is off. Next step: revisit the pivot trigger (under 15% improvement by week 12) and move to B11 or B3.


**Guardrail bad signal:** CSAT drops below 4.2 or 4.1. Pause the rollout and investigate.
- **Most likely post-launch decision double-down · iterate · pivot · deprioritize, and what would trigger it:** **Most likely post-launch decision: Iterate.**


**Why:** no A/B test was run, so the first real evidence comes from the pilot. The benefit is evidenced (14.6 vs 3.0 min) but adoption and the weak-signal behaviour are unproven. Some tuning is the likeliest outcome.


**What would trigger it:**


- Compliance time falls, but weekly adoption is low or CSAT is flat.
- Pilot feedback points to fixable friction (pre-fill errors, prompt wording, offline behaviour).


**What would trigger the others (hypothesis thresholds):**


- **Double down:** adoption is strong, compliance time reaches ≤5 min and CSAT holds. Roll out to everyone, then start B11.
- **Pivot:** under 15% improvement in time lost by week 12 (the pivot trigger). Compliance isn't the main driver, so move to B11 or B3.
- **Deprioritize:** low adoption persists after iteration and CSAT is unchanged. Free the capacity for B11.
