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
    // Screenshot-only demo states (the real app never pre-ticks): #demo-half/t1 shows 3 of 5 verified, #demo-day shows one route done.
    var hash = location.hash || "", initChecks = RL.initialChecks();
    if (hash.indexOf("#demo-half/") === 0) { init = { screen: 1, taskId: hash.split("/")[1], attempt: false }; RL.REQUIRED_CHECKS.slice(0, 3).forEach(function (k) { initChecks[k.id] = true; }); }
    if (hash === "#demo-day") init.demoDone = { t1: true };
    var s = useState(init.screen), screen = s[0], setScreen = s[1];
    var t = useState(init.taskId), taskId = t[0], setTaskId = t[1];
    var st = useState(Date.now()), startedAt = st[0], setStartedAt = st[1];
    var r = useState(demo ? demoRecord(demo) : null), record = r[0], setRecord = r[1];
    var el = useState(demo ? 94000 : 0), elapsed = el[0], setElapsed = el[1];

    var d = useState(init.demoDone || {}), done = d[0], setDone = d[1];
    var c = useState(initChecks), checks = c[0], setChecks = c[1]; // never auto-ticked

    var task = RL.TASKS.filter(function (x) { return x.id === taskId; })[0];

    function toggle(id) { var n = Object.assign({}, checks); n[id] = !n[id]; setChecks(n); }
    function start(id) { setChecks(RL.initialChecks()); setTaskId(id); setStartedAt(Date.now()); setScreen(1); }
    function confirm(rec) { var n = Object.assign({}, done); n[taskId] = true; setDone(n); setRecord(rec); setElapsed(Date.now() - startedAt); setScreen(2); }
    function home() { setTaskId(null); setRecord(null); setScreen(0); if (RL.TASKS.every(function (x) { return done[x.id]; })) setDone({}); }

    var body = screen === 0 ? h(RL.EntryScreen, { onStart: start, done: done })
      : screen === 1 ? h(RL.ChecklistScreen, { key: taskId, task: task, startWithAttempt: init.attempt, checks: checks, onToggle: toggle, onCancel: home, onConfirm: confirm })
      : h(RL.ConfirmationScreen, { record: record, elapsedMs: elapsed, onDone: home, allDone: RL.TASKS.every(function (x) { return done[x.id]; }) });

    return h("div", { className: "stage" },
      h("div", { className: "phone" },
        h("div", { className: "island" }),
        h("div", { className: "screen" },
          h(RL.StatusBar),
          h(RL.Header, { screen: screen, done: RL.REQUIRED_CHECKS.length - RL.missingChecks(checks).length, total: RL.REQUIRED_CHECKS.length, tasksDone: RL.TASKS.filter(function (x) { return done[x.id]; }).length, tasksTotal: RL.TASKS.length }),
          h("main", { key: screen + (taskId || "") }, body),
          h("footer", null, "Mock data only · targets are hypotheses · checks are never auto-ticked")),
        h("div", { className: "home-ind" })),
      h("p", { className: "caption" }, "RouteLogic Velocity · B1 One-Click Compliance Checklist prototype"));
  };

  ReactDOM.createRoot(document.getElementById("root")).render(h(RL.App));
})();
