window.RL = window.RL || {};
(function () {
  var h = React.createElement;
  var useState = React.useState;

  // Screen 2: feature core. Pre-filled details and required checks on one scrollable screen.
  // Checks state lives in App so the persistent header can show progress.
  RL.ChecklistScreen = function (p) {
    var task = p.task, checks = p.checks;
    var s = useState({ route: task.route, vehicle: task.vehicle || "", driver: task.driver });
    var fields = s[0], setFields = s[1];
    var e = useState(!!p.startWithAttempt);
    var showErrors = e[0], setShowErrors = e[1];
    var ready = RL.canConfirm(checks);
    var missing = RL.missingChecks(checks);
    var done = RL.REQUIRED_CHECKS.length - missing.length;
    var origin = { route: task.route, vehicle: task.vehicle || "", driver: task.driver };
    var lv = RL.level(done, RL.REQUIRED_CHECKS.length);

    function setField(k) { return function (v) { var n = Object.assign({}, fields); n[k] = v; setFields(n); }; }
    function confirm() {
      if (busy) return;
      if (failed) { p.onRetry(); return; }
      if (!ready) { setShowErrors(true); return; }
      p.onConfirm({ fields: fields, original: origin, checks: checks });
    }
    var sv = p.saving, busy = sv && sv.status === "saving", failed = sv && sv.status === "failed";

    return h("section", { className: "card" },
      h("div", { className: "titlerow" }, h("h1", null, "Verify & confirm"), h("button", { type: "button", id: "cancel", className: "x", "aria-label": "Cancel, nothing is saved", onClick: p.onCancel }, "✕")),
      h("div", { className: "coach", key: lv.coach, id: "coach" }, lv.coach),
      h("div", { className: "fields" },
        h(RL.FieldRow, { label: "Route", value: fields.route, original: origin.route, onChange: setField("route") }),
        h(RL.FieldRow, { label: "Vehicle", value: fields.vehicle, original: origin.vehicle, onChange: setField("vehicle") }),
        h(RL.FieldRow, { label: "Driver", value: fields.driver, original: origin.driver, onChange: setField("driver") })),
      h("h2", null, h("span", null, "✅ Required checks"), h("span", { className: "lvl" }, "Level " + lv.n + " · " + lv.name)),
      h("ul", { className: "checks" }, RL.REQUIRED_CHECKS.map(function (k) {
        return h(RL.CheckItem, { key: k.id, check: k, checked: !!checks[k.id], showErrors: showErrors, onToggle: p.onToggle });
      })),
      busy ? h("p", { className: "alert warnmsg", id: "savemsg", role: "status" }, "🟠 Saving… weak signal, this can take a moment. Your checks are kept.") : null,
      failed ? h("p", { className: "alert", id: "savemsg", role: "alert" }, "⚠️ Weak signal: the save timed out. Nothing is lost, your checks and edits are kept. Tap Retry.") : null,
      showErrors && !ready ? h("p", { className: "alert", role: "alert" }, "⚠️ " + missing.length + " required check" + (missing.length > 1 ? "s" : "") + " still open. Confirm stays blocked until all are ticked.") : null,
      h("div", { className: "dock" },
        h(RL.Button, { id: "confirm", disabled: !ready || busy, onClick: confirm },
          busy ? "Saving… ⏳" : failed ? "Retry save 🔁" : ready ? "Confirm compliance ✅" : missing.length + " check" + (missing.length > 1 ? "s" : "") + " left")));
  };
})();
