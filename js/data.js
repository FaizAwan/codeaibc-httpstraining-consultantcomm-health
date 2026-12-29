/* The ONLY file that touches storage. Replace this file with an API client later;
   the screens never talk to localStorage directly. */
(function () {
  "use strict";
  var KEY = "meridian_hms_v1";
  var db = null;

  function load() {
    try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
    if (!db || !db.meta) {
      db = { meta: { seq: {} }, data: {} };
      seed();
      save();
    }
    return db;
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage full or blocked */ } }

  function rows(m) {
    load();
    if (!db.data[m]) db.data[m] = [];
    return db.data[m];
  }

  function nextId(m) {
    load();
    db.meta.seq[m] = (db.meta.seq[m] || 0) + 1;
    return db.meta.seq[m];
  }

  function currentUser() { return sessionStorage.getItem("hms_user") || "system"; }

  function audit(action, m, id, detail) {
    var log = rows("audit_log");
    log.unshift({
      id: nextId("audit_log"),
      ts: new Date().toISOString(),
      user: currentUser(),
      action: action,
      module: m,
      module_id: id,
      detail: detail || ""
    });
    if (log.length > 500) log.length = 500; // keep the log bounded in the browser
  }

  function seed() {
    Object.keys(window.SEED).forEach(function (m) {
      var mod = window.MODS.find(function (x) { return x.key === m; });
      if (!mod) return;
      db.data[m] = window.SEED[m].map(function (vals, i) {
        var rec = { id: i + 1 };
        mod.fields.forEach(function (f, j) { rec[f[0]] = vals[j] !== undefined ? vals[j] : ""; });
        return rec;
      });
      db.meta.seq[m] = window.SEED[m].length;
    });
    audit("seed", "system", 0, "Sample data loaded on first run");
  }

  /* Query: {search, filters:{field:value}, sort, dir, page, perPage} */
  function list(m, q) {
    q = q || {};
    var mod = window.MODS.find(function (x) { return x.key === m; });
    var out = rows(m).slice();
    if (q.search) {
      var s = q.search.toLowerCase();
      out = out.filter(function (r) {
        return mod.fields.some(function (f) {
          var v = r[f[0]];
          return String(v == null ? "" : v).toLowerCase().indexOf(s) !== -1;
        });
      });
    }
    if (q.filters) {
      Object.keys(q.filters).forEach(function (k) {
        var v = q.filters[k];
        if (v) out = out.filter(function (r) { return String(r[k]) === String(v); });
      });
    }
    if (q.sort) {
      var dir = q.dir === "desc" ? -1 : 1;
      out.sort(function (a, b) {
        var x = a[q.sort], y = b[q.sort];
        var nx = parseFloat(x), ny = parseFloat(y);
        if (!isNaN(nx) && !isNaN(ny) && String(x).trim() !== "" && String(y).trim() !== "") return (nx - ny) * dir;
        return String(x == null ? "" : x).localeCompare(String(y == null ? "" : y)) * dir;
      });
    }
    var per = q.perPage || 8;
    var total = out.length;
    var pages = Math.max(1, Math.ceil(total / per));
    var page = Math.min(Math.max(1, q.page || 1), pages);
    return { rows: out.slice((page - 1) * per, page * per), total: total, page: page, pages: pages };
  }

  function get(m, id) {
    id = Number(id);
    return rows(m).find(function (r) { return r.id === id; }) || null;
  }

  function create(m, obj) {
    var rec = Object.assign({ id: nextId(m) }, obj);
    rows(m).unshift(rec);
    audit("create", m, rec.id, summarize(m, rec));
    save();
    return rec;
  }

  function update(m, id, obj) {
    var rec = get(m, id);
    if (!rec) return null;
    Object.assign(rec, obj, { id: Number(id) });
    audit("update", m, rec.id, summarize(m, rec));
    save();
    return rec;
  }

  /* Hard delete — only for modules without the cancelable flag. */
  function remove(m, id) {
    var mod = window.MODS.find(function (x) { return x.key === m; });
    if (mod && mod.cancelable) return false; // protected records are never erased
    var arr = rows(m);
    var i = arr.findIndex(function (r) { return r.id === Number(id); });
    if (i === -1) return false;
    audit("delete", m, Number(id), summarize(m, arr[i]));
    arr.splice(i, 1);
    save();
    return true;
  }

  /* Cancel / reverse with a reason — used for protected modules. */
  function cancel(m, id, reason, label) {
    var rec = get(m, id);
    if (!rec) return null;
    rec.status = label || "Cancelled";
    rec.cancel_reason = reason;
    rec.cancelled_at = new Date().toISOString();
    audit("cancel", m, rec.id, (label || "Cancelled") + ": " + reason);
    save();
    return rec;
  }

  function summarize(m, rec) {
    var mod = window.MODS.find(function (x) { return x.key === m; });
    if (!mod) return "";
    var f = mod.fields[0];
    return String(rec[f[0]] || "");
  }

  function exportJSON() { load(); return JSON.stringify(db, null, 2); }
  function importJSON(text) {
    var parsed = JSON.parse(text);
    if (!parsed || !parsed.data || !parsed.meta) throw new Error("Not a Meridian HMS backup file");
    db = parsed;
    save();
  }
  function resetDemo() { db = { meta: { seq: {} }, data: {} }; seed(); save(); }

  window.Store = { list: list, get: get, create: create, update: update, remove: remove, cancel: cancel, audit: audit, exportJSON: exportJSON, importJSON: importJSON, resetDemo: resetDemo };
})();