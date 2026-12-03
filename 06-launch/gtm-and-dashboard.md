# GTM Strategy & Success Dashboard (Module 6)

> Merged from two Final Project Deliverables Builder exports, with review fixes. All targets, dates, thresholds and costs are **hypotheses/assumptions**. Owner names are **fictional placeholders**.

| Field | Value |
|---|---|
| Feature | B1 One-Click Compliance Checklist |
| Goal | Engagement |
| Launch tier | M, Targeted |

## Evidence base (disclosure)

No A/B test was run. The evidence is the Module 3 baseline (31 min/day lost; compliance 14.6 vs 3.0 min), a prototype (mock data, behaviour tests only) and AI-synthesised discovery. The pilot is the first real validation, and results will be judged against the guardrails.

## Assumptions box

| Item | Status |
|---|---|
| Go/no-go date | End of week 6 (first review) and end of week 12 (final). Calendar dates are **placeholders until the pilot start date is agreed** (week 1 = pilot start). |
| Pilot cohort | Size and accounts are placeholders; criteria are listed under Goal & Audience. |
| Costs | About 1 engineer-week (Effort 2) and internal Customer Success and Support hours are assumptions; no real cost data in the repo. |
| Owners | The Dude, Bob the Builder, Mary Poppins, Winnie the Pooh, Alice and Sherlock Bones are **fictional placeholders**. |
| Targets and thresholds | All hypotheses; no pilot or A/B data exists. |

## Goal & Audience

- **Goal:** Engagement.
  1. **The audience already owns the product.** These are existing Velocity customers, so awareness adds nothing.
  2. **There's nothing to convert.** B1 is a free improvement inside an existing workflow, with no purchase or sign-up.
  3. **It matches the metric.** Time lost per coordinator (31 → ≤20 min) only falls if coordinators actually use the checklist.
  4. **It fits the evidence.** The 23% AI ETA adoption shows that shipping a feature doesn't mean it gets used. Adoption is the real risk.

**One-line answer:** "Engagement: get existing dispatchers and coordinators to use the One-Click Compliance Checklist regularly, because the time-saved metric only moves with repeat use."

- **Persona (M2):** Dispatchers and fleet coordinators who lose about 31 min a day to manual workarounds, starting with compliance paperwork.
- **Target audience:** Dispatchers and fleet coordinators at existing Velocity delivery-fleet customers who complete route compliance paperwork manually each day, starting with a pilot cohort.

**Why this is precise**

- **Role:** coordinators and dispatchers, not drivers. B1 is coordinator-side; drivers come with B11 later.
- **Existing users:** accounts already on Velocity, so there is no acquisition.
- **Behaviour:** people who do compliance checks by hand today, where the evidence is strongest (14.6 vs 3.0 min).
- **Starting point:** a pilot cohort first, then wider rollout once the guardrails hold.

**Pilot cohort criteria (hypothesis)**

- Daily dispatch activity in Velocity.
- A minimum number of compliance checks per week (threshold to set from product data; none in the repo).
- A named Customer Success contact.
- Cohort size: **placeholder, to fill from real data**. The repo has none, so none is invented.

## Launch Tier

- **M, Targeted.** **Reach:** all coordinators at pilot accounts, then all customers. B1 affects every coordinator who does compliance paperwork, a core daily task for a defined segment of existing Velocity users. The number of users affected is an assumption; the exact count isn't in the repo.
- **Revenue impact:** indirect. It supports retention and satisfaction (NPS +18 → −12, 31 min per day lost) rather than creating new revenue or an upsell, so it doesn't justify L or XL.
- **Risk of silence:** moderate. A quiet release would likely go unnoticed and adoption would stall, as the 23% AI ETA adoption shows. S is too light.
- **Launch, not just a release:** it changes a daily habit, so it needs in-app prompts and Customer Success onboarding. It stays small because it is Effort 2, an internal improvement with no new revenue and no external marketing.

**Conclusion:** M. Enough to drive adoption inside the product and in Customer Success conversations, without over-investing.

## Channels

1. **Owned: in-app prompt and banner on the dispatch screen.** Coordinators spend their day in Velocity, and the compliance task happens on that screen. The prompt reaches them at the point of need, at no media cost, and is measurable (views, clicks, completions). Pilot accounts are chosen for daily activity, so the prompt reaches the whole cohort. Any low-activity account gets direct outreach from its Customer Success contact.
2. **Owned: Customer Success-led onboarding.** A short call or walkthrough for each pilot account. The cohort is small and each account has a named Customer Success contact. A walkthrough builds trust and habit better than a banner alone, and surfaces early feedback such as weak-signal issues. It uses existing Customer Success time (hours per account are an assumption, to be estimated with the Customer Success Lead).
3. **Earned: pilot customer champions (week 7+ amplification step).** Once the pilot shows a real result, a pilot coordinator shares their time saved with peers via a short quote or a Customer Success-hosted peer session. Coordinators trust peers more than vendor messaging. **Caveat:** hypothesis. Without a real pilot result there is nothing to share, so fall back to the release note.

## Enablement & Assets

**What each team needs**

- **Sales:** a one-line message ("Compliance in one screen: pre-filled, one confirm tap"), who it's for, and a note that no new revenue or pricing is attached. Sales shouldn't promise time savings, because the targets are hypotheses.
- **Customer Success:** a pilot account list, a walkthrough script, the success measures to track (time on task, weekly use) and a way to collect feedback.
- **Support:** an FAQ and troubleshooting notes, including the known limits: weak-signal and offline behaviour are hypotheses, and Confirm is blocked until every required check is ticked.

