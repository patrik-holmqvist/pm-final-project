# Velocity: Future State Journey

Evidence status: the 8-15 min reassignment lag, 20-60 min stale status and the UXR/BUG IDs come from `02-discovery/ai-synthesis.md`, which is AI-generated. They are **unverified** (IDs cannot be checked in this repo) and should be validated with coordinators in the pilot.

The M2 persona's future state: how everyday dispatch moves off phone and WhatsApp and into Velocity.

Visual version: [future-state-journey.html](future-state-journey.html)

**Persona:** Dispatchers and fleet coordinators.
**Goal:** Keep every delivery moving on time and trust the dashboard without calling or messaging drivers.
**Friction:** Reassigned routes take 8-15 min to reach drivers with no push notification. Completed stops stay "in progress" 20-60 min (UXR-02, UXR-09; BUG-2044, BUG-2072). Drivers need 3 taps across 3 screens to mark a stop delivered (UXR-01; BUG-2055).
**Strategy:** Reclaim operational simplicity: strip legacy noise and make the tool the fastest for everyday work.
**Baseline to beat:** Phone calls and WhatsApp.

## Journey

1. **Spot the Problem**
   - User Action:
     - Scan live dashboard -> see true delivery status without calling drivers.
     - Open the at-risk stop -> get context without leaving the screen.
   - Internal State: *Mindset:* confident; trusts what she sees. *System:* stop status updates as drivers complete them.
   - Pain Point Addressed: Completed stops stuck "in progress" 20-60 min (BUG-2072).
   - Milestone state after step 1: **The dashboard tells the truth.** Before: stops stay "in progress" 20-60 min. After (hypothesis): stops show Delivered / En route live.
     - Stale "in progress" time down (baseline 20-60 min; target (H): minutes).
     - Dashboard status accuracy up (baseline captured in the baseline week).
     - Driver taps to mark delivered down (baseline 3 taps / 3 screens, driver side, UXR-01; target (H): fewer).
   - Why this sells: Trust in the screen is what keeps users in the product instead of the competitor.

2. **Redirect the Driver**
   - User Action:
     - Reassign the route in few steps -> fix the problem in seconds.
     - Strip legacy options from the flow -> act faster on everyday work.
   - Internal State: *Mindset:* in control; focused, not hunting through menus. *System:* change saved and sent to the driver at once.
   - Pain Point Addressed: Context switching and legacy complexity slowing everyday dispatch.
   - Milestone state after step 2: **Rerouting is the fastest thing she does.** Before: menus, legacy options, then a call. After (hypothesis): select, reassign, sent.
     - Time to reassign a route down (baseline captured in the baseline week).
     - Screens/steps per reassignment down (baseline captured in the baseline week).
     - Specialist task success held, no regression (guardrail; baseline captured in the baseline week).
   - Why this sells: Faster everyday work is the direct answer to simpler, faster competitors.

3. **Driver Confirms**
   - User Action:
     - Watch push delivery and driver acknowledgement -> know the change landed.
     - Skip the follow-up call -> save time and avoid typing errors.
   - Internal State: *Mindset:* reassured; no need to double-check. *System:* push notification delivered and acknowledgement shown (target: far below 8-15 min today; hypothesis).
   - Pain Point Addressed: No push notification; reassignment took 8-15 min to reach drivers (BUG-2044).
   - Milestone state after step 3: **Changes reach drivers instantly.** Before: 8-15 min lag, no push, WhatsApp check. After (hypothesis): push delivered, driver acknowledges.
     - Reassignment-to-driver lag down (baseline 8-15 min; target (H): near real time).
     - Calls/WhatsApp checks per shift down (baseline captured in the baseline week).
     - Manual re-keying errors down (baseline captured in the baseline week).
   - Why this sells: Removes the workaround itself, so the product replaces WhatsApp rather than competing with it.

4. **Keep Deliveries Moving**
   - User Action:
     - Monitor the whole fleet in one view -> handle more exceptions per shift.
     - Open specialist tools when needed -> keep advanced power without clutter.
   - Internal State: *Mindset:* calm and proactive instead of reactive. *System:* dashboard matches the road; specialist tools one step away.
   - Pain Point Addressed: Distrust of the dashboard driving calls and WhatsApp (UXR-02, UXR-09).
   - End state after step 4: **Velocity is her default tool.** Today: dashboard doubted, phone, WhatsApp. Future (hypothesis): one live view, reassign + push, specialist tools.
     - Daily time lost to workarounds down (primary; baseline 31 min/day, M3; target (H): 20 min or less).
     - Core Dispatch CSAT held (guardrail; baseline 4.1, M3; floor (H): 4.0 or above, investigate at 4.05).
     - Major-customer retention up (customer is testing a competitor).
   - Why this sells: Reverses falling usage and gives the at-risk customer a reason to stay.

## 3 Competitive Advantages over the manual workaround

1. **Trusted live status:** Open dashboard -> know what is happening without asking drivers.
2. **Instant push reassignment:** Redirect in-app -> drivers get changes without relaying messages.
3. **One place to work:** Stay in Velocity -> fewer manual errors, with specialist tools still available.

*Only the figures in the problem statement (8-15 min, 20-60 min, UXR/BUG references) are sourced. Targets and stage content are hypotheses to validate in discovery.*
