# GTM Launch Plan & Success Dashboard (Module 6)

All targets, dates, thresholds and costs on this page are hypotheses or assumptions. Owners are role titles and dates are placeholders until the project kickoff is agreed (week 1 = project kickoff; the pilot runs in weeks 3 to 6). No A/B test was run.

## Get your prior work ready
- **The feature you are launching, from your Module 4 PRD (one feature, not a list):** B1 One-Click Compliance Checklist. It pre-fills the daily route compliance checks so a coordinator reviews and confirms in one step instead of filling a form by hand.
- **What your Module 5 experiment told you (shipped or iterating), the evidence behind the launch:** Module 5 is a plan with no results yet. The evidence for the launch is the gap: compliance takes 14.6 min against a 3.0 min benchmark, and coordinators lose 31 min a day to workarounds. That the checklist closes the gap is a hypothesis, to be tested in the 4-week pilot.
- **Your persona (from Module 2), which anchors your audience:** Dispatchers and fleet coordinators who lose about 31 min a day to manual workarounds, starting with compliance paperwork.

## Set your goal, then your audience
- **Primary GTM goal: awareness, engagement or conversion:** Engagement.
- **Why this goal, for this feature, right now?:** The audience already owns the product, so awareness adds nothing. B1 is free inside an existing workflow, so there is nothing to convert. The time-saved metric (31 to 20 min or less) only moves if coordinators use the checklist repeatedly. The 23% adoption of the AI ETA feature shows that shipping does not mean use.
- **Target audience: the specific segment your goal implies:** Dispatchers and fleet coordinators at existing Velocity delivery-fleet customers who complete route compliance paperwork by hand every day, starting with 3 pilot accounts.

Pilot accounts need daily dispatch activity in Velocity, a minimum number of compliance checks per week (threshold to set from product data) and a named Customer Success contact. One of the 3 accounts is the major account that is testing a competitor. Cohort size is a placeholder: 6 to 8 coordinators.

| Segment | Role in the launch | What they get |
|---|---|---|
| Pilot coordinators (3 accounts) | Use B1 from week 3, give feedback | In-app prompt, Customer Success walkthrough |
| Comparison coordinators (accounts not yet released) | Baseline and comparison only, no B1 until the staged release | Nothing until weeks 7 to 8 |
| Managers and account owners at pilot accounts | Read reports, raise complaints | Short note on what changed and what did not (Reporting is untouched) |
| Specialists | Keep every advanced tool | Release note stating nothing was removed |
| Drivers | Out of scope for B1 | Nothing; the driver channel is explored in a 2-week spike |

## Size your launch
- **Launch tier: S (minimal), M (targeted), L (multi-channel) or XL (full GTM):** M, Targeted.
- **Justification: reach, revenue impact and what silence would risk:** Reach is every coordinator who does compliance paperwork, a daily task for a defined group of existing users; the number of users is an assumption because the count is not in the repo. Revenue impact is indirect (retention and satisfaction, NPS +18 to -12), so L and XL are too much. Silence would stall adoption, so S is too light.
- **Is this a launch or a release?:** A launch, kept small. It changes a daily habit, so it needs in-app prompts and Customer Success onboarding. It stays at tier M because it is an Effort 2 improvement with no new revenue and no external marketing.

## Choose your top three channels and plan assets
- **Channel 1: owned, earned or paid, and why it reaches your audience:** Owned: in-app prompt and banner on the dispatch screen. Coordinators work in Velocity all day and the compliance task happens on that screen. It costs no media spend and is measurable (views, clicks, completions). Low-activity accounts get direct outreach from their Customer Success contact.
- **Channel 2: owned, earned or paid, and why:** Owned: Customer Success-led onboarding. A short walkthrough for each pilot account builds habit better than a banner and surfaces early problems such as weak-signal behaviour. It uses existing Customer Success time; hours per account are an assumption.
- **Channel 3: owned, earned or paid, and why:** Earned: pilot coordinators sharing their time saved with peers, from week 9. Peers are trusted more than vendor messaging. This only happens if the pilot shows a real result; otherwise the release note is the fallback.
- **Enablement and assets: what Sales, CS and Support need, plus the assets to build:**
  - Sales: a one-line message ("Compliance in one screen: pre-filled, one confirm tap"), who it is for, and the note that no time saving may be promised until the pilot reports.
  - Customer Success: pilot account list, walkthrough script, the measures to track (time on task, weekly use) and a feedback route.
  - Support: an FAQ and known limits. Weak-signal and offline behaviour are simulated in the prototype, and Confirm is blocked until every required check is ticked.
  - Assets: one-page quick guide, 2-minute demo video from the prototype screens, release note, walkthrough script and FAQ, pilot feedback form, in-app banner copy.

