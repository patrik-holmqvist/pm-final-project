# Final readiness assessment

> Audit of this repo against the Product School `product-management-template`.
> **Verified** = read in the template or this repo. **Inference** = my guess, because the template states no grading rubric.

## 1. What the template actually says (verified)

- 11 deliverables (README table): M1 map + hook, M2 AI synthesis + competitive/journey, M3 hypothesis, M4 roadmap + PRD, M5 experimentation plan, M6 GTM + dashboard, M6 individual insights, and the ★ Final Project Presentation.
- Submission: open the **Final Project Deliverables Builder** in Module 6 (it pulls files from the repo), add individual insights, download the presentation as HTML, and submit it plus the repo link within **7 days** of cohort end.
- The template has **no rubric, no pass mark and no scoring criteria**. The scores below use the inferred rubric in section 3.

## 2. Deliverable status (verified from the repo)

| Deliverable | File | State | Score /100 |
|---|---|---|---|
| Strategic map | `01-product-thinking/strategic-map.md` (+ `strategic-map-routelogic.md`) | Complete; the first file holds the earlier water-app answers, the RouteLogic version is separate | 85 |
| Problem hook + value prop | `01-product-thinking/problem-hook.md` | Complete | 90 |
| AI synthesis | `02-discovery/ai-synthesis.md` | Complete; UXR/BUG IDs not verifiable in repo | 85 |
| Competitive + journey | `02-discovery/competitive-and-journey.md` (+ `future-state-journey.md`) | Complete | 85 |
| Hypothesis & metrics | `03-analytics/hypothesis-and-metrics.md` | Complete, strong evidence table; 5 pre-work answers say "Not applicable to RouteLogic" (inherited from the template's other scenario) | 90 |
| Roadmap + prioritisation | `04-roadmap/roadmap-prd-prototype.md` + interactive HTML with 5 lenses | Complete | 92 |
| PRD + prototype | `prd-and-prototype.md` + working prototype (69 tests) | Complete, well beyond the template | 95 |
| Experimentation plan | `05-experimentation/experimentation-plan.md` | **Was blank; now drafted from the M3 decisions** (this PR). Needs your review | 70 |
| GTM + dashboard | `06-launch/gtm-and-dashboard.md` | Complete (user export, committed verbatim; not yet reviewed against M3 numbers) | 80 |
| Individual insights | `06-launch/individual-insights.md` | **Blank template** (personal; must be yours) | 0 |
| Final presentation | not in repo (generated in the builder) | **Not started** | 0 |

**Weighted headline (inference, equal weight per deliverable, 11 items): about 70/100 (after GTM was added).** Work you control and have finished is strong (about 90 average over 8 items). The 3 zeros and the unreviewed experimentation plan hold the total down.

**Distance from pass (inference):** no pass mark is stated. If a pass needs all deliverables present and a submitted presentation, you are about **3 deliverables plus the deck** away, roughly **4-6 hours of work**. Once these are done I would expect about 85-90/100.

## 3. Inferred rubric (not from the template)

| Criterion | What a grader likely checks | Where you stand |
|---|---|---|
| Completeness | Every deliverable filled, no placeholders | 2 blanks (insights, deck) |
| Coherence | One persona, one metric, one hypothesis across modules | Strong: 31 → ≤20 min, B1/B6/B11 consistent |
| Evidence | Claims cite data; assumptions labelled | Strong; evidence table and hypothesis labels throughout |
| Prioritisation | Value/Effort logic, cuts explained | Strong (11 features, cut list, lenses) |
| Measurability | Primary metric, guardrail, decision rule | Strong; now also in the experiment plan |
| Execution | PRD, prototype, risks | Strong (prototype with unhappy paths) |
| Presentation | Clear story, key numbers | Not started |

## 4. Consistency checks (verified)

- No broken relative links in any `.md` or `index.html`.
- Primary metric 31 → ≤20 min, guardrails 4.2 / 4.1, and Now = B1/B6/B11 match across README, hypothesis, roadmap, PRD and prototype.
- AI ETA adoption is 23% everywhere it is used (`roadmap-prd-prototype.md`, `hypothesis-and-metrics.md`). The older "23% vs 11%" discrepancy no longer appears in the repo.
- B9 = Cut in both the roadmap markdown and the HTML.
- The B1-vs-B11 framing is consistent: B1 is the scoped Now build, the B11 driver companion is illustrative.
- Open data oddity, already noted in `hypothesis-and-metrics.md`: "69% abandon after route assignment" conflicts with the funnel (29% lost at assignment).
- Unverifiable citations: UXR-02, UXR-09, BUG-2044, BUG-2072 (copied from the synthesis, labelled as such).
- Extra files beyond the template (`strategic-map-routelogic.md`, `future-state-journey.md`, `index.html`, the interactive roadmap): fine, but the builder probably reads only the template filenames.

## 5. Top 10 gaps, ranked

| # | Gap | Effort | Impact |
|---|---|---|---|
| 1 | Write **Individual Insights** (friction, learnings, aha) in your own words | 30 min | High (graded deliverable, must be personal) |
| 2 | ~~Write GTM~~ Done; review KPI baselines/targets against M3 | 20 min | High |
| 3 | Run the **Final Project Deliverables Builder**, download the HTML deck, submit with the repo link inside 7 days | 1 h | Critical |
| 4 | Review and approve the drafted **Experimentation plan** (design, decision rule) | 30 min | Medium-high |
| 5 | Check whether the builder expects the template filenames and content in `strategic-map.md` (currently the water-app answers; the RouteLogic map is in a separate file) | 20 min | Medium |
| 6 | Replace the 5 "Not applicable to RouteLogic" answers in the hypothesis pre-work, or add one line saying why | 30 min | Medium |
| 7 | Decide how to present unverifiable IDs (UXR/BUG) in the deck, e.g. "cited from the AI synthesis" | 10 min | Low-medium |
| 8 | Resolve the 69% vs 29% funnel wording in the deck so no slide repeats it | 10 min | Low |
| 9 | Record a 60-second demo (prototype, signal panel, roadmap lenses) as a backup for the live link | 30 min | Low-medium |
| 10 | Agree the targets and cost assumptions with the team; label them hypotheses on every slide | 20 min | Medium |

## 6. Proposed final-presentation outline

Live demo: https://patrik-holmqvist.github.io/pm-final-project/

| Slide | Content | Asset |
|---|---|---|
| 1 | Title, one-sentence project | README |
| 2 | Problem hook and value proposition | `problem-hook.md` |
| 3 | Strategic map | `strategic-map-routelogic.md` (+ `.png` in session files) |
| 4 | Discovery: AI synthesis and workaround | `ai-synthesis.md` |
| 5 | Persona journey, current vs future | `competitive-and-journey.md`, `future-state-journey.md` |
| 6 | Data and hypothesis: 31 → ≤20 min, guardrails 4.2 / 4.1 | `hypothesis-and-metrics.md` |
| 7 | Roadmap Now/Next/Later, cut list | interactive roadmap (+ lens screenshots) |
| 8 | PRD for B1 and MoSCoW | `prd-and-prototype.md` |
| 9 | Prototype demo, weak-signal test panel, B11 companion | Pages link, `screenshots/` |
| 10 | Experimentation plan and decision rule | `experimentation-plan.md` |
| 11 | GTM and success dashboard | `gtm-and-dashboard.md` |
| 12 | Individual insights | to write |

Key numbers for slides (all as in the repo; targets are hypotheses): 31 min/day lost (from about 9), NPS +18 → −12, compliance 14.6 vs 3.0 min, handoff 11.3 vs 4.5 min, daily report 9.7 vs 3.0 min, reassignment lag 8-15 min.

## 7. What changed in this PR

- Filled `05-experimentation/experimentation-plan.md` from decisions already in `03-analytics/hypothesis-and-metrics.md` (no new data; marked as hypotheses, findings "not run yet").
- Added this file and linked it from the README.
- No other content was changed.
