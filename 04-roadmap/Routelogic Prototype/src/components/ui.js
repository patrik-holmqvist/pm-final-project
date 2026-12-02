window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  RL.Header = function (p) {
    var steps = ["1 Entry", "2 Checklist", "3 Confirmation"];
    return h("header", { className: "top" },
      h("div", { className: "brand" }, h("span", { className: "logo" }, "RL"), h("div", null, h("b", null, "RouteLogic Velocity"), h("small", null, "One-Click Compliance Checklist · prototype"))),
      h("ol", { className: "steps", "aria-label": "Progress" }, steps.map(function (s, i) {
        return h("li", { key: s, className: i === p.step ? "on" : i < p.step ? "done" : "" }, s);
      })));
  };

  RL.Badge = function (p) { return h("span", { className: "badge " + (p.kind || "") }, p.children); };

  RL.Button = function (p) {
    return h("button", {
      type: "button", className: "btn " + (p.kind || "primary") + (p.disabled ? " is-disabled" : ""),
      "aria-disabled": p.disabled ? "true" : "false", onClick: p.onClick, id: p.id
    }, p.children);
  };
})();
