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
          h("span", { className: "tico" + (t.vehicle ? "" : " warn") }, t.vehicle ? "🚚" : "⚠️"),
          h("div", { className: "tmain" },
            h("div", { className: "due" }, "🕒 " + t.due),
            h("b", null, t.route),
            h("div", { className: "meta" }, "🪪 ", t.driver, " · 🚐 ", t.vehicle || "missing"),
            t.vehicle ? null : h(RL.Badge, { kind: "flag" }, t.note)),
          h(RL.Button, { id: "start-" + t.id, kind: "pill", onClick: function () { p.onStart(t.id); } }, "Start"));
      })));
  };
})();
