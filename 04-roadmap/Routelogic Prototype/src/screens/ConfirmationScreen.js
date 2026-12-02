window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Screen 3: success state, record summary, elapsed time
  RL.ConfirmationScreen = function (p) {
    var r = p.record;
    var rows = [["Route", "route"], ["Vehicle", "vehicle"], ["Driver", "driver"]];
    return h("section", { className: "card center" },
      h("div", { className: "tick", "aria-hidden": "true" }, "✓"),
      h("h1", null, "Compliance confirmed"),
      h("p", { className: "elapsed", id: "elapsed" }, "Time on task: ", h("b", null, RL.formatElapsed(p.elapsedMs))),
      h("p", { className: "hyp" }, "Prototype target ≤ 5 min vs 14.6 min today (hypothesis)."),
      h("ul", { className: "summary" },
        rows.map(function (x) {
          var v = r.fields[x[1]], miss = RL.isMissing(v), ed = !miss && RL.isEdited(r.original[x[1]], v);
          return h("li", { key: x[0] }, h("span", null, x[0]), h("b", null, miss ? "Not provided" : v), ed ? h(RL.Badge, { kind: "edited" }, "edited") : null, miss ? h(RL.Badge, { kind: "flag" }, "missing") : null);
        }),
        h("li", null, h("span", null, "Required checks"), h("b", null, RL.REQUIRED_CHECKS.length + " of " + RL.REQUIRED_CHECKS.length + " ticked by coordinator"))),
      h(RL.Button, { id: "again", kind: "secondary", onClick: p.onDone }, "Back to tasks"));
  };
})();
