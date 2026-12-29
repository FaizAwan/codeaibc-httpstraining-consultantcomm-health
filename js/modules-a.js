/* Module schemas, part 1 (modules 1-16). Field tuple: [name, label, type, required, options] */
(function () {
  "use strict";
  window.MODS = [];
  window.GROUPS = [];
  window.M = function (o) { window.MODS.push(o); };
  window.G = function (k, t, icon) { window.GROUPS.push({ k: k, t: t, icon: icon }); };

  G("front", "Front desk", "home");
  G("clinical", "Clinical care", "steth");
  G("diag", "Diagnostics", "flask");
  G("pharma", "Pharmacy & blood", "pill");
  G("finance", "Finance", "money");
  G("ops", "Operations", "gear");
  G("saas", "SaaS platform", "star");

  var BLOOD = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

  M({ key: "patients", title: "Patients", group: "front", icon: "users",
    fields: [
      ["name", "Full name", "text", true],
      ["age", "Age", "num", true],
      ["gender", "Gender", "sel", true, ["Male", "Female", "Other"]],
      ["phone", "Phone", "tel", true],
      ["address", "Address", "text", false],
      ["blood_group", "Blood group", "sel", false, BLOOD],
      ["registered_on", "Registered on", "date", true]
    ]});

  M({ key: "doctors", title: "Doctors", group: "clinical", icon: "steth",
    fields: [
      ["name", "Full name", "text", true],
      ["specialty", "Specialty", "text", true],
      ["department", "Department", "text", true],
      ["phone", "Phone", "tel", false],
      ["fee", "Consultation fee (PKR)", "num", true],
      ["status", "Status", "sel", true, ["Available", "On leave", "Off duty"]]
    ]});

  M({ key: "staff", title: "Nurses & staff", group: "clinical", icon: "user",
    fields: [
      ["name", "Full name", "text", true],
      ["role", "Role", "sel", true, ["Nurse", "Technician", "Receptionist", "Paramedic", "Housekeeping"]],
      ["department", "Department", "text", true],
      ["phone", "Phone", "tel", false],
      ["shift", "Shift", "sel", true, ["Morning", "Evening", "Night"]]
    ]});

  M({ key: "departments", title: "Departments", group: "clinical", icon: "building",
    fields: [
      ["name", "Department name", "text", true],
      ["head", "Head of department", "text", true],
      ["location", "Location", "text", false],
      ["phone", "Phone", "tel", false]
    ]});

  M({ key: "opd_visits", title: "OPD visits", group: "front", icon: "activity",
    fields: [
      ["patient", "Patient", "text", true],
      ["doctor", "Doctor", "text", true],
      ["visit_date", "Visit date", "date", true],
      ["token", "Token no.", "num", true],
      ["complaint", "Complaint", "text", false],
      ["fee", "Fee (PKR)", "num", true],
      ["status", "Status", "sel", true, ["Waiting", "In consultation", "Completed"]]
    ]});

  M({ key: "emergency", title: "Emergency", group: "front", icon: "ambulance",
    fields: [
      ["patient", "Patient", "text", true],
      ["case_name", "Case", "text", true],
      ["arrival_date", "Arrival date", "date", true],
      ["arrival_time", "Arrival time", "time", true],
      ["severity", "Severity", "sel", true, ["Critical", "Serious", "Stable"]],
      ["status", "Status", "sel", true, ["In treatment", "Stable", "Discharged", "Shifted to ward"]]
    ]});

  M({ key: "appointments", title: "Appointments", group: "front", icon: "clip",
    fields: [
      ["patient", "Patient", "text", true],
      ["doctor", "Doctor", "text", true],
      ["date", "Date", "date", true],
      ["time", "Time", "time", true],
      ["status", "Status", "sel", true, ["Scheduled", "Completed", "Cancelled"]]
    ]});

  M({ key: "wards", title: "Wards", group: "clinical", icon: "building",
    fields: [
      ["name", "Ward name", "text", true],
      ["type", "Type", "sel", true, ["General", "Private", "ICU", "CCU", "Isolation"]],
      ["floor", "Floor", "num", true],
      ["capacity", "Capacity (beds)", "num", true]
    ]});

  M({ key: "beds", title: "Beds", group: "clinical", icon: "bed",
    fields: [
      ["ward", "Ward", "text", true],
      ["number", "Bed number", "text", true],
      ["status", "Status", "sel", true, ["Free", "Occupied", "Maintenance"]],
      ["patient", "Current patient", "text", false]
    ]});

  M({ key: "admissions", title: "Admissions", group: "clinical", icon: "bed", cancelable: true,
    fields: [
      ["patient", "Patient", "text", true],
      ["doctor", "Consulting doctor", "text", true],
      ["ward", "Ward", "text", true],
      ["bed", "Bed", "text", true],
      ["admit_date", "Admit date", "date", true],
      ["reason", "Reason", "text", false],
      ["status", "Status", "sel", true, ["Active", "Discharged"]]
    ]});

  M({ key: "nursing_notes", title: "Nursing notes", group: "clinical", icon: "file",
    fields: [
      ["patient", "Patient", "text", true],
      ["nurse", "Nurse", "text", true],
      ["date", "Date", "date", true],
      ["time", "Time", "time", true],
      ["note", "Note", "textarea", true]
    ]});

  M({ key: "operation_theatre", title: "Operation theatre", group: "clinical", icon: "heart",
    fields: [
      ["patient", "Patient", "text", true],
      ["surgeon", "Surgeon", "text", true],
      ["procedure", "Procedure", "text", true],
      ["room", "OT room", "text", true],
      ["date", "Date", "date", true],
      ["time", "Time", "time", true],
      ["status", "Status", "sel", true, ["Scheduled", "Completed", "Cancelled"]]
    ]});

  M({ key: "lab_tests", title: "Lab tests", group: "diag", icon: "flask",
    fields: [
      ["patient", "Patient", "text", true],
      ["test", "Test name", "text", true],
      ["sample", "Sample type", "sel", true, ["Blood", "Urine", "Stool", "Swab", "Tissue"]],
      ["date", "Date", "date", true],
      ["result", "Result", "textarea", false],
      ["status", "Status", "sel", true, ["Pending", "Completed"]]
    ]});

  M({ key: "radiology", title: "Radiology", group: "diag", icon: "activity",
    fields: [
      ["patient", "Patient", "text", true],
      ["scan", "Scan type", "sel", true, ["X-ray", "CT scan", "MRI", "Ultrasound"]],
      ["date", "Date", "date", true],
      ["findings", "Findings", "textarea", false],
      ["status", "Status", "sel", true, ["Pending", "Completed"]]
    ]});

  M({ key: "pharmacy_stock", title: "Pharmacy stock", group: "pharma", icon: "pill",
    fields: [
      ["item", "Item name", "text", true],
      ["category", "Category", "sel", true, ["Tablet", "Syrup", "Injection", "Surgical", "Consumable"]],
      ["batch", "Batch no.", "text", true],
      ["expiry", "Expiry date", "date", true],
      ["quantity", "Quantity", "num", true],
      ["price", "Unit price (PKR)", "num", true]
    ]});

  M({ key: "blood_bank", title: "Blood bank", group: "pharma", icon: "drop",
    fields: [
      ["blood_group", "Blood group", "sel", true, BLOOD],
      ["units", "Units in stock", "num", true],
      ["donor", "Last donor", "text", false],
      ["collected", "Last collected", "date", false],
      ["expiry", "Earliest expiry", "date", false]
    ]});
})();