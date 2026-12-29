/* Module schemas, part 2 (modules 17-32). */
(function () {
  "use strict";

  M({ key: "ambulance", title: "Ambulance", group: "ops", icon: "ambulance",
    fields: [
      ["vehicle", "Vehicle no.", "text", true],
      ["driver", "Driver", "text", true],
      ["phone", "Phone", "tel", true],
      ["status", "Status", "sel", true, ["Available", "On duty", "Maintenance"]]
    ]});

  M({ key: "insurance_claims", title: "Insurance claims", group: "finance", icon: "shield",
    fields: [
      ["patient", "Patient", "text", true],
      ["insurer", "Insurer", "text", true],
      ["policy_no", "Policy no.", "text", true],
      ["amount", "Amount claimed (PKR)", "num", true],
      ["claim_date", "Claim date", "date", true],
      ["status", "Status", "sel", true, ["Submitted", "Approved", "Rejected"]]
    ]});

  M({ key: "discharge_summaries", title: "Discharge summaries", group: "clinical", icon: "file",
    fields: [
      ["patient", "Patient", "text", true],
      ["doctor", "Doctor", "text", true],
      ["admit_date", "Admit date", "date", true],
      ["discharge_date", "Discharge date", "date", true],
      ["summary", "Summary", "textarea", true]
    ]});

  M({ key: "bills", title: "Bills", group: "finance", icon: "money", cancelable: true,
    fields: [
      ["patient", "Patient", "text", true],
      ["bill_date", "Bill date", "date", true],
      ["charges", "Charges", "charges", true],
      ["total", "Total (PKR)", "num", false],
      ["status", "Status", "sel", true, ["Unpaid", "Paid", "Cancelled"]]
    ]});

  M({ key: "payments", title: "Payments", group: "finance", icon: "card", cancelable: true,
    fields: [
      ["patient", "Patient", "text", true],
      ["bill", "Against bill no.", "text", true],
      ["amount", "Amount (PKR)", "num", true],
      ["method", "Method", "sel", true, ["Cash", "Card", "Bank transfer", "Insurance"]],
      ["receipt_no", "Receipt no.", "text", true],
      ["pay_date", "Payment date", "date", true],
      ["status", "Status", "sel", true, ["Paid", "Reversed"]]
    ]});

  M({ key: "birth_death", title: "Birth & death records", group: "ops", icon: "baby", cancelable: true,
    fields: [
      ["record_type", "Record type", "sel", true, ["Birth", "Death"]],
      ["person_name", "Person name", "text", true],
      ["date", "Date", "date", true],
      ["time", "Time", "time", false],
      ["guardian", "Parent / next of kin", "text", false],
      ["notes", "Notes", "textarea", false]
    ]});

  M({ key: "users", title: "Users & roles", group: "ops", icon: "shield",
    fields: [
      ["name", "Full name", "text", true],
      ["username", "Username", "text", true],
      ["role", "Role", "sel", true, ["Admin", "Doctor", "Nurse", "Lab staff", "Pharmacist", "Cashier", "Patient"]],
      ["status", "Status", "sel", true, ["Active", "Disabled"]]
    ]});

  M({ key: "branches", title: "Branches", group: "ops", icon: "building",
    fields: [
      ["name", "Branch name", "text", true],
      ["city", "City", "text", true],
      ["phone", "Phone", "tel", false],
      ["address", "Address", "text", false]
    ]});

  M({ key: "settings", title: "Settings", group: "ops", icon: "gear",
    fields: [
      ["setting_key", "Setting", "text", true],
      ["value", "Value", "text", true]
    ]});

  M({ key: "notifications", title: "Notifications", group: "ops", icon: "bell",
    fields: [
      ["title", "Title", "text", true],
      ["message", "Message", "textarea", true],
      ["date", "Date", "date", true],
      ["audience", "Audience", "sel", true, ["All", "Doctors", "Nurses", "Patients"]]
    ]});

  M({ key: "audit_log", title: "Audit log", group: "ops", icon: "file", readOnly: true,
    fields: [
      ["ts", "When", "text", false],
      ["user", "User", "text", false],
      ["action", "Action", "text", false],
      ["module", "Module", "text", false],
      ["detail", "Detail", "text", false]
    ]});

  M({ key: "contact_messages", title: "Contact messages", group: "ops", icon: "user",
    fields: [
      ["name", "From", "text", true],
      ["email", "Email", "email", true],
      ["message", "Message", "textarea", true],
      ["received", "Received", "date", true],
      ["status", "Status", "sel", true, ["New", "Handled"]]
    ]});

  M({ key: "tenants", title: "Tenants", group: "saas", icon: "building",
    fields: [
      ["name", "Hospital name", "text", true],
      ["owner", "Owner", "text", true],
      ["email", "Email", "email", true],
      ["plan", "Plan", "text", true],
      ["status", "Status", "sel", true, ["Trial", "Active", "Cancelled"]]
    ]});

  M({ key: "plans", title: "Plans", group: "saas", icon: "star",
    fields: [
      ["name", "Plan name", "text", true],
      ["price", "Monthly price (PKR)", "num", true],
      ["max_users", "Max users", "num", true],
      ["features", "Features", "textarea", false]
    ]});

  M({ key: "subscriptions", title: "Subscriptions", group: "saas", icon: "activity", cancelable: true,
    fields: [
      ["tenant", "Tenant", "text", true],
      ["plan", "Plan", "text", true],
      ["start_date", "Start date", "date", true],
      ["end_date", "End date", "date", true],
      ["status", "Status", "sel", true, ["Active", "Cancelled", "Expired"]]
    ]});

  M({ key: "subscription_payments", title: "Subscription payments", group: "saas", icon: "card", cancelable: true,
    fields: [
      ["tenant", "Tenant", "text", true],
      ["amount", "Amount (PKR)", "num", true],
      ["pay_date", "Payment date", "date", true],
      ["method", "Method", "sel", true, ["Card", "Bank", "JazzCash"]],
      ["reference", "Reference no.", "text", true],
      ["status", "Status", "sel", true, ["Paid", "Reversed"]]
    ]});

  /* Which modules each demo role may open. Admin and super admin see everything. */
  window.ROLE_MODS = {
    admin: null,
    superadmin: null,
    doctor: ["patients", "appointments", "opd_visits", "admissions", "nursing_notes", "operation_theatre", "lab_tests", "radiology", "discharge_summaries", "wards", "beds"],
    nurse: ["patients", "admissions", "wards", "beds", "nursing_notes", "appointments"],
    "lab staff": ["lab_tests", "radiology", "blood_bank"],
    pharmacist: ["pharmacy_stock", "blood_bank"],
    cashier: ["bills", "payments", "insurance_claims", "patients"],
    patient: ["appointments", "bills", "payments"]
  };
})();