**Assets to build**

1. One-page quick guide
2. 2-minute demo video (the prototype screens can serve as the source)
3. Release note
4. Customer Success walkthrough script and Support FAQ
5. Pilot feedback form
6. In-app banner copy

**Message for everyone:** B1 is for coordinators, not drivers. The driver-side feature (B11) comes later.

## Ownership, Budget & Timeline

**Ownership (fictional placeholders)**

- **Launch lead and go/no-go:** The Dude, Product Manager. **Backup owner:** Mary Poppins, Customer Success Lead.
- **In-app prompt and banner copy:** The Dude
- **Build and release of B1:** Bob the Builder, Engineering Lead
- **Customer Success walkthroughs and pilot feedback:** Mary Poppins, Customer Success Lead
- **Support FAQ and troubleshooting:** Winnie the Pooh, Support Lead
- **Demo video, quick guide, release note:** Alice, Product Marketing
- **Metrics and pilot review:** Sherlock Bones, Analytics Lead

**What costs extra (assumptions, no real cost data in the repo)**

- **Engineering:** about 1 engineer-week for B1 (Effort 2, cost-lens placeholder), likely already in roadmap capacity.
- **Demo video:** extra cost only if produced outside the team; a screen recording of the prototype costs nothing.
- **Analytics events:** a small engineering add-on to track prompt views and checklist completions.
- **Customer Success and Support time:** internal hours for walkthroughs and the FAQ, no cash cost; hours per account are an assumption.
- **Paid media:** none.

**Assets we can't currently build**

- Real usage data and pilot results (none exist yet; no A/B test was run).
- Customer quotes or case studies (none until the pilot runs).
- Production-quality video or design (no designer; use prototype screenshots).
- Real names, cohort size and cost figures (need real inputs).

**Workaround:** use the prototype screens and screen recordings for the demo and guide, and add quotes after the pilot.

**Timeline (12 weeks, hypothesis)**

- **Phase 1: Beta (weeks 1-4).**
  - Weeks 1-2: finalise assets, brief Customer Success, Support and Sales, select pilot accounts, set up tracking.
  - Weeks 3-4: closed beta with the pilot cohort, Customer Success walkthroughs and a feedback form.
  - **Gate:** the checklist works, no blocking issues, guardrails (CSAT floors) holding.
- **Phase 2: Launch moment (weeks 5-6).** Release to all coordinators; in-app prompt, banner, release note and demo video go live; Customer Success and Support are ready with the FAQ.
- **Phase 3: Post-launch (weeks 7-12).** Track time lost, compliance time, weekly use and CSAT; share pilot results and peer stories (champions step); start the B11 driver-app feasibility spike.

**Go/no-go reviews (dates: see Assumptions box):** end of week 6 and end of week 12, owned by The Dude (backup: Mary Poppins). **Rollout rule (hypothesis):** widen the rollout only if CSAT is ≥4.2 (Reporting) and ≥4.1 (Core Dispatch) and adoption is at or above target for two consecutive weeks.

All dates and targets are hypotheses.

## Success Dashboard

**Where measured:** product analytics events (prompt views, checklist starts and completions) plus a time-on-task study or diary with pilot coordinators, reviewed by Sherlock Bones. **Comparison group:** coordinators at non-pilot accounts (or not yet released), with the baseline captured before the pilot.

| KPI | Baseline | Target (hypothesis) | Measurement window |
|---|---|---|---|
| Weekly adoption: share of pilot coordinators completing ≥3 checklists per week | No baseline yet | ≥60% by week 6 (provisional; revise after week 2) | Weekly, weeks 1-12 |
| Compliance task time | 14.6 min (benchmark 3.0) | ≤5 min | Baseline before pilot; weeks 3-12 |
| Time lost to manual workarounds per coordinator per day (primary) | 31 min | ≤20 min | Baseline before pilot; week 6 and week 12 reviews |
| Guardrail: CSAT Reporting / Core Dispatch | 4.5 / 4.1 | ≥4.2 / ≥4.1 | Weekly during the pilot |

**Bad signals, with dated thresholds (hypotheses)**

1. **Weekly adoption:** high prompt reach but low weekly use points to a message or value mismatch. **Threshold:** adoption <30% by week 4 → Customer Success review (ask pilot coordinators, then rework the message or flow).
2. **Compliance task time:** use is high but time isn't falling, so the checklist isn't faster. Check friction (pre-fill errors, weak-signal issues) at the week 6 review.
3. **Time lost per coordinator:** compliance time falls but total time lost doesn't, so compliance isn't the main driver. Revisit the pivot trigger (under 15% improvement by week 12) and move to B11 or B3.
4. **Guardrail:** CSAT below 4.2 or 4.1 → pause the rollout and investigate.

**Most likely post-launch decision: Iterate.** No A/B test was run, so the first real evidence comes from the pilot. The benefit is evidenced (14.6 vs 3.0 min), but adoption and weak-signal behaviour are unproven.

- **Triggers for Iterate:** compliance time falls but adoption is low or CSAT is flat; pilot feedback points to fixable friction (pre-fill errors, prompt wording, offline behaviour).
- **Double down:** adoption is strong, compliance time reaches ≤5 min and CSAT holds. Roll out to everyone, then start B11.
- **Pivot:** under 15% improvement in time lost by week 12. Move to B11 or B3.
- **Deprioritise:** low adoption persists after iteration and CSAT is unchanged. Free the capacity for B11.
