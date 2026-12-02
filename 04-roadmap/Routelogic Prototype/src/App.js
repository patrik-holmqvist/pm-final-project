window.RL = window.RL || {};
(function () {
  var h = React.createElement;
  var useState = React.useState;

  // Only useState, no router and no backend. A URL hash such as #checklist/t1 jumps straight to a state
  // (used for screenshots and demos).
  function fromHash() {
    var m = (location.hash || "").replace("#", "").split("/");
    var ok = RL.TASKS.some(function (t) { return t.id === m[1]; });
    if ((m[0] === "checklist" || m[0] === "attempt") && ok) return { screen: 1, taskId: m[1], attempt: m[0] === "attempt" };
    return { screen: 0, taskId: null, attempt: false };
  }

  // Demo record for the #done/<taskId> deep link (screenshots only).
  function demoRecord(id) {
    var t = RL.TASKS.filter(function (x) { return x.id === id; })[0];
    var o = { route: t.route, vehicle: t.vehicle || "", driver: t.driver };
    var f = Object.assign({}, o, { vehicle: "Van VX-999" });
    return { fields: f, original: o, checks: {} };
  }

  RL.App = function () {
    var init = fromHash();
    var demo = (location.hash || "").indexOf("#done/") === 0 ? (location.hash.split("/")[1] || "t1") : null;
    if (demo) init = { screen: 2, taskId: demo, attempt: false };
    var s = useState(init.screen), screen = s[0], setScreen = s[1];
    var t = useState(init.taskId), taskId = t[0], setTaskId = t[1];
    var st = useState(Date.now()), startedAt = st[0], setStartedAt = st[1];
    var r = useState(demo ? demoRecord(demo) : null), record = r[0], setRecord = r[1];
    var el = useState(demo ? 94000 : 0), elapsed = el[0], setElapsed = el[1];

    var task = RL.TASKS.filter(function (x) { return x.id === taskId; })[0];

    function start(id) { setTaskId(id); setStartedAt(Date.now()); setScreen(1); }
    function confirm(rec) { setRecord(rec); setElapsed(Date.now() - startedAt); setScreen(2); }
    function home() { setTaskId(null); setRecord(null); setScreen(0); }

    var body = screen === 0 ? h(RL.EntryScreen, { onStart: start })
      : screen === 1 ? h(RL.ChecklistScreen, { key: taskId, task: task, startWithAttempt: init.attempt, onBack: home, onConfirm: confirm })
      : h(RL.ConfirmationScreen, { record: record, elapsedMs: elapsed, onDone: home });

    return h("div", { className: "stage" },
      h("div", { className: "phone" },
        h("div", { className: "island" }),
        h("div", { className: "screen" },
          h(RL.StatusBar),
          h(RL.Header, { step: screen }),
          h("main", { key: screen + (taskId || "") }, body),
          h("footer", null, "Mock data only · targets are hypotheses · checks are never auto-ticked")),
        h("div", { className: "home-ind" })),
      h("p", { className: "caption" }, "RouteLogic Velocity · B1 One-Click Compliance Checklist prototype"));
  };

  ReactDOM.createRoot(document.getElementById("root")).render(h(RL.App));
})();
