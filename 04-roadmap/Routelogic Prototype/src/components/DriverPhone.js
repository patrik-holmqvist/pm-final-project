window.RL = window.RL || {};
(function () {
  var h = React.createElement;

  var STEPS = [["sent", "📤", "Sent"], ["delivered", "📲", "Delivered"], ["acked", "✅", "Acknowledged"]];
  // Where the reassignment is in its life. queued = acknowledged on the device but not yet synced.
  function stage(s) { return s === "sent" || s === "delayed" ? 0 : s === "delivered" || s === "acking" || s === "queued" || s === "syncing" ? 1 : 2; }

  // Plain-language status shown to the dispatcher (coordinator phone) and the driver.
  RL.b11Text = function (s) {
    return { sent: "Sent · waiting for the driver's phone", delayed: "Delivery delayed (weak signal) · retry available", delivered: "Delivered · waiting for driver to acknowledge",
      acking: "Driver is acknowledging… (weak signal)", queued: "Waiting for driver signal · acknowledgement saved on the driver's device ⏳", syncing: "Driver back online · syncing acknowledgement…", acked: "Acknowledged by driver ✅" }[s];
  };

  // Live status chip inside the coordinator phone. Only appears once a reassignment was sent, so the B1 flow is unchanged otherwise.
  RL.B11Chip = function (p) {
    if (!p.r) return null;
    var s = p.r.status, n = stage(s);
    return h("div", { className: "b11chip " + (s === "acked" ? "ok" : s === "delayed" || s === "queued" ? "wait" : ""), id: "b11-status", role: "status" },
      h("b", null, "🔁 B11 reassignment · Route 14"),
      h("span", { className: "b11steps" }, STEPS.map(function (x, i) { return h("i", { key: x[0], className: i <= n ? "on" : "" }, x[2]); })),
      h("span", { id: "b11-text" }, RL.b11Text(s)),
      s === "delayed" ? h("button", { type: "button", id: "b11-retry", className: "btn pill", onClick: p.onRetry }, "Retry delivery") : null);
  };

  // Second, smaller iPhone: the driver side of B11. Illustrative companion, not a scoped Now feature.
  RL.DriverPhone = function (p) {
    var r = p.r, s = r && r.status, n = r ? stage(s) : -1, canAck = s === "delivered";
    var body;
    if (!r) body = h("div", { className: "dv-empty", id: "dv-empty" }, h("div", { className: "dv-ico" }, "🚛"), h("b", null, "No new reassignments"), h("p", null, "Use “Send reassignment” in the Test panel to simulate the dispatcher changing your route."));
    else if (s === "sent" || s === "delayed") body = h("div", { className: "dv-empty", id: "dv-waiting" }, h("div", { className: "dv-ico" }, p.signal === "offline" ? "📵" : "⏳"), h("b", null, "Waiting for signal"), h("p", null, p.signal === "offline" ? "No signal. The push will arrive when your phone reconnects." : "Weak signal. The push is on its way."));
    else body = h("div", { className: "dv-card", id: "dv-card" },
      h("div", { className: "dv-push" }, "🔔 ", h("b", null, "Route reassigned to you")),
      h("p", { className: "dv-route" }, "Route 14 · Depot North → Zone 3"),
      h("p", { className: "dv-sub" }, "Dispatcher changed this route. Tap Acknowledge to confirm you have seen it."),
      s === "acked" ? h("div", { className: "dv-done", id: "dv-acked" }, "✅ Acknowledged")
        : s === "queued" ? h("div", { className: "dv-queued", id: "dv-queued" }, "Saved on device ⏳", h("small", null, "Will sync when signal returns"))
        : s === "syncing" ? h("div", { className: "dv-queued", id: "dv-queued" }, "🔄 Syncing…")
        : s === "acking" ? h("div", { className: "dv-queued", id: "dv-queued" }, "Sending… (weak signal)")
        : h("button", { type: "button", id: "dv-ack", className: "btn primary", onClick: p.onAck, disabled: !canAck }, "Acknowledge ✅"));
    return h("div", { className: "phone driver", id: "driver-phone" },
      h("div", { className: "island" }),
      h("div", { className: "screen" },
        h(RL.StatusBar, { signal: p.signal }),
        h("div", { className: "dv-head" }, h("span", { className: "logo" }, "🚛"), h("div", null, h("b", null, "Driver · A. Lindqvist"), h("small", null, "B11 companion · illustrative"))),
        r ? h("ol", { className: "dv-steps", id: "dv-steps" }, STEPS.map(function (x, i) { return h("li", { key: x[0], className: i <= n ? "on" : "" }, h("span", null, x[1]), x[2]); })) : null,
        p.signal !== "good" ? h("div", { className: "netbar " + (p.signal === "weak" ? "weak" : "off"), id: "dv-net" }, p.signal === "weak" ? "🟠 Weak signal · messages are slow." : "🔴 Offline · actions are saved on this device.") : null,
        h("main", null, body),
        h("footer", null, "Mock data only · never auto-acknowledges · hypothesis, not a measured finding")),
      h("div", { className: "home-ind" }));
  };
})();
