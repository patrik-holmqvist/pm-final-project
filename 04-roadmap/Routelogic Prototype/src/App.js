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

  // Mock connection: how long a simulated slow load, save or sync takes. Tests shorten it.
  RL.DELAY = 2200;
  var net = { signal: "good" };

  RL.App = function () {
    var init = fromHash();
    var demo = (location.hash || "").indexOf("#done/") === 0 ? (location.hash.split("/")[1] || "t1") : null;
    if (demo) init = { screen: 2, taskId: demo, attempt: false };
    // Screenshot-only demo states (the real app never pre-ticks): #demo-half/t1 shows 3 of 5 verified, #demo-day shows one route done.
    var hash = location.hash || "", initChecks = RL.initialChecks();
    if (hash.indexOf("#demo-half/") === 0) { init = { screen: 1, taskId: hash.split("/")[1], attempt: false }; RL.REQUIRED_CHECKS.slice(0, 3).forEach(function (k) { initChecks[k.id] = true; }); }
    if (hash === "#demo-day") init.demoDone = { t1: true };
    // Screenshot-only signal demos: #demo-offline, #demo-weak-failed, #demo-offline-queued
    var sigInit = "good", savingInit = null;
    if (hash === "#demo-offline") { init = { screen: 1, taskId: "t1", attempt: false }; sigInit = "offline"; RL.REQUIRED_CHECKS.slice(0, 3).forEach(function (k) { initChecks[k.id] = true; }); }
    if (hash === "#demo-weak-failed") { init = { screen: 1, taskId: "t1", attempt: false }; sigInit = "weak"; RL.REQUIRED_CHECKS.forEach(function (k) { initChecks[k.id] = true; }); savingInit = { status: "failed", id: "t1", rec: demoRecord("t1"), ms: 94000, attempt: 0 }; savingInit.rec.checks = Object.assign({}, initChecks); }
    if (hash === "#demo-offline-queued") { init = { screen: 2, taskId: "t1", attempt: false, demoDone: { t1: "pending" } }; sigInit = "offline"; demo = "t1"; }
    // B11 driver companion demos: #driver-delivered, #driver-weak-delayed, #driver-offline-queued, #driver-acked
    var rInit = null, driverInit = false;
    var dm = { "#driver-delivered": ["delivered", "good"], "#driver-weak-delayed": ["delayed", "weak"], "#driver-offline-queued": ["queued", "offline"], "#driver-acked": ["acked", "good"], "#driver": [null, "good"] };
    if (dm[hash]) { driverInit = true; sigInit = dm[hash][1]; if (dm[hash][0]) rInit = { status: dm[hash][0], tries: 0 }; }
    if (!net.booted) { net.booted = true; net.signal = sigInit; } // hash demos only apply on first render
    var s = useState(init.screen), screen = s[0], setScreen = s[1];
    var t = useState(init.taskId), taskId = t[0], setTaskId = t[1];
    var st = useState(Date.now()), startedAt = st[0], setStartedAt = st[1];
    var r = useState(demo ? demoRecord(demo) : null), record = r[0], setRecord = r[1];
    var el = useState(demo ? 94000 : 0), elapsed = el[0], setElapsed = el[1];

    var d = useState(init.demoDone || {}), done = d[0], setDone = d[1];
    var c = useState(initChecks), checks = c[0], setChecks = c[1]; // never auto-ticked

    var sg = useState(sigInit), signal = sg[0], setSignalState = sg[1];
    var sv = useState(savingInit), saving = sv[0], setSaving = sv[1];
    var ld = useState(false), loading = ld[0], setLoading = ld[1];
    var lg = useState([]), log = lg[0], setLog = lg[1];
    var usedWeak = useState(false), weakUsed = usedWeak[0], setWeakUsed = usedWeak[1];

    var rs = useState(rInit), reassign = rs[0], setReassign = rs[1];
    var sd = useState(driverInit), showDriver = sd[0], setShowDriver = sd[1];

    // B11 companion (mock). Same connection as the Test panel. The driver must tap Acknowledge: nothing is auto-acknowledged.
    function setR(from, to) { setReassign(function (r) { return r && from.indexOf(r.status) >= 0 ? { status: to, tries: r.tries } : r; }); }
    function deliver(tries) {
      if (net.signal === "offline") return;
      setTimeout(function () {
        if (net.signal === "offline") return;
        if (net.signal === "weak" && tries === 0) { setR(["sent"], "delayed"); note("⚠️ Reassignment delivery delayed"); }
        else { setR(["sent", "delayed"], "delivered"); note("📲 Reassignment delivered"); }
      }, net.signal === "good" ? Math.min(400, RL.DELAY) : RL.DELAY);
    }
    function sendReassign() { setShowDriver(true); setReassign({ status: "sent", tries: 0 }); note("📤 Reassignment sent"); deliver(0); }
    function retryDeliver() { setR(["delayed"], "sent"); deliver(1); }
    function ackDone() { setR(["delivered", "acking", "syncing"], "acked"); note("✅ Driver acknowledged"); }
    function acknowledge() {
      if (!reassign || reassign.status !== "delivered") return;
      if (net.signal === "offline") { setR(["delivered"], "queued"); note("⏳ Acknowledgement saved on driver device"); }
      else if (net.signal === "good") ackDone();
      else {
        setR(["delivered"], "acking");
        setTimeout(function () { if (net.signal === "offline") setR(["acking"], "queued"); else ackDone(); }, RL.DELAY);
      }
    }
    function syncB11() {
      setReassign(function (r) { return r && (r.status === "sent" || r.status === "delayed") ? { status: "sent", tries: r.tries } : r && r.status === "queued" ? { status: "syncing", tries: r.tries } : r; });
      setTimeout(function () { if (net.signal === "good") { setR(["syncing"], "acked"); setR(["sent", "delayed"], "delivered"); } else setR(["syncing"], "queued"); }, Math.min(RL.DELAY, 1200));
    }

    var task = RL.TASKS.filter(function (x) { return x.id === taskId; })[0];

    function note(m) { setLog(function (l) { return [m].concat(l).slice(0, 5); }); }
    function count(v) { return RL.TASKS.filter(function (x) { return done[x.id] === v; }).length; }

    function setSignal(v) {
      net.signal = v; setSignalState(v); if (v !== "good") setWeakUsed(true);
      note({ good: "📶 Signal good", weak: "🟠 Signal weak", offline: "🔴 Signal lost" }[v]);
      if (v !== "good") return;
      syncB11();
      // Auto-sync: queued records go pending -> syncing -> synced. Nothing is dropped if the signal falls again.
      setDone(function (d) { var n = Object.assign({}, d); Object.keys(n).forEach(function (k) { if (n[k] === "pending") n[k] = "syncing"; }); return n; });
      setTimeout(function () {
        setDone(function (d) {
          var n = Object.assign({}, d), ok = net.signal === "good";
          Object.keys(n).forEach(function (k) { if (n[k] === "syncing") n[k] = ok ? "synced" : "pending"; });
          return n;
        });
        if (net.signal === "good") note("✅ Queued records synced");
      }, RL.DELAY);
    }

    // Save with the current connection. Good: immediate. Weak: slow, first attempt times out (simulated), retry works.
    // Offline: queue on the device. The record only exists once every required check was ticked (canConfirm).
    function finish(id, rec, status, ms) {
      setSaving(null); setRecord(rec); setElapsed(ms);
      setDone(function (d) { var n = Object.assign({}, d); n[id] = status; return n; });
      setScreen(2);
      note(status === "pending" ? "⏳ Saved on device, queued" : "✅ Saved and synced");
    }
    function startSave(id, rec, ms, attempt) {
      if (!RL.canConfirm(rec.checks)) return;
      if (net.signal === "good") return finish(id, rec, "synced", ms);
      if (net.signal === "offline") return finish(id, rec, "pending", ms);
      setSaving({ status: "saving", id: id, rec: rec, ms: ms, attempt: attempt });
      setTimeout(function () {
        if (net.signal === "offline") finish(id, rec, "pending", ms);
        else if (net.signal === "good" || attempt > 0) finish(id, rec, "synced", ms);
        else { setSaving({ status: "failed", id: id, rec: rec, ms: ms, attempt: attempt }); note("⚠️ Save timed out, retry available"); }
      }, RL.DELAY);
    }
    function retry() { if (saving && saving.status === "failed") startSave(saving.id, saving.rec, saving.ms, saving.attempt + 1); }
    function resetAll() {
      net.signal = "good"; setSignalState("good"); setSaving(null); setLoading(false); setDone({}); setTaskId(null); setRecord(null); setScreen(0); setChecks(RL.initialChecks()); setLog([]); setWeakUsed(false); setReassign(null);
    }

    function toggle(id) { var n = Object.assign({}, checks); n[id] = !n[id]; setChecks(n); }
    // Weak signal: loading the pre-fill is slow. Offline: the route details come from the device cache.
    function start(id) {
      if (loading) return;
      setChecks(RL.initialChecks()); setTaskId(id);
      if (net.signal === "weak") { setLoading(true); setTimeout(function () { setLoading(false); setStartedAt(Date.now()); setScreen(1); }, RL.DELAY); }
      else { setStartedAt(Date.now()); setScreen(1); }
    }
    function confirm(rec) { startSave(taskId, rec, Date.now() - startedAt, 0); }
    function allSettled() { return RL.TASKS.every(function (x) { return done[x.id] === "synced" || done[x.id] === true; }); }
    function home() { setTaskId(null); setRecord(null); setScreen(0); if (allSettled()) setDone({}); }

    var body = screen === 0 ? h(RL.EntryScreen, { onStart: start, done: done })
      : screen === 1 ? h(RL.ChecklistScreen, { key: taskId, task: task, startWithAttempt: init.attempt, checks: checks, saving: saving, onRetry: retry, onToggle: toggle, onCancel: saving ? function () {} : home, onConfirm: confirm })
      : h(RL.ConfirmationScreen, { record: record, elapsedMs: elapsed, onDone: home, sync: done[taskId] === true ? "synced" : done[taskId], signalNote: weakUsed, allDone: RL.TASKS.every(function (x) { return done[x.id]; }) });
    if (loading) body = h("section", { className: "card center", id: "loading" }, h("div", { className: "spin", "aria-hidden": "true" }), h("h1", null, "Loading route…"), h("p", { className: "lead" }, "🟠 Weak signal: fetching route, vehicle and driver."));

    return h("div", { className: "stage" },
      h("div", { className: "row" },
      h(RL.TestPanel, { b11: reassign, showDriver: showDriver, onToggleDriver: function () { setShowDriver(!showDriver); }, onSend: sendReassign, signal: signal, onSignal: setSignal, onReset: resetAll, pending: count("pending") + count("syncing"), log: log }),
      h("div", { className: "phone" },
        h("div", { className: "island" }),
        h("div", { className: "screen" },
          h(RL.StatusBar, { signal: signal }),
          h(RL.Header, { screen: screen, done: RL.REQUIRED_CHECKS.length - RL.missingChecks(checks).length, total: RL.REQUIRED_CHECKS.length, tasksDone: RL.TASKS.filter(function (x) { return done[x.id]; }).length, tasksTotal: RL.TASKS.length }),
          h(RL.NetBanner, { signal: signal, pending: count("pending") + count("syncing"), syncing: count("syncing") }),
          h(RL.B11Chip, { r: reassign, onRetry: retryDeliver }),
          h("main", { key: screen + (taskId || "") }, body),
          h("footer", null, "Mock data only · targets are hypotheses · checks are never auto-ticked")),
        h("div", { className: "home-ind" })),
      showDriver ? h(RL.DriverPhone, { r: reassign, signal: signal, onAck: acknowledge }) : null),
      h("p", { className: "caption" }, "RouteLogic Velocity · B1 One-Click Compliance Checklist prototype" + (showDriver ? " · B11 driver companion (illustrative)" : "")));
  };

  ReactDOM.createRoot(document.getElementById("root")).render(h(RL.App));
})();
