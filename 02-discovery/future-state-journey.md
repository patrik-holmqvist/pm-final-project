# Velocity: Future State Journey

Visual version: [future-state-journey.html](future-state-journey.html)

**Persona:** Dispatchers and fleet coordinators.
**Goal:** Keep every delivery moving on time and trust the dashboard without calling or messaging drivers.
**Friction:** Reassigned routes take 8-15 min to reach drivers with no push notification. Completed stops stay "in progress" 20-60 min (UXR-02, UXR-09; BUG-2044, BUG-2072).
**Strategy:** Reclaim operational simplicity: strip legacy noise and make the tool the fastest for everyday work.
**Baseline to beat:** Phone calls and WhatsApp.

## Journey

1. **Spot the Problem**
   - User Action:
     - Scan live dashboard -> see true delivery status without calling drivers.
     - Open the at-risk stop -> get context without leaving the screen.
   - Internal State: *Mindset:* confident; trusts what she sees. *System:* stop status updates as drivers complete them.
   - Pain Point Addressed: Completed stops stuck "in progress" 20-60 min (BUG-2072).

2. **Redirect the Driver**
   - User Action:
     - Reassign the route in few steps -> fix the problem in seconds.
     - Strip legacy options from the flow -> act faster on everyday work.
   - Internal State: *Mindset:* in control; focused, not hunting through menus. *System:* change saved and sent to the driver at once.
   - Pain Point Addressed: Context switching and legacy complexity slowing everyday dispatch.

3. **Driver Confirms**
   - User Action:
     - Watch push delivery and driver acknowledgement -> know the change landed.
     - Skip the follow-up call -> save time and avoid typing errors.
   - Internal State: *Mindset:* reassured; no need to double-check. *System:* push notification delivered and acknowledgement shown (target: far below 8-15 min today; hypothesis).
   - Pain Point Addressed: No push notification; reassignment took 8-15 min to reach drivers (BUG-2044).

4. **Keep Deliveries Moving**
   - User Action:
     - Monitor the whole fleet in one view -> handle more exceptions per shift.
     - Open specialist tools when needed -> keep advanced power without clutter.
   - Internal State: *Mindset:* calm and proactive instead of reactive. *System:* dashboard matches the road; specialist tools one step away.
   - Pain Point Addressed: Distrust of the dashboard driving calls and WhatsApp (UXR-02, UXR-09).

## 3 Competitive Advantages over the manual workaround

1. **Trusted live status:** Open dashboard -> know what is happening without asking drivers.
2. **Instant push reassignment:** Redirect in-app -> drivers get changes without relaying messages.
3. **One place to work:** Stay in Velocity -> fewer manual errors, with specialist tools still available.

*Only the figures in the problem statement (8-15 min, 20-60 min, UXR/BUG references) are sourced. Targets and stage content are hypotheses to validate in discovery.*
