/* Shared UI helpers: escaping, icons, toasts, modals, formatting. */
(function () {
  "use strict";

  window.esc = function (v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  window.fmtDate = function (iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return esc(iso);
    return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  };
  window.fmtMoney = function (n) { return "PKR " + Number(n || 0).toLocaleString(); };
  window.fmtTs = function (iso) {
    const d = new Date(iso);
    return isNaN(d) ? esc(iso) : d.toLocaleString();
  };

  var ICONS = {
    home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    steth: "M6 3v6a6 6 0 0 0 12 0V3M12 15v3a4 4 0 0 0 8 0v-2M4 3h4M14 3h4",
    bed: "M3 18v-8m0 4h18v4m0-4v-2a3 3 0 0 0-3-3H9v5M6 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3",
    pill: "M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7zM8 8l8 8",
    drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
    ambulance: "M3 17V7h11v10M14 10h4l3 3v4h-2M3 17h2m6 0h4M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM17 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM8 10h3",
    money: "M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6",
    file: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 13h6M9 17h6",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
    bell: "M18 9a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21a2 2 0 0 0 4 0",
    shield: "M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z",
    building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a2 2 0 0 1 2 2v10M8 7h4M8 11h4M8 15h4M2 21h20",
    card: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20",
    star: "M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2-5.6-3.1-5.6 3.1 1.2-6.2L3 9.5l6.3-.8z",
    clip: "M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1zM8 6H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2M9 12h6M9 16h6",
    heart: "M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11z",
    activity: "M22 12h-4l-3 8-4-16-3 8H2",
    baby: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 10h.01M15 10h.01M9.5 14a3.5 3.5 0 0 0 5 0"
  };

  window.ic = function (name, size) {
    var d = ICONS[name] || ICONS.file;
    return '<svg viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) +
      '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  };

  window.toast = function (msg, kind) {
    var root = document.getElementById("toastRoot");
    var t = document.createElement("div");
    t.className = "toast " + (kind || "");
    t.textContent = msg;
    root.appendChild(t);
    setTimeout(function () { t.remove(); }, 3800);
  };

  window.openModal = function (html) {
    closeModal();
    var root = document.getElementById("modalRoot");
    var scrim = document.createElement("div");
    scrim.className = "modal-scrim";
    scrim.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + "</div>";
    scrim.addEventListener("click", function (e) { if (e.target === scrim) closeModal(); });
    root.appendChild(scrim);
    var f = scrim.querySelector("input,textarea,select,button");
    if (f) f.focus();
    return scrim;
  };
  window.closeModal = function () {
    var root = document.getElementById("modalRoot");
    if (root) root.innerHTML = "";
  };
})();