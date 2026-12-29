/* Generic CRUD engine: list, search, filter, sort, pagination, form, detail, delete/cancel. */
(function () {
  "use strict";

  var state = { search: "", filters: {}, sort: "", dir: "asc", page: 1 };
  var editingCharges = [];

  function mod(key) { return window.MODS.find(function (m) { return m.key === key; }); }

  function statusTag(v) {
    var s = String(v || "").toLowerCase();
    var cls = "tag";
    if (["completed", "paid", "approved", "active", "available", "free", "handled"].indexOf(s) !== -1) cls += " ok";
    else if (["pending", "waiting", "scheduled", "submitted", "trial", "unpaid", "on duty", "in treatment", "maintenance"].indexOf(s) !== -1) cls += " warn";
    else if (["cancelled", "canceled", "rejected", "reversed", "expired", "disabled", "critical"].indexOf(s) !== -1) cls += " bad";
    else cls += " info";
    return '<span class="' + cls + '">' + window.esc(v || "—") + "</span>";
  }

  function resetState() { state = { search: "", filters: {}, sort: "", dir: "asc", page: 1 }; }

  /* ---------- LIST ---------- */
  function listView(key) {
    var m = mod(key);
    resetState();
    var html = '<div class="page-head"><h1>' + window.esc(m.title) + "</h1>" +
      '<p class="hint">' + (m.readOnly ? "Read-only record of every change made in the system." :
        m.cancelable ? "Records here are never erased. Use Cancel or Reverse with a reason instead." :
        "Create, view, update or remove " + m.title.toLowerCase() + ".") + "</p></div>";
    html += '<div class="toolbar no-print">' + listToolbar(m) + "</div>";
    html += '<div id="listBody">' + tableHTML(m) + "</div>";
    return html;
  }

  function listToolbar(m) {
    var h = '<button class="btn btn-ghost btn-sm" data-action="print">' + window.ic("file") + " Print report</button>";
    if (m.readOnly) return h;
    if (!m.cancelable) h = '<button class="btn btn-sm" data-action="new">+ New ' + window.esc(m.title.replace(/s$/, "")) + "</button>" + h;
    h += '<div class="field"><label for="q">Search</label><input id="q" type="search" placeholder="Search ' + window.esc(m.title.toLowerCase()) + '…" value="' + window.esc(state.search) + '"></div>';
    m.fields.forEach(function (f) {
      if (f[2] === "sel") {
        var opts = ['<option value="">All ' + window.esc(f[1].toLowerCase()) + "</option>"].concat(f[4].map(function (o) {
          return '<option' + (state.filters[f[0]] === o ? " selected" : "") + ">" + window.esc(o) + "</option>";
        })).join("");
        h += '<div class="field"><label for="flt-' + f[0] + '">' + window.esc(f[1]) + '</label><select id="flt-' + f[0] + '" data-filter="' + f[0] + '">' + opts + "</select></div>";
      }
    });
    return h;
  }

  function tableHTML(m) {
    var q = { search: state.search, filters: state.filters, sort: state.sort, dir: state.dir, page: state.page };
    var res = window.Store.list(m.key, q);
    var cols = m.fields.slice(0, 5);
    var h = '<div class="table-wrap"><table><thead><tr>';
    cols.forEach(function (f) {
      var arrow = state.sort === f[0] ? (state.dir === "asc" ? " ▲" : " ▼") : "";
      h += "<th><button data-sort=\"" + f[0] + "\">" + window.esc(f[1]) + arrow + "</button></th>";
    });
    h += "<th>Status</th><th class=\"no-print\">Actions</th></tr></thead><tbody>";
    if (!res.rows.length) {
      h += '<tr><td colspan="' + (cols.length + 2) + '"><div class="empty"><strong>Nothing here yet</strong>' +
        (m.readOnly ? "Actions you take will appear in this log automatically." :
        "No records match. Try clearing the search, or add the first one.") + "</div></td></tr>";
    }
    res.rows.forEach(function (r) {
      h += "<tr>";
      cols.forEach(function (f) {
        var v = r[f[0]];
        if (f[2] === "date") v = window.fmtDate(v);
        else if (f[0] === "total" || f[0] === "amount" || f[0] === "price" || f[0] === "fee") v = window.fmtMoney(v);
        else v = window.esc(v);
        h += "<td>" + (v === "" ? "—" : v) + "</td>";
      });
      h += "<td>" + statusTag(r.status) + "</td>";
      h += '<td class="no-print"><div class="row-actions">' +
        '<a class="btn btn-ghost btn-sm" href="#/' + m.key + '/view/' + r.id + '">View</a>';
      if (!m.readOnly) {
        h += '<a class="btn btn-ghost btn-sm" href="#/' + m.key + '/edit/' + r.id + '">Edit</a>';
        if (m.cancelable) {
          if (String(r.status).toLowerCase() !== "cancelled" && String(r.status).toLowerCase() !== "reversed")
            h += '<button class="btn btn-warn btn-sm" data-cancel="' + r.id + '">' + (m.key === "payments" || m.key === "subscription_payments" ? "Reverse" : "Cancel") + "</button>";
        } else {
          h += '<button class="btn btn-danger btn-sm" data-del="' + r.id + '">Delete</button>';
        }
      }
      h += "</div></td></tr>";
    });
    h += "</tbody></table></div>";
    h += pagerHTML(m, res);
    return h;
  }

  function pagerHTML(m, res) {
    var h = '<div class="pager"><span class="hint">' + res.total + " record(s), page " + res.page + " of " + res.pages + '</span><div class="pages">';
    for (var p = 1; p <= res.pages; p++) {
      h += '<button data-page="' + p + '" class="' + (p === res.page ? "cur" : "") + '" aria-label="Page ' + p + '">' + p + "</button>";
    }
    return h + "</div></div>";
  }

  function refreshList(m) {
    document.getElementById("listBody").innerHTML = tableHTML(m);
    var q = document.getElementById("q");
    if (q) { q.value = state.search; q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }

  /* ---------- FORM ---------- */
  function formView(key, id) {
    var m = mod(key);
    var rec = id ? window.Store.get(key, id) : null;
    if (id && !rec) return '<div class="empty"><strong>Not found</strong>This record does not exist.</div>';
    var h = '<div class="page-head"><h1>' + (id ? "Edit " : "New ") + window.esc(m.title.replace(/s$/, "")) + "</h1></div>";
    h += '<form class="card" id="recordForm" novalidate>';
    m.fields.forEach(function (f) {
      if (f[2] === "charges") { h += chargesEditor(rec ? rec.charges : []); return; }
      if (f[2] === "num" && f[0] === "total") return; // computed
      var v = rec ? rec[f[0]] : "";
      h += '<div class="field" data-field="' + f[0] + '"><label for="f-' + f[0] + '">' + window.esc(f[1]) + (f[3] ? " *" : "") + "</label>" + inputHTML(f, v, key) + '<div class="err" hidden></div></div>';
    });
    h += '<div class="modal-actions"><a class="btn btn-ghost" href="#/' + key + '">Discard</a>' +
      '<button class="btn" type="submit">' + (id ? "Save changes" : "Create record") + "</button></div></form>";
    return h;
  }

  function inputHTML(f, v, key) {
    var name = f[0], t = f[2], req = f[3], opts = f[4] || [];
    var id = 'f-' + name, val = window.esc(v == null ? "" : v);
    if (t === "sel") {
      return '<select id="' + id + '" data-name="' + name + '" data-req="' + (req ? 1 : 0) + '"><option value="">Choose…</option>' +
        opts.map(function (o) { return "<option" + (String(v) === o ? " selected" : "") + ">" + window.esc(o) + "</option>"; }).join("") + "</select>";
    }
    if (t === "textarea") return '<textarea id="' + id + '" data-name="' + name + '" data-req="' + (req ? 1 : 0) + '">' + val + "</textarea>";
    var type = t === "num" ? "number" : t === "tel" ? "tel" : t === "email" ? "email" : t;
    if (name === "bed") return bedSelect(key, v);
    return '<input id="' + id + '" data-name="' + name + '" data-req="' + (req ? 1 : 0) + '" data-type="' + t + '" type="' + type + '" value="' + val + '">';
  }

  /* A bed can hold only one patient: the admission form lists free beds plus the current one. */
  function bedSelect(key, current) {
    var beds = window.Store.list("beds", { perPage: 1000 }).rows;
    var opts = ['<option value="">Choose…</option>'];
    beds.forEach(function (b) {
      var ok = b.status === "Free" || (current && b.patient === current.patient) || (current && b.number === current.bed);
      if (ok) opts.push("<option" + (current && current.bed === b.number ? " selected" : "") + ">" + window.esc(b.ward + " / " + b.number) + "</option>");
    });
    return '<select id="f-bed" data-name="bed" data-req="1">' + opts.join("") + "</select>" +
      '<div class="hint">Only free beds are listed, so one bed never holds two patients.</div>';
  }

  function chargesEditor(existing) {
    editingCharges = (existing && existing.length) ? JSON.parse(JSON.stringify(existing)) : [{ d: "", q: 1, a: 0 }];
    return '<div class="field"><label>Charges *</label><div id="chargeRows"></div>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="add-charge">+ Add charge line</button>' +
      '<div class="total-line"><span>Total</span><span id="chargeTotal">PKR 0</span></div><div class="err" id="chargeErr" hidden></div></div>';
  }

  function renderCharges() {
    var box = document.getElementById("chargeRows");
    if (!box) return;
    box.innerHTML = editingCharges.map(function (c, i) {
      return '<div class="charge-row">' +
        '<input aria-label="Charge description" data-ci="' + i + '" data-ck="d" value="' + window.esc(c.d) + '" placeholder="Description">' +
        '<input aria-label="Quantity" type="number" min="1" data-ci="' + i + '" data-ck="q" value="' + window.esc(c.q) + '">' +
        '<input aria-label="Amount" type="number" min="0" data-ci="' + i + '" data-ck="a" value="' + window.esc(c.a) + '">' +
        '<button type="button" class="btn btn-danger btn-sm" data-rm-charge="' + i + '" aria-label="Remove line">×</button></div>';
    }).join("");
    var total = editingCharges.reduce(function (s, c) { return s + (Number(c.q) || 0) * (Number(c.a) || 0); }, 0);
    document.getElementById("chargeTotal").textContent = window.fmtMoney(total);
  }

  /* ---------- DETAIL ---------- */
  function detailView(key, id) {
    var m = mod(key);
    var r = window.Store.get(key, id);
    if (!r) return '<div class="empty"><strong>Not found</strong>This record does not exist.</div>';
    var h = '<div class="page-head no-print"><h1>' + window.esc(m.title.replace(/s$/, "")) + " detail</h1>" +
      '<div class="toolbar"><a class="btn btn-ghost btn-sm" href="#/' + key + '">← Back to list</a>' +
      '<button class="btn btn-sm" data-action="print">Print</button>' +
      (!m.readOnly ? '<a class="btn btn-sm" href="#/' + key + '/edit/' + r.id + '">Edit</a>' : "") + "</div></div>";
    h += '<div class="card"><h2 class="no-print" style="font-size:1.1rem">' + window.esc(recordTitle(m, r)) + " " + statusTag(r.status) + "</h2><dl class=\"dl\">";
    m.fields.forEach(function (f) {
      var v = r[f[0]];
      if (f[2] === "charges") {
        var rows = (v || []).map(function (c) {
          return "<tr><td>" + window.esc(c.d) + "</td><td>" + window.esc(c.q) + "</td><td>" + window.fmtMoney(c.q * c.a) + "</td></tr>";
        }).join("");
        h += "<dt>" + window.esc(f[1]) + "</dt><dd><table><thead><tr><th>Description</th><th>Qty</th><th>Amount</th></tr></thead><tbody>" +
          rows + "</tbody></table><div class=\"total-line\"><span>Total</span><span>" + window.fmtMoney(r.total) + "</span></div></dd>";
        return;
      }
      if (f[2] === "date") v = window.fmtDate(v);
      else if (["total", "amount", "price", "fee"].indexOf(f[0]) !== -1) v = window.fmtMoney(v);
      else v = window.esc(v);
      h += "<dt>" + window.esc(f[1]) + "</dt><dd>" + (v === "" ? "—" : v) + "</dd>";
    });
    if (r.cancel_reason) h += "<dt>Cancel / reverse reason</dt><dd>" + window.esc(r.cancel_reason) + "</dd>";
    h += "</dl></div>";
    return h;
  }

  function recordTitle(m, r) {
    var f = m.fields[0];
    return r[f[0]] || ("Record #" + r.id);
  }

  /* ---------- SAVE ---------- */
  function collectForm(m) {
    var rec = {}, errors = {};
    m.fields.forEach(function (f) {
      var name = f[0], t = f[2];
      if (t === "charges") {
        var lines = editingCharges.filter(function (c) { return String(c.d).trim() !== ""; });
        if (!lines.length) errors.charges = "Add at least one charge line.";
        rec.charges = lines;
        rec.total = lines.reduce(function (s, c) { return s + (Number(c.q) || 0) * (Number(c.a) || 0); }, 0);
        return;
      }
      if (name === "total") return;
      var el = document.getElementById("f-" + name);
      if (!el) return;
      var v = el.value.trim();
      if (f[3] && v === "") errors[name] = f[1] + " is required.";
      if (t === "num" && v !== "" && (isNaN(Number(v)) || Number(v) < 0)) errors[name] = f[1] + " must be a number, zero or more.";
      if (t === "email" && v !== "" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) errors[name] = "Enter a valid email address.";
      rec[name] = t === "num" ? (v === "" ? "" : Number(v)) : v;
    });
    return { rec: rec, errors: errors };
  }

  function showErrors(errors) {
    document.querySelectorAll("#recordForm .field").forEach(function (d) {
      var name = d.getAttribute("data-field");
      var err = d.querySelector(".err");
      if (errors[name]) { d.classList.add("invalid"); err.textContent = errors[name]; err.hidden = false; }
      else { d.classList.remove("invalid"); err.hidden = true; }
    });
    var ce = document.getElementById("chargeErr");
    if (ce) { ce.textContent = errors.charges || ""; ce.hidden = !errors.charges; }
  }

  /* Bed exclusivity: refuse a bed that another active admission already holds. */
  function bedConflict(rec, selfId) {
    if (!rec.bed) return null;
    var bed = window.Store.list("beds", { perPage: 1000 }).rows.find(function (b) { return b.ward + " / " + b.number === rec.bed; });
    if (!bed) return "That bed does not exist in the Beds register.";
    if (bed.status === "Occupied" && bed.patient && bed.patient !== rec.patient) return "Bed " + bed.number + " is already occupied by " + bed.patient + ". Choose a free bed.";
    if (bed.status === "Maintenance") return "Bed " + bed.number + " is under maintenance.";
    var clash = window.Store.list("admissions", { perPage: 1000 }).rows.find(function (a) {
      return a.bed === rec.bed && a.status === "Active" && a.id !== selfId && a.patient !== rec.patient;
    });
    if (clash) return "Bed " + rec.bed + " is already held by an active admission for " + clash.patient + ".";
    return null;
  }

  function syncBeds(rec, selfId) {
    // free beds previously held by this admission
    window.Store.list("beds", { perPage: 1000 }).rows.forEach(function (b) {
      var held = b.status === "Occupied" && b.patient === rec.patient;
      var active = window.Store.list("admissions", { perPage: 1000 }).rows.find(function (a) {
        return a.bed === (b.ward + " / " + b.number) && a.status === "Active" && a.id !== selfId;
      });
      if (held && !active) { window.Store.update("beds", b.id, { status: "Free", patient: "" }); }
    });
    if (rec.status === "Active") {
      var bed = window.Store.list("beds", { perPage: 1000 }).rows.find(function (b) { return b.ward + " / " + b.number === rec.bed; });
      if (bed) window.Store.update("beds", bed.id, { status: "Occupied", patient: rec.patient });
    }
  }

  function saveRecord(key, id) {
    var m = mod(key);
    var got = collectForm(m);
    showErrors(got.errors);
    if (Object.keys(got.errors).length) { window.toast("Please fix the highlighted fields.", "err"); return; }
    if (key === "admissions") {
      var conflict = bedConflict(got.rec, id ? Number(id) : null);
      if (conflict) { window.toast(conflict, "err"); return; }
    }
    var saved = id ? window.Store.update(key, id, got.rec) : window.Store.create(key, got.rec);
    if (key === "admissions") syncBeds(saved, Number(id || saved.id));
    if (key === "payments" && saved.status === "Paid") {
      var bill = window.Store.list("bills", { search: saved.bill, perPage: 5 }).rows.find(function (b) { return b.patient === saved.patient; });
      if (bill) window.Store.update("bills", bill.id, { status: "Paid" });
    }
    window.toast(id ? "Record updated." : "Record created.", "ok");
    location.hash = "#/" + key;
  }

  return {
    mod: mod, state: state, listView: listView, formView: formView, detailView: detailView,
    refreshList: refreshList, renderCharges: renderCharges, editingCharges: function () { return editingCharges; },
    saveRecord: saveRecord, statusTag: statusTag, recordTitle: recordTitle
  };
})();
window.CRUD = (function () { return null; })();