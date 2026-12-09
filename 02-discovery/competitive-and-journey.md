# Competitive Analysis & Journey Map (Module 2)

Evidence status: the 8-15 min reassignment lag, 20-60 min stale status and the UXR and BUG IDs come from AI-generated, unverified material (ai-synthesis.md). They need validating with coordinators in the pilot.

## Responses
- **Role: who are you solving for?:** Dispatchers and fleet coordinators at delivery fleets. They reassign routes and monitor live delivery status throughout the day, and they depend on drivers' real-time updates to keep deliveries moving.
- **Goal: what is this user ultimately trying to achieve?:** Keep every delivery moving on time by redirecting drivers quickly and trusting that what the dashboard shows is what is actually happening on the road, without having to call or message drivers to confirm.
- **Friction: the main barrier (moment of misery) stopping them:** The dispatcher reassigns a route to react to a problem, but the change takes 8-15 minutes to reach the driver with no push notification. Meanwhile, completed stops stay "in progress" on the dashboard for 20-60 minutes. She can't trust what she sees, so she drops out of the product to call drivers or message them on WhatsApp to find out what is really happening (UXR-02, UXR-09; BUG-2044, BUG-2072).
- **External tools the user is forced to use:**
  - WhatsApp messages and direct phone calls to drivers (Platform Sync section, `ai-synthesis.md`).
  - Drivers also text completion updates instead of marking stops in the app.
- **The process: the 3 to 5 manual steps they take:**
  1. A problem appears, and she reassigns the route in RouteLogic.
  2. She doesn't trust it reached the driver, so she calls or WhatsApps to confirm the new route.
  3. She sees stops still "in progress" on the dashboard, so she asks drivers by call or message whether they are done.
  4. Drivers answer by text or call, and she keeps the real picture in her head or in the chat.
  5. She repeats this for every change and delivery all day.
- **Core frustration: where the process feels most "broken":** After reassigning a route, the dispatcher has no way to know whether the driver received it. The change takes 8-15 minutes with no notification, so she has to call or WhatsApp the driver to check.
- **The evidence: a quote or behavior from the research:** Reassignments take 8-15 min to reach drivers and completed stops stay "in progress" for 20-60 min (Platform Sync section, `ai-synthesis.md`; UXR-02, UXR-09; BUG-2044, BUG-2072).
- **Your journey map: a shareable link or the map file you committed:** https://patrik-holmqvist.github.io/pm-final-project/02-discovery/future-state-journey.html

## From workaround to bet
- **The workaround:** coordinators leave RouteLogic to phone and WhatsApp drivers, and they re-enter route, vehicle and driver details by hand for compliance, handoff and the daily report.
- **What it costs:** 31 min per coordinator per day (up from about 9), and the workflow steps run well above benchmark: compliance 14.6 vs 3.0 min, handoff 11.3 vs 4.5 min, daily report 9.7 vs 3.0 min.
- **Why compliance first:** it is the largest measured gap, it has a clear mechanism (pre-fill instead of retyping), and it can be built small and tested on its own.
- **How it becomes the hypothesis:** if B1 cuts compliance task time from 14.6 to 5 min or less, it is the first step toward cutting daily time lost from 31 to 20 min or less (hypothesis, see Module 3).
