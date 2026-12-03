window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Large tappable row rendered as an iOS circular checkmark. Never auto-ticked.
  RL.CheckItem = function (p) {
    var highlight = p.showErrors && !p.checked;
    return h("li", { className: "check" + (p.checked ? " ok" : "") + (highlight ? " err" : ""), "data-check": p.check.id },
      h("label", null,
        h("input", { type: "checkbox", checked: p.checked, onChange: function () { p.onToggle(p.check.id); } }),
        h("span", { className: "lbl" }, p.check.label),
        highlight ? h("span", { className: "warn", "aria-hidden": "true" }, "⚠️") : null),
      highlight ? h("em", null, "Required, tick to continue") : null);
  };
})();
