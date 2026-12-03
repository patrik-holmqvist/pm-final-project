window.RL = window.RL || {};

// Pure rules from the PRD. Checks are never auto-ticked: initial state is always empty.
RL.initialChecks = function () {
  var c = {};
  RL.REQUIRED_CHECKS.forEach(function (k) { c[k.id] = false; });
  return c;
};
RL.missingChecks = function (checks) {
  return RL.REQUIRED_CHECKS.filter(function (k) { return !checks[k.id]; });
};
RL.canConfirm = function (checks) { return RL.missingChecks(checks).length === 0; };
RL.isEdited = function (original, current) { return (original || "") !== (current || ""); };
RL.isMissing = function (value) { return !value || !String(value).trim(); };
RL.formatElapsed = function (ms) {
  var s = Math.max(0, Math.round(ms / 1000));
  return Math.floor(s / 60) + " min " + (s % 60) + " s";
};

// Gamification helpers. Levels and the 14.6 min comparison are prototype feedback only, not measured data.
RL.BASELINE_MS = 14.6 * 60000;
RL.level = function (done, total) {
  if (done >= total) return { n: 4, name: "Ready to confirm", coach: "🚀 All checks verified. Confirm to finish." };
  if (done === total - 1) return { n: 3, name: "Almost there", coach: "⚡ One check to go." };
  if (done * 2 >= total) return { n: 2, name: "Halfway", coach: "🔥 Halfway there, keep going." };
  if (done > 0) return { n: 1, name: "Rolling", coach: "👍 Good start. Verify each check yourself." };
  return { n: 1, name: "Getting started", coach: "👋 Verify each check, then tap it." };
};
