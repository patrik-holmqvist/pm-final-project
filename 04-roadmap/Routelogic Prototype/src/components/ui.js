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

  // Segmented progress: 3 steps with emoji
  RL.Header = function (p) {
    var steps = [["📋", "Entry"], ["✅", "Checklist"], ["🎉", "Done"]];
    return h("nav", { className: "top", "aria-label": "Progress" },
      h("div", { className: "brand" }, h("span", { className: "logo" }, "🚚"), h("b", null, "RouteLogic Velocity")),
      h("ol", { className: "steps" }, steps.map(function (s, i) {
        return h("li", { key: s[1], className: i === p.step ? "on" : i < p.step ? "done" : "" }, h("span", { className: "bar" }), h("small", null, s[0] + " " + s[1]));
      })));
  };

  RL.Badge = function (p) { return h("span", { className: "badge " + (p.kind || "") }, p.children); };

  RL.Button = function (p) {
    return h("button", {
      type: "button", className: "btn " + (p.kind || "primary") + (p.disabled ? " is-disabled" : ""),
      "aria-disabled": p.disabled ? "true" : "false", onClick: p.onClick, id: p.id
    }, p.children);
  };

  // Progress ring for ticked checks
  RL.Ring = function (p) {
    var r = 15, c = 2 * Math.PI * r, frac = p.total ? p.done / p.total : 0;
    return h("span", { className: "ring" }, svg(38, 38, [
      h("circle", { key: "t", cx: 19, cy: 19, r: r, fill: "none", stroke: "#e5e5ea", strokeWidth: 4 }),
      h("circle", { key: "v", cx: 19, cy: 19, r: r, fill: "none", stroke: p.done === p.total ? "#34c759" : "#007aff", strokeWidth: 4, strokeLinecap: "round",
        strokeDasharray: c, strokeDashoffset: c * (1 - frac), transform: "rotate(-90 19 19)" })]),
      h("b", null, p.done + "/" + p.total));
  };
})();
