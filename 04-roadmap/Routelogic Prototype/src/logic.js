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
