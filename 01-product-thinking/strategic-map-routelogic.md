# Strategic Map: RouteLogic Velocity

Discovery groundwork for the hook (M1): where Velocity could win, before the data narrowed the bet to total time lost to workarounds.

Visual board with post-it cards and KPI chips: [strategic-map-routelogic.html](strategic-map-routelogic.html) (open in a browser).

Source: [problem-hook.md](problem-hook.md). Nothing here is measured data. Anything not stated in the hook is a **hypothesis** to validate in discovery.

```mermaid
mindmap
  root((Velocity))
    1 Jobs
      Act on at-risk delivery
        Baseline: time to act, measured in the baseline week
        Target H: faster vs baseline
      Re-plan mid-day
        Baseline: screens per re-plan
      Hand over status
        Baseline: re-keyed share
      Specialists keep depth
        Guardrail: task success
      Owner: Product / Timing: wk 1-2
    2 Friction
      Context switching
        Metric: workarounds per shift
        Method: diary study
      Manual re-keying errors
        Metric: errors per 100 actions
        Method: dispatch audit
      Complexity on top tasks
        Metric: steps per task
        Method: click paths
      Risk: High likelihood / High severity
      Owner: Research / Timing: wk 1-4
    3 Features
      Dispatcher home
        Effort M / Impact High
      Spreadsheet-free data
        Effort M / Impact High
      Progressive disclosure
        Effort M / Impact Med-High
      Inline validation
        Effort L / Impact Med
      TENSION 1 simple vs power
      Owner: Design + Eng / Timing: wk 5-6
    4 Commercial
      Retain at-risk customer
        Metric: renewal outcome
        Baseline: seats and usage
      Base vs add-on pricing
        Method: WTP interviews
      Specialist upsell
        Guardrail: specialist churn
      Risk: Med likelihood / High severity
      TENSION 2 one account vs market
      Owner: Sales + Customer Success / Timing: wk 7
    5 Retention
      Competitor trial
        Likelihood High / Severity High
      Falling frontline use
        Indicator: WAU by role
      Specialist backlash
        Likelihood Med / Severity Med
      New complexity
        Indicator: time and errors
      Guardrail: no specialist regression
      TENSION 3 speed vs quality
      Owner: Product / Timing: wk 8
```

Overview above; each section below has a detail diagram. Targets in the diagrams are hypotheses; baselines are still to be captured.

## How to read the numbers

- **Fact** = stated in the problem hook (falling frontline usage, a major customer testing a competitor, context switching causing manual errors).
- **Hypothesis (H)** = proposed by this map; unverified.
- **Evidence** = from the Module 3 snapshots (see `03-analytics/hypothesis-and-metrics.md`): daily time lost 31 min, manager Reporting CSAT 4.5, coordinator Core Dispatch CSAT 4.1. Primary metric: daily time lost, target 20 min or less (hypothesis). Guardrails: Reporting CSAT at 4.2 or above, Core Dispatch CSAT at 4.0 or above (baseline 4.1, investigate at 4.05).
- **Baseline** = a number we must capture before any target is meaningful. Apart from the evidence above, no baselines exist in the repo, so every target below is a placeholder of the form "improve vs. baseline", to be set once baselines are measured.
- **Guardrail** = a metric that must not get worse while we chase the success metric.

## 1. Core jobs-to-be-done

```mermaid
mindmap
  root((1 Jobs))
    Dispatcher
      At-risk delivery
        Metric: alert-to-action time
        Baseline: measured by timing in the baseline week
        Target H: faster vs baseline
        Method: event timestamps
      Mid-day re-plan
        Metric: screens per re-plan
        Target H: fewer tools
        Method: shadowing
      Status hand-over
        Metric: re-keyed reports
        Method: diary study
    Specialist
      Advanced config
        Guardrail: task success
        Target H: no regression
        Method: task testing
    Prioritise
      Frequency x pain x threat link
      Source: interviews
    Owner and timing
      Product
      Weeks 1-2
    Linked
      TENSION 1
```

**Primary: dispatchers / fleet coordinators**
- When a delivery is at risk, I want to act in seconds so the fleet keeps moving.
- When plans change mid-day, I want to re-assign or re-route without leaving my main screen.
- When I hand over or report status, I want accurate information without re-keying it.

**Secondary: specialists**
- When I need advanced configuration or analysis, I want the full toolset to remain available and not be hidden or removed.

**Job details (hypotheses to validate)**