## Make it executable
- **Ownership: a named owner per key activity:** Roles only; owners and dates are placeholders.
  - Launch lead, go/no-go and in-app copy: Product manager (backup: Customer Success lead).
  - Build and release of B1: Engineering lead.
  - Customer Success walkthroughs and pilot feedback: Customer Success lead.
  - Support FAQ and troubleshooting: Support lead.
  - Demo video, quick guide, release note: Product marketing.
  - Metrics and pilot review: Analytics lead.
- **Budget and resource gaps:** About 1 engineer-week for B1 (Effort 2, a cost-lens placeholder). A small engineering add-on for analytics events (prompt views, checklist completions). Internal Customer Success and Support hours with no cash cost; hours per account are an assumption. No paid media. Not available yet: pilot results, customer quotes, production-quality video (use prototype screens), cohort size and real cost figures.
- **Timeline: Phase 1 beta, Phase 2 launch moment, Phase 3 post-launch:**
  - Phase 1, build and pilot (weeks 1 to 6). Weeks 1 to 2: build B1, capture the baseline (including compliance tasks per coordinator per day), brief Customer Success, Support and Sales, select 3 pilot accounts. Weeks 3 to 6: B1-only pilot with a comparison group; weeks 3 to 4 also hold a 2-week driver-channel feasibility spike (learning, not shipping). End of week 6: go/no-go (exploratory). Gate: the checklist works, no blocking issues, CSAT floors holding.
  - Phase 2, launch moment (weeks 7 to 8). Staged release to all coordinators; prompt, banner, release note and demo video go live.
  - Phase 3, post-launch (weeks 9 to 12). Track time lost, compliance time, weekly use and CSAT; share peer stories if a real result exists; week-12 descriptive review.
  - Rollout rule: widen only if Reporting CSAT stays at or above 4.2, Core Dispatch CSAT at or above 4.0 (investigate at 4.05) and adoption is on target for two consecutive weeks.
  - B6 and B11 builds are in Next. B11 waits for the spike result.

## Define how you'll know it worked
- **Success metrics: 2 to 3 that match your GTM goal:** Measured with product analytics events plus a time-on-task diary with pilot coordinators. The comparison group is coordinators at accounts not yet released, in the same weeks, with the baseline in weeks 1 to 2.

| KPI | Baseline | Target (hypothesis) | Window |
|---|---|---|---|
| Weekly adoption: share of pilot coordinators completing 3 or more checklists a week | No baseline yet | 60% or more by week 6 (provisional; revise after week 2) | Weekly, weeks 3 to 12 |
| Compliance task time | 14.6 min (benchmark 3.0) | 5 min or less | Baseline in weeks 1 to 2; weeks 3 to 12 |
| Time lost to workarounds per coordinator per day (primary) | 31 min | 20 min or less | Week 6 and week 12 |
| Guardrail: CSAT Reporting / Core Dispatch | 4.5 / 4.1 | At least 4.2 / at least 4.0 (investigate at 4.05) | Weekly in the pilot |
| Lagging: NPS pulse at pilot accounts | +18 to -12 account-wide | Direction only, no target | Week 12 and later |
| Lagging: at-risk account status | Testing a competitor | Still a customer, usage not falling | Week 12 and later |
| Lagging: complexity complaints at pilot accounts | 4 of 5 accounts cite complexity | Fewer than at the start | Week 12 and later |

- **Bad signal to watch for:**
  - Adoption below 30% by week 4: Customer Success review, then rework the message or flow.
  - Use is high but compliance time is not falling: check pre-fill errors and weak-signal friction at week 6.
  - Compliance time falls but total time lost does not: compliance is not the main driver, so re-plan Next (B11 after the spike, or B3).
  - CSAT below its floor: pause the rollout and investigate.
- **Most likely post-launch decision (double down, iterate, pivot or deprioritize) and what would trigger it:** Iterate. The gap is evidenced (14.6 vs 3.0 min), but the effect of B1, adoption and weak-signal behaviour are unproven.
  - Iterate: compliance time falls but adoption is low or CSAT is flat, or feedback points to fixable friction.
  - Double down: adoption is strong, compliance time reaches 5 min or less and CSAT holds. Release to everyone, then plan B11 from the spike result.
  - Pivot: under 15% improvement in time lost at the week-12 review (4.65 min a day).
  - Deprioritize: low adoption persists after iteration and CSAT is unchanged.

## Close the loop
Results go back into the next cycle. After week 6 and week 12 the Analytics lead posts the readout. The Product manager updates the roadmap lanes and the hypothesis page with what held and what did not. Customer Success feeds pilot feedback into the backlog. If the spike shows the driver channel is feasible, B11 moves into Now with its own test; if not, it stays in Next.
