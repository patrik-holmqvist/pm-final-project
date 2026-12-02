window.RL = window.RL || {};
(function () {
  var h = React.createElement;
  var useState = React.useState;

  // Screen 2: feature core. Pre-filled fields, required checks, Confirm.
  RL.ChecklistScreen = function (p) {
    var task = p.task;
    var s = useState({ route: task.route, vehicle: task.vehicle || "", driver: task.driver });
    var fields = s[0], setFields = s[1];
    var c = useState(RL.initialChecks()); // never auto-ticked
    var checks = c[0], setChecks = c[1];
    var e = useState(!!p.startWithAttempt);
    var showErrors = e[0], setShowErrors = e[1];
    var ready = RL.canConfirm(checks);
    var missing = RL.missingChecks(checks);
    var origin = { route: task.route, vehicle: task.vehicle || "", driver: task.driver };

    function setField(k) { return function (v) { var n = Object.assign({}, fields); n[k] = v; setFields(n); }; }
    function toggle(id) { var n = Object.assign({}, checks); n[id] = !n[id]; setChecks(n); }
    function confirm() {
      if (!ready) { setShowErrors(true); return; }
      p.onConfirm({ fields: fields, original: origin, checks: checks });
    }

    return h("section", { className: "card" },
      h("button", { type: "button", className: "link", onClick: p.onBack }, "‹ Tasks"),
      h("h1", null, "Compliance checklist"),
      h("p", { className: "lead" }, "Review the pre-filled details, tick every required check, then confirm."),
      h("div", { className: "fields" },
        h(RL.FieldRow, { label: "Route", value: fields.route, original: origin.route, onChange: setField("route") }),
        h(RL.FieldRow, { label: "Vehicle", value: fields.vehicle, original: origin.vehicle, onChange: setField("vehicle") }),
        h(RL.FieldRow, { label: "Driver", value: fields.driver, original: origin.driver, onChange: setField("driver") })),
      h("h2", null, h("span", null, "✅ Required checks"), h(RL.Ring, { done: RL.REQUIRED_CHECKS.length - missing.length, total: RL.REQUIRED_CHECKS.length })),
      h("ul", { className: "checks" }, RL.REQUIRED_CHECKS.map(function (k) {
        return h(RL.CheckItem, { key: k.id, check: k, checked: !!checks[k.id], showErrors: showErrors, onToggle: toggle });
      })),
      showErrors && !ready ? h("p", { className: "alert", role: "alert" }, "⚠️ " + missing.length + " required check" + (missing.length > 1 ? "s" : "") + " still open. Confirm stays blocked until all are ticked.") : null,
      h("div", { className: "dock" }, h(RL.Button, { id: "confirm", disabled: !ready, onClick: confirm }, "Confirm compliance")));
  };
})();