| Job | Trigger | Desired outcome | Success metric | Baseline to capture | How to measure |
|---|---|---|---|---|---|
| React to an at-risk delivery | Delay, exception, driver issue | Decision made and applied quickly | Median time from alert to action | Current time per task | Task timing in usability sessions + product event timestamps |
| Re-plan mid-day | Change of order, route or capacity | Plan updated without leaving the main screen | Number of screens/tools used per re-plan | Current count | Shadowing + session recordings |
| Report/hand over status | Shift change, customer query | Accurate status without re-keying | Share of reports needing manual re-entry | Current share | Diary study + survey |
| Specialist configuration (secondary) | Setup, analysis, edge cases | Full tools still reachable | Task completion rate for specialist tasks | Current rate | Task-based testing; guardrail |

Prioritisation hypothesis: rank jobs by frequency x pain x link to the stated threat (falling usage, at-risk customer). Frequency and pain scores come from interviews, not from this document.

## 2. Friction points in current behavior

```mermaid
mindmap
  root((2 Friction))
    Context switching
      Fact: users leave product
      Metric: workarounds per shift
      Baseline: measured in the baseline week
      Method: diary study
      Risk: High / High
    Manual errors
      Fact: re-keying mistakes
      Metric: errors per 100 actions
      Baseline: measured in the baseline week
      Method: dispatch audit
      Risk: High / High
    Complexity
      Fact: falling frontline use
      Metric: steps per top task
      Baseline: measured in the baseline week
      Method: click paths
      Risk: Med / High
    Segments
      Account
      Role
      Task
    Owner and timing
      Research
      Weeks 1-4
    Linked
      TENSION 3
```

- **Context switching (from the hook):** users leave the product for Google, spreadsheets or a competitor to finish everyday tasks.
- **Manual errors (from the hook):** copying between tools introduces mistakes and wastes time.
- **Complexity (from the hook):** everyday coordination is slowed by complexity; frontline usage is falling.
- Hypothesis: the same few high-frequency tasks drive most of the workarounds.
- Hypothesis: errors cluster at hand-offs between tools, not within RouteLogic.

**Friction inventory and measurement (H = hypothesis)**

| Friction | Evidence status | Metric | Baseline to capture | Measurement method |
|---|---|---|---|---|
| Leaving the product for spreadsheets/Google | Fact (hook), size unknown | Workarounds per dispatcher per shift | Count per shift | Shadowing, diary study, exit-to-external prompts |
| Manual re-keying errors | Fact (hook), size unknown | Errors per 100 dispatch actions; rework time | Error rate | Audit of a sample of dispatches vs. source data; customer-reported incidents |
| Time lost to context switching | Fact (hook), size unknown | Minutes per shift spent switching | Minutes per shift | Time-and-motion study with 6-8 users |
| Complexity on everyday tasks | Fact (hook) | Clicks/steps and time for top 5 tasks | Steps and seconds per task | Task analysis, click-path analytics |
| Frontline usage decline | Fact (hook), rate unknown | Weekly active dispatchers; feature adoption by role | Trailing 12-week trend | Product analytics by role and account |

Segmentation to apply to every number: by account (at-risk customer vs. others), by role (dispatcher vs. specialist), by task.

## 3. Feature ideas: effort vs. impact (all hypotheses)

```mermaid
mindmap
  root((3 Features))
    Dispatcher home
      Effort M / Impact High
      Score H: 3 / 5 effort, 5 / 5 impact
      Metric: top-5 task time
      Method: pilot vs control
      Guardrail: specialist success
    Spreadsheet-free data
      Effort M / Impact High
      Metric: workarounds per shift
      Method: diary study
      Guardrail: data accuracy
    Progressive disclosure
      Effort M / Impact Med-High
      Target H: no regression
      Guardrail: specialist CSAT
    Inline validation
      Effort L / Impact Med
      Quick win
      Metric: errors caught
      Guardrail: false alerts
    Role layouts
      Effort H / Impact Med-High
      Metric: adoption by role
    Owner and timing
      Design + Eng
      Weeks 5-6
    TENSION 1
      Simplicity vs specialist power
```

| Idea | Effort | Impact | Rank |
|---|---|---|---|
| Streamlined dispatcher home with the top everyday tasks | Medium | High | 1 |
| Import/paste and in-product data so users stop using spreadsheets | Medium | High | 2 |
| Progressive disclosure: specialist tools one step away, not removed | Medium | Medium-High | 3 |
| Inline validation to catch manual errors | Low | Medium | 4 (quick win) |
| Role-based layouts (dispatcher vs. specialist) | High | Medium-High | 5 |
| Full UI redesign | High | Unknown | Defer |

