/* Realistic sample data. Each row's values follow the module's field order exactly. */
window.SEED = {
  patients: [
    ["Ahmed Raza", 34, "Male", "0300-1122334", "12 Model Town, Lahore", "A+", "2025-01-08"],
    ["Fatima Noor", 27, "Female", "0321-5566778", "45 Gulberg III, Lahore", "O+", "2025-01-11"],
    ["Bilal Khan", 61, "Male", "0333-4455667", "8 Satellite Town, Rawalpindi", "B+", "2025-01-15"],
    ["Ayesha Siddiqui", 45, "Female", "0345-7788990", "23 Clifton Block 5, Karachi", "AB+", "2025-01-19"]
  ],
  doctors: [
    ["Dr. Sana Mirza", "Cardiology", "Cardiology", "0301-2223344", 2500, "Available"],
    ["Dr. Omar Farooq", "Orthopedics", "Orthopedics", "0302-3334455", 2000, "Available"],
    ["Dr. Hina Aslam", "General Medicine", "General Medicine", "0303-4445566", 1500, "On leave"]
  ],
  staff: [
    ["Nadia Iqbal", "Nurse", "ICU", "0304-1112223", "Morning"],
    ["Kamran Ali", "Technician", "Laboratory", "0305-2223334", "Evening"],
    ["Rukhsana Bibi", "Nurse", "General Ward", "0306-3334445", "Night"]
  ],
  departments: [
    ["Cardiology", "Dr. Sana Mirza", "Block A, Floor 2", "042-111222333"],
    ["Orthopedics", "Dr. Omar Farooq", "Block B, Floor 1", "042-111222334"],
    ["Emergency", "Dr. Hina Aslam", "Block C, Ground", "042-111222335"]
  ],
  opd_visits: [
    ["Ahmed Raza", "Dr. Sana Mirza", "2025-01-20", 1, "Chest pain on exertion", 2500, "Completed"],
    ["Fatima Noor", "Dr. Omar Farooq", "2025-01-20", 2, "Knee pain after fall", 2000, "In consultation"],
    ["Bilal Khan", "Dr. Sana Mirza", "2025-01-21", 3, "Follow-up, blood pressure", 2500, "Waiting"]
  ],
  emergency: [
    ["Usman Tariq", "Road traffic accident", "2025-01-20", "21:45", "Critical", "In treatment"],
    ["Zainab Ali", "High fever, dehydration", "2025-01-21", "02:10", "Serious", "Stable"]
  ],
  appointments: [
    ["Ahmed Raza", "Dr. Sana Mirza", "2025-01-25", "10:30", "Scheduled"],
    ["Ayesha Siddiqui", "Dr. Omar Farooq", "2025-01-26", "12:00", "Scheduled"],
    ["Fatima Noor", "Dr. Sana Mirza", "2025-01-22", "09:00", "Completed"]
  ],
  wards: [
    ["General Ward A", "General", 1, 20],
    ["ICU", "ICU", 2, 8],
    ["Private Rooms", "Private", 3, 12]
  ],
  beds: [
    ["General Ward A", "A-01", "Occupied", "Ahmed Raza"],
    ["General Ward A", "A-02", "Free", ""],
    ["ICU", "ICU-01", "Occupied", "Usman Tariq"],
    ["ICU", "ICU-02", "Free", ""],
    ["Private Rooms", "P-01", "Maintenance", ""]
  ],
  admissions: [
    ["Ahmed Raza", "Dr. Sana Mirza", "General Ward A", "A-01", "2025-01-18", "Chest pain, suspected angina", "Active"]
  ],
  nursing_notes: [
    ["Ahmed Raza", "Nadia Iqbal", "2025-01-20", "08:00", "Blood pressure 130/85. Patient rested well, no chest pain overnight."],
    ["Usman Tariq", "Rukhsana Bibi", "2025-01-21", "06:00", "Conscious after transfer from Emergency. IV fluids continuing."]
  ],
  operation_theatre: [
    ["Bilal Khan", "Dr. Omar Farooq", "Knee arthroscopy", "OT-2", "2025-01-27", "09:00", "Scheduled"]
  ],
  lab_tests: [
    ["Ahmed Raza", "CBC (complete blood count)", "Blood", "2025-01-19", "Hemoglobin 13.2 g/dL, WBC within range.", "Completed"],
    ["Fatima Noor", "Serum uric acid", "Blood", "2025-01-21", "", "Pending"]
  ],
  radiology: [
    ["Bilal Khan", "X-ray", "2025-01-20", "Mild joint space narrowing, right knee.", "Completed"],
    ["Ahmed Raza", "CT scan", "2025-01-21", "", "Pending"]
  ],
  pharmacy_stock: [
    ["Paracetamol 500mg", "Tablet", "B-2401", "2026-08-31", 500, 3],
    ["Amoxicillin 250mg", "Capsule", "B-2402", "2026-05-31", 15, 8],
    ["Normal saline 500ml", "Consumable", "B-2403", "2027-01-31", 120, 90]
  ],
  blood_bank: [
    ["A+", 6, "Hassan M.", "2025-01-10", "2025-04-10"],
    ["O+", 2, "Sara W.", "2025-01-14", "2025-04-14"],
    ["B+", 0, "", "", ""]
  ],
  ambulance: [
    ["LEA-2341", "Rashid M.", "0307-1112223", "Available"],
    ["LEA-87 12", "Sajid H.", "0307-2223334", "On duty"]
  ],
  insurance_claims: [
    ["Ayesha Siddiqui", "State Life Insurance", "SL-88231", 45000, "2025-01-18", "Submitted"],
    ["Ahmed Raza", "Jubilee Health", "JH-10442", 80000, "2025-01-15", "Approved"]
  ],
  discharge_summaries: [
    ["Fatima Noor", "Dr. Omar Farooq", "2025-01-11", "2025-01-14", "Soft tissue injury right knee. Analgesia continued, review in OPD after 2 weeks."]
  ],
  bills: [
    ["Ahmed Raza", "2025-01-19", [{ d: "Room charges (2 nights)", q: 2, a: 4000 }, { d: "Consultation", q: 1, a: 2500 }, { d: "CBC test", q: 1, a: 1200 }], 11700, "Unpaid"],
    ["Fatima Noor", "2025-01-14", [{ d: "OPD consultation", q: 1, a: 2000 }, { d: "X-ray", q: 1, a: 1800 }], 3800, "Paid"]
  ],
  payments: [
    ["Fatima Noor", "INV-0002", 3800, "Card", "RC-0001", "2025-01-14", "Paid"]
  ],
  birth_death: [
    ["Birth", "Baby girl of Sana K.", "2025-01-16", "03:22", "Sana K. / Imran A.", "Normal delivery, 3.1 kg, mother and child stable."]
  ],
  users: [
    ["System Admin", "admin", "Admin", "Active"],
    ["Dr. Sana Mirza", "sana.m", "Doctor", "Active"],
    ["Nadia Iqbal", "nadia.i", "Nurse", "Active"],
    ["Kamran Ali", "kamran.a", "Lab staff", "Active"]
  ],
  branches: [
    ["Meridian Health Lahore", "Lahore", "042-111222333", "12 Canal Road, Lahore"],
    ["Meridian Health Karachi", "Karachi", "021-111222334", "4 Shahrah-e-Faisal, Karachi"]
  ],
  settings: [
    ["Hospital name", "Meridian Health"],
    ["Currency", "PKR"],
    ["Billing tax rate (%)", "5"]
  ],
  notifications: [
    ["Blood drive on Friday", "Blood bank needs O+ and B+ donors. Camp runs 9am to 3pm in the main hall.", "2025-01-22", "All"]
  ],
  audit_log: [],
  contact_messages: [
    ["Sobia Anwar", "sobia@example.com", "Do you offer tele-consultations for overseas patients?", "2025-01-19", "New"]
  ],
  tenants: [
    ["Meridian Health Lahore", "Imran Sheikh", "imran@meridianhealth.pk", "Standard", "Active"],
    ["City Care Hospital", "Rabia Malik", "rabia@citycare.pk", "Trial", "Trial"]
  ],
  plans: [
    ["Standard", 6000, 25, "All 32 modules, 3 branches, email support"],
    ["Enterprise", 15000, 200, "Unlimited branches, priority support, custom reports"]
  ],
  subscriptions: [
    ["Meridian Health Lahore", "Standard", "2025-01-01", "2025-01-31", "Active"]
  ],
  subscription_payments: [
    ["Meridian Health Lahore", 6000, "2025-01-01", "Card", "SP-1001", "Paid"]
  ]
};