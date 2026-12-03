window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Screen 1: entry point. Tapping a card starts the checklist directly (no separate Start step).
  RL.EntryScreen = function (p) {
    var doneCount = RL.TASKS.filter(function (t) { return p.done[t.id]; }).length;
    return h("section", { className: "card" },
      h("h1", null, "Compliance due"),
      h("p", { className: "lead" }, "Tap a route. Route, vehicle and driver are pre-filled for you."),
      h("div", { className: "daycard" },
        h("span", null, "🏁 Today's compliance records"),
        h("b", { id: "day-count" }, doneCount + " of " + RL.TASKS.length),
        h("span", { className: "daybar" }, h("i", { style: { width: Math.round(100 * doneCount / RL.TASKS.length) + "%" } }))),
      h("ul", { className: "tasks" }, RL.TASKS.map(function (t) {
        var isDone = !!p.done[t.id];
        return h("li", { key: t.id, className: "task" + (isDone ? " is-done" : "") },
          h("button", { type: "button", id: "start-" + t.id, className: "taskbtn", "aria-disabled": isDone ? "true" : "false",
            onClick: function () { if (!isDone) p.onStart(t.id); } },
            h("span", { className: "tico" + (t.vehicle ? "" : " warn") + (isDone ? " okc" : "") }, isDone ? "✅" : t.vehicle ? "🚚" : "⚠️"),
            h("span", { className: "tmain" },
              h("span", { className: "due" }, isDone ? (p.done[t.id] === "pending" ? "Saved on device ⏳ waiting to sync" : p.done[t.id] === "syncing" ? "Syncing 🔄" : p.done[t.id] === "synced" ? "Done · Synced ✅" : "Done") : "🕒 " + t.due),
              h("b", null, t.route),
              h("span", { className: "meta" }, "🪪 ", t.driver, " · 🚐 ", t.vehicle || "missing"),
              t.vehicle || isDone ? null : h(RL.Badge, { kind: "flag" }, t.note)),
            isDone ? null : h("span", { className: "chev", "aria-hidden": "true" }, "›")));
      })));
  };
})();
