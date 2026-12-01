# Strategic Map: RouteLogic Velocity

Source: [problem-hook.md](problem-hook.md). Nothing here is measured data. Anything not stated in the hook is a **hypothesis** to validate in discovery.

```mermaid
mindmap
  root((Velocity))
    Jobs
      Keep deliveries moving
      Re-route fast
      Specialists keep depth
    Friction
      Context switching
      Manual errors
      Workarounds
    Features
      Quick-action dispatch
      Unified view
      Progressive depth
    Commercial
      Save at-risk customer
      Packaging
      Upsell
    Retention risks
      Competitor trial
      Falling usage
      Specialist backlash
```

## 1. Core jobs-to-be-done

**Primary: dispatchers / fleet coordinators**
- When a delivery is at risk, I want to act in seconds so the fleet keeps moving.
- When plans change mid-day, I want to re-assign or re-route without leaving my main screen.
- When I hand over or report status, I want accurate information without re-keying it.

**Secondary: specialists**
- When I need advanced configuration or analysis, I want the full toolset to remain available and not be hidden or removed.

## 2. Friction points in current behavior

- **Context switching (from the hook):** users leave the product for Google, spreadsheets or a competitor to finish everyday tasks.
- **Manual errors (from the hook):** copying between tools introduces mistakes and wastes time.
- **Complexity (from the hook):** everyday coordination is slowed by complexity; frontline usage is falling.
- Hypothesis: the same few high-frequency tasks drive most of the workarounds.
- Hypothesis: errors cluster at hand-offs between tools, not within RouteLogic.

## 3. Feature ideas: effort vs. impact (all hypotheses)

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

> **TENSION 1: Simplicity vs. specialist power.** Simplifying for the frontline risks alienating specialists; progressive disclosure may satisfy neither. Debate: which persona wins when they conflict?

## 4. Commercial paths and tradeoffs

- **Retain the at-risk major customer:** run a tailored pilot with them. Upside: directly addresses the stated threat. Tradeoff: bespoke work may not generalize.
- **Pricing/packaging:** include Velocity in the base plan or sell as an add-on. Included lowers churn risk but gives up revenue; add-on risks signalling that simplicity is a premium.
- **Upsell:** specialist tools stay in higher tiers. Tradeoff: gating them could contradict "specialists keep their tools".

> **TENSION 2: Major customer vs. broad market.** Optimizing for one account may skew the roadmap away from the wider base. Debate: how much do we shape Velocity around that account?

## 5. Retention risks and mitigations

| Risk | Mitigation (hypothesis) |
|---|---|
| Major customer moves to the competitor | Early pilot with them; frequent check-ins |
| Frontline usage keeps falling | Instrument key tasks; track task time and usage weekly |
| Specialists feel neglected | Involve them in design; guarantee tool availability |
| Velocity ships but adds new complexity | Usability testing against everyday tasks before release |

> **TENSION 3: Speed to launch vs. quality.** The hook says launch now, but a rushed release could add errors or confusion and speed up churn. Debate: what is the smallest release that is credibly faster?

## 6. Discovery next steps

1. Interview and shadow 6-8 dispatchers/coordinators to map their top tasks and workarounds.
2. Interview specialists to confirm which tools must stay reachable.
3. Review usage analytics to find where frontline usage drops.
4. Talk to the at-risk customer about what the competitor does better.
5. Prototype the dispatcher home and test task time and errors.
6. Define success and guardrail metrics for the finalized hypothesis (see problem-hook.md, section 7).
