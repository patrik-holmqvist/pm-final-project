window.RL = window.RL || {};

// Mock data only. No network calls anywhere in this prototype.
RL.REQUIRED_CHECKS = [
  { id: "vehicle-inspection", label: "Vehicle pre-trip inspection completed" },
  { id: "driver-licence", label: "Driver licence and hours-of-service verified" },
  { id: "load-secured", label: "Load secured and manifest matches" },
  { id: "safety-equipment", label: "Safety equipment on board" },
  { id: "route-briefing", label: "Route briefing acknowledged by driver" }
];

// A null field value means "source data missing" (shown blank and flagged, never guessed).
RL.TASKS = [
  { id: "t1", due: "Due now", route: "Route 14 · Depot North → Zone 3", vehicle: "Van VX-204", driver: "A. Lindqvist", note: "All source data available" },
  { id: "t2", due: "Due in 30 min", route: "Route 22 · Depot East → Zone 7", vehicle: "Truck TR-118", driver: "M. Okafor", note: "All source data available" },
  { id: "t3", due: "Due in 1 h", route: "Route 31 · Depot South → Zone 2", vehicle: null, driver: "S. Varga", note: "Demo: vehicle missing in source data" }
];