```
            High impact
   Quick wins   |  Big bets
   (validation) |  (dispatcher home, data import)
 Low effort ----+---- High effort
   Fill-ins     |  Avoid for now
                |  (full redesign)
            Low impact
```

**Per-idea measurement (targets are hypotheses; set after baselines exist)**

| Idea | What it targets | Success metric | Proposed target (H) | Guardrail | Method |
|---|---|---|---|---|---|
| Dispatcher home | Complexity, time to act | Time on top 5 tasks | Meaningful reduction vs. baseline, e.g. aim for a clear double-digit % cut | Specialist task completion does not drop | A/B or pilot cohort vs. control; timed tasks |
| Spreadsheet-free data flow | Context switching, errors | Workarounds per shift; error rate | Reduction vs. baseline | Data accuracy, import failure rate | Diary study before/after; error audit |
| Progressive disclosure | Specialist power vs. simplicity | Specialist task success; time to reach advanced tool | No regression vs. baseline (guardrail-first) | Specialist satisfaction | Task testing; specialist interviews |
| Inline validation | Manual errors | Errors caught before submit | Fewer downstream corrections | False-positive alerts, added friction | Event logs; error audit |
| Role-based layouts | Both personas | Adoption by role | Higher role-level adoption vs. baseline | Support tickets about "missing" tools | Analytics by role |

Effort sizing (S/M/L) is a hypothesis from product judgement; engineering must re-estimate. Impact rating should be re-scored once friction baselines are captured.

**Tension 1: Simplicity vs. specialist power.** Simplifying for the frontline risks alienating specialists; progressive disclosure may satisfy neither. Side chosen: simplify the frontline first and keep every specialist tool reachable (B1 removes nothing). What would change my mind: Core Dispatch CSAT dropping below its 4.0 floor, or specialists reporting that advanced tools are harder to reach (hypothesis).

## 4. Commercial paths and tradeoffs

```mermaid
mindmap
  root((4 Commercial))
    Retain customer
      Pilot with them
      Metric: renewal outcome
      Baseline: seats and usage
      Method: account review
      Risk: Med / High
      Tradeoff: bespoke work
    Packaging
      Base plan
        Lower churn risk
      Paid add-on
        Simplicity as premium
      Method: WTP interviews
    Upsell
      Specialist tiers
      Metric: upgrade rate
      Guardrail: specialist churn
    Revenue concentration
      Baseline: account share
      Source: finance data
    Owner and timing
      Sales + Customer Success
      Week 7
    TENSION 2
      One account vs broad market
```

- **Retain the at-risk major customer:** run a tailored pilot with them. Upside: directly addresses the stated threat. Tradeoff: bespoke work may not generalize.
- **Pricing/packaging:** include Velocity in the base plan or sell as an add-on. Included lowers churn risk but gives up revenue; add-on risks signalling that simplicity is a premium.
- **Upsell:** specialist tools stay in higher tiers. Tradeoff: gating them could contradict "specialists keep their tools".

**Commercial metrics (all baselines unknown; no revenue data in the repo)**

| Question | Metric | Baseline to capture | Method | Target (H) |
|---|---|---|---|---|
| Is the at-risk customer retained? | Renewal outcome; competitor-trial status; seats active | Seats and usage today; renewal date; contract value | Account review with Customer Success/sales; customer interviews | Retain, contingent on pilot success criteria agreed with them |
| Is Velocity worth paying for? | Willingness to pay; discount requests | Current plan structure and price points | Price-sensitivity interviews, packaging test | Decide base vs. add-on after evidence |
| Does upsell work without hurting specialists? | Upgrade rate; complaints about gating | Current tier mix | Cohort tracking | No increase in specialist churn (guardrail) |
| Is revenue concentrated? | Share of revenue from the at-risk account | Account revenue share | Finance data | Informs how much to tailor |

Pricing options to test (hypotheses): (a) Velocity in base plan, (b) paid add-on, (c) included for pilot accounts then packaged. Choose using the data above, not before.

**Tension 2: Major customer vs. broad market.** Optimizing for one account may skew the roadmap away from the wider base. Side chosen: build for all coordinators and include the at-risk account as one of three pilot accounts, without shaping features around it. What would change my mind: that account still citing complexity after the pilot while the other accounts improve, or the account making a specific request a renewal condition (hypothesis).

