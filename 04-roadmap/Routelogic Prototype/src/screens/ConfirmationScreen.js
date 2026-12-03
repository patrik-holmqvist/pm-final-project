window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Screen 3: success state, record summary, elapsed time and a prototype time comparison
  RL.ConfirmationScreen = function (p) {
    var r = p.record;
    var rows = [["🚚", "Route", "route"], ["🚐", "Vehicle", "vehicle"], ["🪪", "Driver", "driver"]];
    var under = p.elapsedMs <= 5 * 60000;
    var w = Math.max(3, Math.min(100, Math.round(100 * p.elapsedMs / RL.BASELINE_MS)));
    var sync = p.sync || "synced", queued = sync !== "synced";
    var syncTxt = sync === "pending" ? "⏳ Saved on device, will sync when signal returns" : sync === "syncing" ? "🔄 Syncing…" : "Synced ✅";
    return h("section", { className: "card center" },
      queued ? null : h(RL.Confetti),
      h("div", { className: "tick", "aria-hidden": "true" },
        h("svg", { width: 34, height: 34, viewBox: "0 0 24 24" }, h("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" }))),
      h("h1", null, queued ? "Compliance recorded" : "Compliance confirmed 🎉"),
      h("p", { className: "syncpill " + sync, id: "syncstatus", role: "status" }, syncTxt),
      h("p", { className: "elapsed", id: "elapsed" }, "⏱ Time on task: ", h("b", null, RL.formatElapsed(p.elapsedMs))),
      h("div", { className: "timecard", id: "timecard" },
        h("b", { className: "medal" }, under ? "🏅 Under the 5 min target" : "⏳ Above the 5 min target"),
        h("div", { className: "cmp" }, h("span", null, "Today"), h("span", { className: "cbar" }, h("i", { style: { width: "100%", background: "#c7c7cc" } })), h("small", null, "14.6 min")),
        h("div", { className: "cmp" }, h("span", null, "This run"), h("span", { className: "cbar" }, h("i", { style: { width: w + "%" } })), h("small", null, RL.formatElapsed(p.elapsedMs))),
        h("p", { className: "hyp" }, "Prototype session, not measured data. 14.6 min is today's average and ≤ 5 min is the target (hypothesis)." + (p.signalNote ? " Simulated signal delays are not included in the time." : ""))),
      h("ul", { className: "summary" },
        rows.map(function (x) {
          var v = r.fields[x[2]], miss = RL.isMissing(v), ed = !miss && RL.isEdited(r.original[x[2]], v);
          return h("li", { key: x[1] }, h("span", null, x[0] + " " + x[1]), h("b", null, miss ? "Not provided" : v), ed ? h(RL.Badge, { kind: "edited" }, "edited") : null, miss ? h(RL.Badge, { kind: "flag" }, "⚠️ missing") : null);
        }),
        h("li", null, h("span", null, "✅ Checks"), h("b", null, RL.REQUIRED_CHECKS.length + " of " + RL.REQUIRED_CHECKS.length + " ticked by coordinator"))),
      h("div", { className: "dock" }, h(RL.Button, { id: "again", kind: p.allDone ? "secondary" : "primary", onClick: p.onDone }, p.allDone ? "🏆 All routes done · Back to start" : "Next route ›")));
  };
})();
