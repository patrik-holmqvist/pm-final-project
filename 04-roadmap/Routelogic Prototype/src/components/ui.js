window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  function svg(w, hgt, children) {
    return h("svg", { width: w, height: hgt, viewBox: "0 0 " + w + " " + hgt, "aria-hidden": "true" }, children);
  }

  // iOS status bar: time, signal, wifi, battery (static graphics)
  RL.StatusBar = function () {
    return h("div", { className: "statusbar" },
      h("span", { className: "time" }, "9:41"),
      h("span", { className: "sys" },
        svg(18, 12, [0, 1, 2, 3].map(function (i) { return h("rect", { key: i, x: i * 5, y: 9 - i * 3, width: 3, height: 3 + i * 3, rx: 1, fill: "currentColor" }); })),
        svg(16, 12, h("path", { d: "M1 4.5a10 10 0 0 1 14 0M3.5 7.2a6.4 6.4 0 0 1 9 0M6 9.8a2.8 2.8 0 0 1 4 0", stroke: "currentColor", strokeWidth: 1.7, fill: "none", strokeLinecap: "round" })),
        svg(26, 12, [h("rect", { key: "a", x: .5, y: .5, width: 22, height: 11, rx: 3.5, fill: "none", stroke: "currentColor", opacity: .45 }),
          h("rect", { key: "b", x: 2, y: 2, width: 17, height: 8, rx: 2, fill: "currentColor" }),
          h("rect", { key: "c", x: 24, y: 4, width: 2, height: 4, rx: 1, fill: "currentColor", opacity: .45 })])));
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

  // CSS-only confetti shown once on completion
  RL.Confetti = function () {
    var cols = ["#007aff", "#34c759", "#ff9500", "#ff2d55", "#ffcc00"];
    var bits = [];
    for (var i = 0; i < 22; i++) {
      bits.push(h("i", { key: i, style: { left: (i * 4.6 + 2) + "%", background: cols[i % 5], animationDelay: (i % 7) * 0.08 + "s", transform: "rotate(" + i * 37 + "deg)" } }));
    }
    return h("div", { className: "confetti", "aria-hidden": "true" }, bits);
  };
})();