## 5. Retention risks and mitigations

```mermaid
mindmap
  root((5 Retention))
    Customer leaves
      Likelihood High / Severity High
      Indicator: account WAU
      Baseline: 12-week usage
      Mitigation: early pilot
      Owner: Customer success
    Usage keeps falling
      Likelihood High / Severity High
      Indicator: WAU by role
      Mitigation: instrument tasks
      Owner: Product
    Specialist backlash
      Likelihood Med / Severity Med
      Indicator: task success, CSAT
      Mitigation: co-design
      Owner: Product + support
    New complexity
      Likelihood Med / Severity High
      Indicator: time and errors
      Mitigation: usability tests
      Owner: Design and QA
    Release guardrails
      No specialist regression
      No error increase
      Pilot beats control
    Timing
      Week 6 go / no-go
    TENSION 3
      Speed vs quality
```

| Risk | Mitigation (hypothesis) |
|---|---|
| Major customer moves to the competitor | Early pilot with them; frequent check-ins |
| Frontline usage keeps falling | Instrument key tasks; track task time and usage weekly |
| Specialists feel neglected | Involve them in design; guarantee tool availability |
| Velocity ships but adds new complexity | Usability testing against everyday tasks before release |

**Early-warning indicators and thresholds**

| Risk | Leading indicator | Baseline to capture | Alert threshold (H) | Owner (proposed) |
|---|---|---|---|---|
| Major customer leaves | Weekly active users at that account; escalations; competitor-trial usage | Last 12 weeks of usage | Sustained decline vs. own baseline for several weeks | Customer success |
| Frontline usage keeps falling | WAU by role; task completion | Trailing 12-week trend | Continued decline after release | Product |
| Specialists feel neglected | Specialist task success; NPS/CSAT; tool-access tickets | Current scores | Any drop vs. baseline | Product + support |
| New complexity | Time on task; error rate after release | Pre-release task times | Slower or more errors than baseline | Design/QA |
| Competitor is simply faster | Head-to-head task time vs. competitor | Benchmark via customer-shared trial or public demo | Gap to competitor on top tasks | Product |

**Release guardrails (proposed):** do not ship broadly if specialist task success regresses, if error rate rises, or if the pilot group is no faster than the comparison group.

**Tension 3: Speed to launch vs. quality.** The hook says launch now, but a rushed release could add errors or confusion and speed up churn. Side chosen: the smallest credible release, B1 only, piloted for 4 weeks against a comparison group, with a staged release only after the week-6 readout. What would change my mind: compliance task time not falling or a guardrail breach (slow down), or the competitor shipping the same fix first (hypothesis).

**Competitor stance:** out-simplify, do not out-feature. Velocity competes on fewer steps for everyday work, not on a longer feature list.

## 6. Discovery next steps

1. Interview and shadow 6-8 dispatchers/coordinators to map their top tasks and workarounds.
2. Interview specialists to confirm which tools must stay reachable.
3. Review usage analytics to find where frontline usage drops.
4. Talk to the at-risk customer about what the competitor does better.
5. Prototype the dispatcher home and test task time and errors.
6. Define success and guardrail metrics for the finalized hypothesis (see problem-hook.md, section 7).

**Suggested sequence (hypothesis)**

| Phase | Focus | Output |
|---|---|---|
| Weeks 1-2 | Baselines: usage analytics, account review, 6-8 interviews | Filled-in baseline column in every table above |
| Weeks 3-4 | B1-only pilot starts; 2-week driver-channel spike; shadowing and time-and-motion; specialist interviews | Ranked friction list; must-keep specialist tools; spike findings |
| Weeks 5-6 | Pilot continues; timed task tests | Task-time and error comparison vs. baseline; go/no-go at the end of week 6 |
| Weeks 7-8 | Staged release; pilot plan with the at-risk customer; pricing conversations | Agreed success criteria; packaging recommendation |
| Weeks 9-12 | Track results; re-check the three tension decisions against pilot data | Descriptive week-12 review for the Velocity hypothesis |

**North-star and guardrail candidates (H):** north-star = time for a dispatcher to complete top everyday tasks; supporting = weekly active dispatchers, workarounds per shift, error rate; guardrails = specialist task success, account retention, support ticket volume.

## Open questions

- What does the at-risk customer's trial of the competitor actually measure, and by when do they decide?
- Which tasks count as "everyday", and who decides?
- What decision window and thresholds make a go/no-go credible?
