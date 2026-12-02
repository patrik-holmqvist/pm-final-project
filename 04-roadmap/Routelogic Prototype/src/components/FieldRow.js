window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  // Pre-filled, editable field. Shows "edited" when changed and a flag when source data is missing.
  RL.FieldRow = function (p) {
    var missing = RL.isMissing(p.value);
    var edited = !missing && RL.isEdited(p.original, p.value);
    return h("label", { className: "field" + (missing ? " flagged" : "") },
      h("span", { className: "fl" }, p.label,
        edited ? h(RL.Badge, { kind: "edited" }, "edited") : null,
        missing ? h(RL.Badge, { kind: "flag" }, "missing in source, please enter") : null),
      h("input", { value: p.value || "", placeholder: missing ? "Not provided" : "", onChange: function (e) { p.onChange(e.target.value); } }));
  };
})();
