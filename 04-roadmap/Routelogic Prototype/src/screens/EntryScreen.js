window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Screen 1: entry point
  RL.EntryScreen = function (p) {
    return h("section", { className: "card" },
      h("h1", null, "Compliance due"),
      h("p", { className: "lead" }, "Pick a route. Route, vehicle and driver are pre-filled for you."),
      h("ul", { className: "tasks" }, RL.TASKS.map(function (t) {
        return h("li", { key: t.id, className: "task" },
          h("div", null,
            h("div", { className: "due" }, t.due),
            h("b", null, t.route),
            h("div", { className: "meta" }, "Driver: ", t.driver, " · Vehicle: ", t.vehicle || "missing"),
            t.vehicle ? null : h(RL.Badge, { kind: "flag" }, t.note)),
          h(RL.Button, { id: "start-" + t.id, onClick: function () { p.onStart(t.id); } }, "Start"));
      })));
  };
})();
