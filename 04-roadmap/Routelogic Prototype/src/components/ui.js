window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  function svg(w, hgt, children) {
    return h("svg", { width: w, height: hgt, viewBox: "0 0 " + w + " " + hgt, "aria-hidden": "true" }, children);
  }

  // iOS status bar: time, signal, wifi, battery (static graphics)
  // The signal bars follow the Test panel: good 4 bars, weak 1 orange bar, offline none.
  RL.StatusBar = function (p) {
    var sig = p.signal || "good", lit = sig === "good" ? 4 : sig === "weak" ? 1 : 0;
    return h("div", { className: "statusbar" },
      h("span", { className: "time" }, "9:41"),
      h("span", { className: "sys", id: "signal-bars", "data-signal": sig },
        sig === "offline" ? h("small", { className: "nosvc" }, "✕") : null,
        svg(18, 12, [0, 1, 2, 3].map(function (i) { return h("rect", { key: i, x: i * 5, y: 9 - i * 3, width: 3, height: 3 + i * 3, rx: 1, fill: sig === "weak" ? "#ff9500" : "currentColor", opacity: i < lit ? 1 : .22 }); })),
        svg(16, 12, h("path", { d: "M1 4.5a10 10 0 0 1 14 0M3.5 7.2a6.4 6.4 0 0 1 9 0M6 9.8a2.8 2.8 0 0 1 4 0", stroke: "currentColor", strokeWidth: 1.7, fill: "none", strokeLinecap: "round" })),
        svg(26, 12, [h("rect", { key: "a", x: .5, y: .5, width: 22, height: 11, rx: 3.5, fill: "none", stroke: "currentColor", opacity: .45 }),
          h("rect", { key: "b", x: 2, y: 2, width: 17, height: 8, rx: 2, fill: "currentColor" }),
          h("rect", { key: "c", x: 24, y: 4, width: 2, height: 4, rx: 1, fill: "currentColor", opacity: .45 })])));
  };

  // In-flow connection banner (only shown when the signal is not good, or while records sync)
  RL.NetBanner = function (p) {
    var pend = p.pending, sync = p.syncing, txt = null, kind = "";
    if (p.signal === "weak") { kind = "weak"; txt = "🟠 Weak signal · loading and saving are slower. Your checks stay on this device."; }
    else if (p.signal === "offline") { kind = "off"; txt = "🔴 Offline · you can keep ticking checks. Confirm saves the record on the device and it syncs when signal returns."; }
    else if (sync) { kind = "sync"; txt = "🔄 Syncing " + sync + " record" + (sync > 1 ? "s" : "") + "…"; }
    if (!txt) return null;
    return h("div", { className: "netbar " + kind, id: "netbar", role: "status" }, txt, pend && p.signal !== "good" ? h("b", null, " · ⏳ " + pend + " waiting to sync") : null);
  };

  // Test panel (left of the phone): simulates the driver's connection. Mock only, no real network.
  RL.TestPanel = function (p) {
    var opts = [["good", "📶", "Good"], ["weak", "🟠", "Weak"], ["offline", "🔴", "Offline"]];
    return h("aside", { className: "testpanel", id: "testpanel", "aria-label": "Test panel" },
      h("h2", null, "🧪 Test panel"),
      h("p", { className: "tp-lead" }, "Simulation only: the connection and the offline queue are mocked in this browser session, no real network or storage."),
      h("div", { className: "seg", role: "group", "aria-label": "Connection" }, opts.map(function (o) {
        return h("button", { key: o[0], type: "button", id: "sig-" + o[0], className: p.signal === o[0] ? "on " + o[0] : "", "aria-pressed": p.signal === o[0] ? "true" : "false", onClick: function () { p.onSignal(o[0]); } },
          h("span", null, o[1]), o[2]);
      })),
      h("ul", { className: "tp-help" },
        h("li", null, h("b", null, "📶 Good"), " saves at once."),
        h("li", null, h("b", null, "🟠 Weak"), " loads and saves slowly. The first save attempt times out, then Retry."),
        h("li", null, h("b", null, "🔴 Offline"), " checks stay on the device. Confirm queues the record until you set Good.")),
      h("div", { className: "tp-b11", id: "tp-b11" },
        h("b", null, "🔁 B11 driver companion"),
        h("small", null, "Illustrative. B1 stays the scoped Now feature; B11 is next (feasibility spike)."),
        h("button", { type: "button", id: "b11-toggle", className: "tp-btn", "aria-pressed": p.showDriver ? "true" : "false", onClick: p.onToggleDriver }, p.showDriver ? "📱 Hide driver phone" : "📱 Show driver phone"),
        h("button", { type: "button", id: "b11-send", className: "tp-btn", onClick: p.onSend }, "🔁 Send reassignment to driver")),
      h("div", { className: "tp-stat" }, h("span", null, "Waiting to sync"), h("b", { id: "pending-count" }, String(p.pending))),
      h("div", { className: "tp-log", id: "tp-log" }, p.log.length ? p.log.map(function (l, i) { return h("div", { key: i }, l); }) : h("div", null, "No events yet.")),
      h("button", { type: "button", id: "sig-reset", className: "tp-reset", onClick: p.onReset }, "↺ Reset prototype"),
      h("p", { className: "tp-note" }, "Weak signal (coordinator and driver side) is an assumption to validate in the pilot, not a measured finding. Delays and the failed first save are simulated."));
  };

  RL.Ring = function (p) {
    var r = 15, c = 2 * Math.PI * r, frac = p.total ? p.done / p.total : 0;
    return h("span", { className: "ring" + (p.big ? " big" : ""), id: p.id }, svg(38, 38, [
      h("circle", { key: "t", cx: 19, cy: 19, r: r, fill: "none", stroke: "#e5e5ea", strokeWidth: 4 }),
      h("circle", { key: "v", cx: 19, cy: 19, r: r, fill: "none", stroke: p.done === p.total ? "#34c759" : "#007aff", strokeWidth: 4, strokeLinecap: "round",
        strokeDasharray: c, strokeDashoffset: c * (1 - frac), transform: "rotate(-90 19 19)", style: { transition: "stroke-dashoffset .4s ease" } })]),
      h("b", { className: "count" }, p.done + "/" + p.total));
  };

  // Persistent flow header: step X of 3, level, progress ring and a 3-segment bar
  RL.Header = function (p) {
    var names = ["Pick a route", "Verify checks", "Done"];
    var pct = p.screen === 1 ? Math.round(100 * p.done / p.total) : 0;
    var lv = p.screen === 1 ? RL.level(p.done, p.total).name : p.screen === 2 ? "Complete" : "Today: " + p.tasksDone + "/" + p.tasksTotal + " routes";
    var seg = [p.screen > 0 ? 100 : 0, p.screen > 1 ? 100 : pct, p.screen === 2 ? 100 : 0];
    return h("nav", { className: "top", "aria-label": "Progress" },
      h("div", { className: "toprow" },
        h("div", { className: "brand" }, h("span", { className: "logo" }, "🚚"),
          h("div", null, h("b", { id: "stepline" }, "Step " + (p.screen + 1) + " of 3 · " + names[p.screen]), h("small", { id: "levelline" }, lv))),
        h(RL.Ring, { id: "progress-ring", done: p.screen === 0 ? p.tasksDone : p.screen === 1 ? p.done : p.total, total: p.screen === 0 ? p.tasksTotal : p.total })),
      h("ol", { className: "steps" }, seg.map(function (v, i) {
        return h("li", { key: i, className: i === p.screen ? "on" : v === 100 ? "done" : "" },
          h("span", { className: "bar" }, h("i", { style: { width: v + "%" } })));
      })));
  };

  RL.Badge = function (p) { return h("span", { className: "badge " + (p.kind || "") }, p.children); };

  RL.Button = function (p) {
    return h("button", {
      type: "button", className: "btn " + (p.kind || "primary") + (p.disabled ? " is-disabled" : ""),
      "aria-disabled": p.disabled ? "true" : "false", onClick: p.onClick, id: p.id
    }, p.children);
  };

  // Wrapped-candy confetti shown once on completion. Original inline SVG (body, stripe, twisted wrapper ends),
  // or the user's own image when RL.CONFETTI_IMAGE is set (see data/confetti.js).
  function candy(c) {
    return h("svg", { width: 26, height: 14, viewBox: "0 0 26 14", "aria-hidden": "true" },
      h("path", { d: "M1 1 L7 5 L7 9 L1 13 Z M25 1 L19 5 L19 9 L25 13 Z", fill: c[1], stroke: c[0], strokeWidth: 1, strokeLinejoin: "round" }),
      h("ellipse", { cx: 13, cy: 7, rx: 8, ry: 6, fill: c[0] }),
      h("path", { d: "M9 2.5 Q12 7 9 11.5", stroke: "#fff", strokeWidth: 1.6, fill: "none", strokeLinecap: "round", opacity: .8 }));
  }
  RL.Confetti = function () {
    var cols = RL.CONFETTI_COLOURS, bits = [];
    for (var i = 0; i < RL.CONFETTI_COUNT; i++) {
      var piece = RL.CONFETTI_IMAGE ? h("img", { src: RL.CONFETTI_IMAGE, alt: "", width: 28, height: 28 }) : candy(cols[i % cols.length]);
      bits.push(h("i", { key: i, className: "candy", style: { left: (i * 5.2 + 2) + "%", animationDelay: (i % 7) * 0.08 + "s", animationDuration: (1.9 + (i % 4) * 0.25) + "s", "--rot": (i % 2 ? 1 : -1) * (360 + i * 25) + "deg" } }, piece));
    }
    return h("div", { className: "confetti", "aria-hidden": "true" }, bits);
  };
})();
