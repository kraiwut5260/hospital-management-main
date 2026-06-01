// ============================================================
// HOSPITAL MANAGEMENT SYSTEM — Mock Data Store
// Clinical Precision Design System
// ============================================================

export type Department =
  | "Cardiology"
  | "Neurology"
  | "Pediatrics"
  | "Emergency"
  | "Orthopedics"
  | "Oncology"
  | "Radiology"
  | "Surgery"
  | "ICU"
  | "Administration";

export type EmployeeRole =
  | "Doctor"
  | "Nurse"
  | "Surgeon"
  | "Radiologist"
  | "Pharmacist"
  | "Administrator"
  | "Lab Technician"
  | "Receptionist";

export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole;
  department: Department;
  email: string;
  phone: string;
  status: EmployeeStatus;
  joinDate: string;
  shift: "Morning" | "Evening" | "Night";
  salary: number;
  avatar?: string;
  specialization?: string;
  licenseNumber?: string;
}

export type PatientStatus = "Admitted" | "Outpatient" | "Discharged" | "Critical" | "Under Observation";
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  bloodType: BloodType;
  status: PatientStatus;
  department: Department;
  admitDate: string;
  dischargeDate?: string;
  doctor: string;
  diagnosis: string;
  room: string;
  phone: string;
  emergencyContact: string;
  insurance: string;
  allergies: string[];
  notes?: string;
}

export type RightsCategory =
  | "Privacy & Confidentiality"
  | "Informed Consent"
  | "Access to Records"
  | "Non-Discrimination"
  | "Complaint & Grievance"
  | "Treatment Refusal";

export type RightsStatus = "Compliant" | "Under Review" | "Violation" | "Resolved";

export interface PatientRight {
  id: string;
  patientId: string;
  patientName: string;
  category: RightsCategory;
  description: string;
  status: RightsStatus;
  reportedDate: string;
  resolvedDate?: string;
  assignedTo: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  notes?: string;
}

// ─── EMPLOYEES ────────────────────────────────────────────────
export const employees: Employee[] = [
  {
    id: "EMP-001",
    name: "Dr. Sarah Mitchell",
    role: "Doctor",
    department: "Cardiology",
    email: "s.mitchell@hospital.org",
    phone: "+1 (555) 201-4432",
    status: "Active",
    joinDate: "2019-03-15",
    shift: "Morning",
    salary: 185000,
    specialization: "Interventional Cardiology",
    licenseNumber: "MD-CA-44821",
  },
  {
    id: "EMP-002",
    name: "Dr. James Okafor",
    role: "Surgeon",
    department: "Surgery",
    email: "j.okafor@hospital.org",
    phone: "+1 (555) 202-8871",
    status: "Active",
    joinDate: "2017-07-01",
    shift: "Morning",
    salary: 220000,
    specialization: "General Surgery",
    licenseNumber: "MD-CA-38201",
  },
  {
    id: "EMP-003",
    name: "Nurse Emily Chen",
    role: "Nurse",
    department: "ICU",
    email: "e.chen@hospital.org",
    phone: "+1 (555) 203-5512",
    status: "Active",
    joinDate: "2021-01-10",
    shift: "Night",
    salary: 78000,
    specialization: "Critical Care",
    licenseNumber: "RN-CA-99012",
  },
  {
    id: "EMP-004",
    name: "Dr. Priya Sharma",
    role: "Doctor",
    department: "Neurology",
    email: "p.sharma@hospital.org",
    phone: "+1 (555) 204-3310",
    status: "Active",
    joinDate: "2020-05-20",
    shift: "Morning",
    salary: 175000,
    specialization: "Stroke Neurology",
    licenseNumber: "MD-CA-51234",
  },
  {
    id: "EMP-005",
    name: "Nurse Marcus Williams",
    role: "Nurse",
    department: "Emergency",
    email: "m.williams@hospital.org",
    phone: "+1 (555) 205-7743",
    status: "On Leave",
    joinDate: "2018-11-05",
    shift: "Evening",
    salary: 82000,
    specialization: "Emergency Care",
    licenseNumber: "RN-CA-77543",
  },
  {
    id: "EMP-006",
    name: "Dr. Aisha Patel",
    role: "Radiologist",
    department: "Radiology",
    email: "a.patel@hospital.org",
    phone: "+1 (555) 206-9921",
    status: "Active",
    joinDate: "2016-08-14",
    shift: "Morning",
    salary: 195000,
    specialization: "MRI & CT Imaging",
    licenseNumber: "MD-CA-29871",
  },
  {
    id: "EMP-007",
    name: "Thomas Reed",
    role: "Pharmacist",
    department: "Administration",
    email: "t.reed@hospital.org",
    phone: "+1 (555) 207-4456",
    status: "Active",
    joinDate: "2022-03-01",
    shift: "Morning",
    salary: 95000,
    specialization: "Clinical Pharmacy",
    licenseNumber: "RPh-CA-11234",
  },
  {
    id: "EMP-008",
    name: "Dr. Linda Nguyen",
    role: "Doctor",
    department: "Pediatrics",
    email: "l.nguyen@hospital.org",
    phone: "+1 (555) 208-6634",
    status: "Active",
    joinDate: "2015-09-22",
    shift: "Morning",
    salary: 168000,
    specialization: "Pediatric Oncology",
    licenseNumber: "MD-CA-18823",
  },
  {
    id: "EMP-009",
    name: "Nurse Sofia Ramirez",
    role: "Nurse",
    department: "Cardiology",
    email: "s.ramirez@hospital.org",
    phone: "+1 (555) 209-2287",
    status: "Active",
    joinDate: "2023-02-14",
    shift: "Evening",
    salary: 74000,
    specialization: "Cardiac Care",
    licenseNumber: "RN-CA-88901",
  },
  {
    id: "EMP-010",
    name: "Dr. Kevin Park",
    role: "Doctor",
    department: "Orthopedics",
    email: "k.park@hospital.org",
    phone: "+1 (555) 210-5543",
    status: "Inactive",
    joinDate: "2014-04-30",
    shift: "Morning",
    salary: 192000,
    specialization: "Joint Replacement",
    licenseNumber: "MD-CA-12345",
  },
  {
    id: "EMP-011",
    name: "Rachel Torres",
    role: "Administrator",
    department: "Administration",
    email: "r.torres@hospital.org",
    phone: "+1 (555) 211-8823",
    status: "Active",
    joinDate: "2020-07-15",
    shift: "Morning",
    salary: 65000,
  },
  {
    id: "EMP-012",
    name: "Nurse David Kim",
    role: "Nurse",
    department: "Surgery",
    email: "d.kim@hospital.org",
    phone: "+1 (555) 212-3341",
    status: "Active",
    joinDate: "2019-10-01",
    shift: "Night",
    salary: 79000,
    specialization: "Surgical Nursing",
    licenseNumber: "RN-CA-66712",
  },
];

// ─── PATIENTS ─────────────────────────────────────────────────
export const patients: Patient[] = [
  {
    id: "PAT-001",
    name: "Robert Johnson",
    age: 67,
    gender: "Male",
    bloodType: "A+",
    status: "Admitted",
    department: "Cardiology",
    admitDate: "2026-05-10",
    doctor: "Dr. Sarah Mitchell",
    diagnosis: "Acute Myocardial Infarction",
    room: "CCU-204",
    phone: "+1 (555) 301-4421",
    emergencyContact: "Mary Johnson — +1 (555) 301-4422",
    insurance: "BlueCross Premium",
    allergies: ["Penicillin", "Aspirin"],
    notes: "Patient requires continuous cardiac monitoring.",
  },
  {
    id: "PAT-002",
    name: "Maria Garcia",
    age: 45,
    gender: "Female",
    bloodType: "O-",
    status: "Outpatient",
    department: "Neurology",
    admitDate: "2026-05-12",
    doctor: "Dr. Priya Sharma",
    diagnosis: "Migraine with Aura",
    room: "OPD-12",
    phone: "+1 (555) 302-8812",
    emergencyContact: "Carlos Garcia — +1 (555) 302-8813",
    insurance: "Aetna Standard",
    allergies: [],
  },
  {
    id: "PAT-003",
    name: "James Wilson",
    age: 52,
    gender: "Male",
    bloodType: "B+",
    status: "Critical",
    department: "ICU",
    admitDate: "2026-05-13",
    doctor: "Dr. James Okafor",
    diagnosis: "Septic Shock",
    room: "ICU-01",
    phone: "+1 (555) 303-5521",
    emergencyContact: "Susan Wilson — +1 (555) 303-5522",
    insurance: "Medicare",
    allergies: ["Sulfa drugs"],
    notes: "Critical condition — hourly vitals required.",
  },
  {
    id: "PAT-004",
    name: "Emily Thompson",
    age: 8,
    gender: "Female",
    bloodType: "AB+",
    status: "Admitted",
    department: "Pediatrics",
    admitDate: "2026-05-11",
    doctor: "Dr. Linda Nguyen",
    diagnosis: "Acute Leukemia",
    room: "PED-305",
    phone: "+1 (555) 304-7712",
    emergencyContact: "John Thompson — +1 (555) 304-7713",
    insurance: "Cigna Family",
    allergies: ["Latex"],
    notes: "Chemotherapy cycle 3 in progress.",
  },
  {
    id: "PAT-005",
    name: "David Chen",
    age: 38,
    gender: "Male",
    bloodType: "O+",
    status: "Under Observation",
    department: "Emergency",
    admitDate: "2026-05-14",
    doctor: "Dr. Sarah Mitchell",
    diagnosis: "Chest Pain — Rule out ACS",
    room: "OBS-108",
    phone: "+1 (555) 305-9934",
    emergencyContact: "Lisa Chen — +1 (555) 305-9935",
    insurance: "United Health",
    allergies: [],
  },
  {
    id: "PAT-006",
    name: "Patricia Brown",
    age: 71,
    gender: "Female",
    bloodType: "A-",
    status: "Discharged",
    department: "Orthopedics",
    admitDate: "2026-05-05",
    dischargeDate: "2026-05-13",
    doctor: "Dr. Kevin Park",
    diagnosis: "Hip Replacement Surgery",
    room: "ORTHO-210",
    phone: "+1 (555) 306-2241",
    emergencyContact: "Michael Brown — +1 (555) 306-2242",
    insurance: "Medicare Advantage",
    allergies: ["Codeine"],
  },
  {
    id: "PAT-007",
    name: "Ahmed Hassan",
    age: 29,
    gender: "Male",
    bloodType: "B-",
    status: "Outpatient",
    department: "Radiology",
    admitDate: "2026-05-15",
    doctor: "Dr. Aisha Patel",
    diagnosis: "Suspected Pulmonary Embolism",
    room: "RAD-OPD",
    phone: "+1 (555) 307-6612",
    emergencyContact: "Fatima Hassan — +1 (555) 307-6613",
    insurance: "Humana",
    allergies: ["Iodine contrast"],
    notes: "CT-PA scheduled for today.",
  },
  {
    id: "PAT-008",
    name: "Susan Martinez",
    age: 55,
    gender: "Female",
    bloodType: "AB-",
    status: "Admitted",
    department: "Oncology",
    admitDate: "2026-05-08",
    doctor: "Dr. Linda Nguyen",
    diagnosis: "Breast Cancer Stage III",
    room: "ONC-401",
    phone: "+1 (555) 308-4423",
    emergencyContact: "Carlos Martinez — +1 (555) 308-4424",
    insurance: "BlueCross Standard",
    allergies: [],
    notes: "Radiation therapy ongoing.",
  },
];

// ─── PATIENT RIGHTS ───────────────────────────────────────────
export const patientRights: PatientRight[] = [
  {
    id: "RGT-001",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    category: "Informed Consent",
    description: "Patient was not fully informed about the risks of the cardiac catheterization procedure before signing consent.",
    status: "Under Review",
    reportedDate: "2026-05-11",
    assignedTo: "Dr. Sarah Mitchell",
    priority: "High",
    notes: "Patient's family has raised concerns. Ethics committee notified.",
  },
  {
    id: "RGT-002",
    patientId: "PAT-003",
    patientName: "James Wilson",
    category: "Privacy & Confidentiality",
    description: "Medical records were accessed by unauthorized personnel in the ICU.",
    status: "Violation",
    reportedDate: "2026-05-13",
    assignedTo: "Rachel Torres",
    priority: "Critical",
    notes: "Security audit initiated. Access logs under review.",
  },
  {
    id: "RGT-003",
    patientId: "PAT-006",
    patientName: "Patricia Brown",
    category: "Complaint & Grievance",
    description: "Patient filed a complaint regarding inadequate pain management post-surgery.",
    status: "Resolved",
    reportedDate: "2026-05-08",
    resolvedDate: "2026-05-12",
    assignedTo: "Dr. Kevin Park",
    priority: "Medium",
    notes: "Pain management protocol updated. Patient satisfied with resolution.",
  },
  {
    id: "RGT-004",
    patientId: "PAT-004",
    patientName: "Emily Thompson",
    category: "Access to Records",
    description: "Parents requested complete medical records for their child but access was denied without proper justification.",
    status: "Resolved",
    reportedDate: "2026-05-10",
    resolvedDate: "2026-05-11",
    assignedTo: "Rachel Torres",
    priority: "High",
    notes: "Records provided after identity verification. Process improved.",
  },
  {
    id: "RGT-005",
    patientId: "PAT-007",
    patientName: "Ahmed Hassan",
    category: "Non-Discrimination",
    description: "Patient reported feeling discriminated against based on ethnicity during triage.",
    status: "Under Review",
    reportedDate: "2026-05-15",
    assignedTo: "Rachel Torres",
    priority: "Critical",
    notes: "Investigation opened. Staff interviews scheduled.",
  },
  {
    id: "RGT-006",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    category: "Treatment Refusal",
    description: "Patient refused recommended MRI scan. Informed refusal documented.",
    status: "Compliant",
    reportedDate: "2026-05-12",
    assignedTo: "Dr. Priya Sharma",
    priority: "Low",
    notes: "Patient's right to refuse treatment respected and documented.",
  },
  {
    id: "RGT-007",
    patientId: "PAT-008",
    patientName: "Susan Martinez",
    category: "Informed Consent",
    description: "Consent form for radiation therapy was not translated to patient's primary language (Spanish).",
    status: "Resolved",
    reportedDate: "2026-05-09",
    resolvedDate: "2026-05-10",
    assignedTo: "Rachel Torres",
    priority: "High",
    notes: "Translated consent obtained. Language services policy updated.",
  },
];

// ─── DASHBOARD STATS ──────────────────────────────────────────
export const dashboardStats = {
  totalEmployees: employees.length,
  activeEmployees: employees.filter((e) => e.status === "Active").length,
  totalPatients: patients.length,
  admittedPatients: patients.filter((p) => p.status === "Admitted" || p.status === "Critical").length,
  criticalPatients: patients.filter((p) => p.status === "Critical").length,
  openRightsIssues: patientRights.filter((r) => r.status === "Under Review" || r.status === "Violation").length,
  resolvedRights: patientRights.filter((r) => r.status === "Resolved").length,
  departments: 10,
};

// ─── HELPERS ──────────────────────────────────────────────────
export const departmentColors: Record<Department, string> = {
  Cardiology: "bg-red-100 text-red-700",
  Neurology: "bg-purple-100 text-purple-700",
  Pediatrics: "bg-pink-100 text-pink-700",
  Emergency: "bg-orange-100 text-orange-700",
  Orthopedics: "bg-amber-100 text-amber-700",
  Oncology: "bg-rose-100 text-rose-700",
  Radiology: "bg-indigo-100 text-indigo-700",
  Surgery: "bg-teal-100 text-teal-700",
  ICU: "bg-red-100 text-red-800",
  Administration: "bg-slate-100 text-slate-700",
};

export const statusColors: Record<PatientStatus, string> = {
  Admitted: "bg-blue-100 text-blue-700",
  Outpatient: "bg-green-100 text-green-700",
  Discharged: "bg-slate-100 text-slate-600",
  Critical: "bg-red-100 text-red-700",
  "Under Observation": "bg-amber-100 text-amber-700",
};

export const employeeStatusColors: Record<EmployeeStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  "On Leave": "bg-amber-100 text-amber-700",
  Inactive: "bg-slate-100 text-slate-500",
};

export const rightsStatusColors: Record<RightsStatus, string> = {
  Compliant: "bg-emerald-100 text-emerald-700",
  "Under Review": "bg-amber-100 text-amber-700",
  Violation: "bg-red-100 text-red-700",
  Resolved: "bg-slate-100 text-slate-600",
};

export const priorityColors: Record<string, string> = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-blue-100 text-blue-700",
  High: "bg-amber-100 text-amber-700",
  Critical: "bg-red-100 text-red-700",
};


// ─── MEDICAL RECORDS ──────────────────────────────────────────
export type RecordType = "Lab Result" | "Imaging" | "Vital Signs" | "Consultation" | "Discharge Summary" | "Pathology";

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  recordType: RecordType;
  title: string;
  description: string;
  createdBy: string;
  createdDate: string;
  department: Department;
  findings?: string;
  recommendations?: string;
  attachmentUrl?: string;
  status: "Draft" | "Completed" | "Reviewed";
}

export const medicalRecords: MedicalRecord[] = [
  {
    id: "REC-001",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    recordType: "Lab Result",
    title: "Blood Work - Cardiac Panel",
    description: "Comprehensive cardiac biomarkers and enzyme levels",
    createdBy: "Dr. Sarah Mitchell",
    createdDate: "2026-05-14",
    department: "Cardiology",
    findings: "Elevated troponin levels (0.45 ng/mL), BNP elevated at 450 pg/mL",
    recommendations: "Continue cardiac monitoring, repeat labs in 6 hours",
    status: "Reviewed",
  },
  {
    id: "REC-002",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    recordType: "Imaging",
    title: "Coronary Angiography",
    description: "Diagnostic catheterization with angiographic imaging",
    createdBy: "Dr. Aisha Patel",
    createdDate: "2026-05-13",
    department: "Radiology",
    findings: "Critical stenosis in LAD (left anterior descending), 95% blockage",
    recommendations: "Stent placement recommended, cardiothoracic surgery consult",
    status: "Reviewed",
  },
  {
    id: "REC-003",
    patientId: "PAT-004",
    patientName: "Emily Thompson",
    recordType: "Lab Result",
    title: "Complete Blood Count (CBC)",
    description: "Pediatric hematology panel",
    createdBy: "Lab Technician",
    createdDate: "2026-05-14",
    department: "Pediatrics",
    findings: "WBC 2.1 K/uL (low), Hemoglobin 7.2 g/dL (low), Platelets 45 K/uL (low)",
    recommendations: "Chemotherapy cycle 3 ongoing, monitor for infections",
    status: "Completed",
  },
  {
    id: "REC-004",
    patientId: "PAT-006",
    patientName: "Patricia Brown",
    recordType: "Discharge Summary",
    title: "Post-Operative Discharge Summary",
    description: "Hip replacement surgery outcome and discharge instructions",
    createdBy: "Dr. Kevin Park",
    createdDate: "2026-05-13",
    department: "Orthopedics",
    findings: "Successful total hip arthroplasty, no intraoperative complications",
    recommendations: "Physical therapy 3x/week, weight bearing as tolerated, follow-up in 2 weeks",
    status: "Reviewed",
  },
  {
    id: "REC-005",
    patientId: "PAT-003",
    patientName: "James Wilson",
    recordType: "Vital Signs",
    title: "ICU Vital Signs Monitoring",
    description: "Continuous hemodynamic monitoring in ICU",
    createdBy: "Nurse Emily Chen",
    createdDate: "2026-05-15",
    department: "ICU",
    findings: "BP 88/52 (hypotensive), HR 118 (tachycardic), Temp 39.2°C (fever)",
    recommendations: "Vasopressor support, aggressive fluid resuscitation, broad-spectrum antibiotics",
    status: "Completed",
  },
];

// ─── MEDICATIONS ──────────────────────────────────────────────
export type MedicationStatus = "Prescribed" | "Dispensed" | "Administered" | "Completed" | "Discontinued";

export interface Medication {
  id: string;
  patientId: string;
  patientName: string;
  drugName: string;
  dosage: string;
  frequency: string;
  route: "Oral" | "IV" | "IM" | "Topical" | "Inhalation" | "Rectal";
  prescribedBy: string;
  prescribedDate: string;
  startDate: string;
  endDate?: string;
  status: MedicationStatus;
  indication: string;
  sideEffects?: string;
  dispensedBy?: string;
  dispensedDate?: string;
  notes?: string;
}

export const medications: Medication[] = [
  {
    id: "MED-001",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    drugName: "Aspirin",
    dosage: "325 mg",
    frequency: "Once daily",
    route: "Oral",
    prescribedBy: "Dr. Sarah Mitchell",
    prescribedDate: "2026-05-10",
    startDate: "2026-05-10",
    status: "Administered",
    indication: "Acute myocardial infarction, antiplatelet therapy",
    sideEffects: "Gastrointestinal upset, bleeding risk",
    dispensedBy: "Thomas Reed",
    dispensedDate: "2026-05-10",
    notes: "Patient has allergy to aspirin - CONTRAINDICATED. Use alternative antiplatelet.",
  },
  {
    id: "MED-002",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    drugName: "Heparin",
    dosage: "5000 units",
    frequency: "Every 6 hours",
    route: "IV",
    prescribedBy: "Dr. Sarah Mitchell",
    prescribedDate: "2026-05-10",
    startDate: "2026-05-10",
    status: "Administered",
    indication: "Anticoagulation post-MI",
    sideEffects: "Bleeding, thrombocytopenia",
    dispensedBy: "Thomas Reed",
    dispensedDate: "2026-05-10",
  },
  {
    id: "MED-003",
    patientId: "PAT-003",
    patientName: "James Wilson",
    drugName: "Ceftriaxone",
    dosage: "2 grams",
    frequency: "Every 12 hours",
    route: "IV",
    prescribedBy: "Dr. James Okafor",
    prescribedDate: "2026-05-13",
    startDate: "2026-05-13",
    status: "Administered",
    indication: "Septic shock, broad-spectrum antibiotic",
    dispensedBy: "Thomas Reed",
    dispensedDate: "2026-05-13",
  },
  {
    id: "MED-004",
    patientId: "PAT-004",
    patientName: "Emily Thompson",
    drugName: "Methotrexate",
    dosage: "12 mg/m²",
    frequency: "Weekly",
    route: "IV",
    prescribedBy: "Dr. Linda Nguyen",
    prescribedDate: "2026-04-15",
    startDate: "2026-04-15",
    status: "Administered",
    indication: "Acute Leukemia, chemotherapy",
    sideEffects: "Nausea, hair loss, bone marrow suppression",
    dispensedBy: "Thomas Reed",
    dispensedDate: "2026-04-15",
    notes: "Cycle 3 in progress, monitor CBC closely",
  },
  {
    id: "MED-005",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    drugName: "Sumatriptan",
    dosage: "50 mg",
    frequency: "As needed",
    route: "Oral",
    prescribedBy: "Dr. Priya Sharma",
    prescribedDate: "2026-05-12",
    startDate: "2026-05-12",
    status: "Dispensed",
    indication: "Migraine with aura",
    sideEffects: "Dizziness, chest tightness",
    dispensedBy: "Thomas Reed",
    dispensedDate: "2026-05-12",
  },
];

// ─── TREATMENT PLANS ──────────────────────────────────────────
export type TreatmentStatus = "Active" | "On Hold" | "Completed" | "Discontinued";

export interface TreatmentPlan {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  diagnosis: string;
  objectives: string[];
  interventions: string[];
  medications: string[];
  procedures?: string[];
  startDate: string;
  expectedEndDate: string;
  actualEndDate?: string;
  status: TreatmentStatus;
  progressNotes?: string;
  outcomes?: string;
  department: Department;
}

export const treatmentPlans: TreatmentPlan[] = [
  {
    id: "TP-001",
    patientId: "PAT-001",
    patientName: "Robert Johnson",
    doctorId: "EMP-001",
    doctorName: "Dr. Sarah Mitchell",
    diagnosis: "Acute Myocardial Infarction (STEMI)",
    objectives: [
      "Restore coronary blood flow",
      "Minimize myocardial damage",
      "Prevent complications",
      "Stabilize cardiac function",
    ],
    interventions: [
      "Cardiac catheterization with stent placement",
      "Continuous cardiac monitoring",
      "Echocardiography assessment",
      "Cardiac rehabilitation referral",
    ],
    medications: ["Aspirin", "Heparin", "Atorvastatin", "Lisinopril"],
    procedures: ["Coronary angiography", "Stent placement"],
    startDate: "2026-05-10",
    expectedEndDate: "2026-05-24",
    status: "Active",
    progressNotes: "Patient stable post-intervention, troponin levels trending down",
    department: "Cardiology",
  },
  {
    id: "TP-002",
    patientId: "PAT-004",
    patientName: "Emily Thompson",
    doctorId: "EMP-008",
    doctorName: "Dr. Linda Nguyen",
    diagnosis: "Acute Leukemia (ALL) Stage III",
    objectives: [
      "Achieve complete remission",
      "Minimize treatment toxicity",
      "Maintain quality of life",
      "Plan for long-term follow-up",
    ],
    interventions: [
      "Intensive chemotherapy (AALL protocol)",
      "Supportive care (transfusions, antibiotics)",
      "Psychosocial support",
      "Nutritional support",
    ],
    medications: ["Methotrexate", "Daunorubicin", "Vincristine", "Prednisone"],
    procedures: ["Bone marrow biopsy", "Lumbar puncture"],
    startDate: "2026-04-15",
    expectedEndDate: "2026-10-15",
    status: "Active",
    progressNotes: "Cycle 3 in progress, responding to therapy, CBC improving",
    department: "Pediatrics",
  },
  {
    id: "TP-003",
    patientId: "PAT-006",
    patientName: "Patricia Brown",
    doctorId: "EMP-010",
    doctorName: "Dr. Kevin Park",
    diagnosis: "Osteoarthritis of Left Hip",
    objectives: [
      "Restore hip joint function",
      "Achieve pain relief",
      "Restore mobility and independence",
      "Prevent future complications",
    ],
    interventions: [
      "Total hip arthroplasty",
      "Physical therapy 3x/week",
      "Pain management",
      "Functional training",
    ],
    medications: ["Acetaminophen", "Ibuprofen", "Enoxaparin"],
    procedures: ["Total hip replacement"],
    startDate: "2026-05-05",
    expectedEndDate: "2026-06-05",
    actualEndDate: "2026-05-13",
    status: "Completed",
    outcomes: "Successful surgery, excellent post-op recovery, discharged home",
    department: "Orthopedics",
  },
  {
    id: "TP-004",
    patientId: "PAT-003",
    patientName: "James Wilson",
    doctorId: "EMP-002",
    doctorName: "Dr. James Okafor",
    diagnosis: "Septic Shock",
    objectives: [
      "Control infection source",
      "Restore hemodynamic stability",
      "Prevent multi-organ failure",
      "Improve survival",
    ],
    interventions: [
      "Broad-spectrum antibiotics",
      "Vasopressor support",
      "Aggressive fluid resuscitation",
      "Source control (if surgical)",
    ],
    medications: ["Ceftriaxone", "Vancomycin", "Norepinephrine", "Hydrocortisone"],
    startDate: "2026-05-13",
    expectedEndDate: "2026-05-27",
    status: "Active",
    progressNotes: "Critical condition, on vasopressor support, responding to antibiotics",
    department: "ICU",
  },
  {
    id: "TP-005",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    doctorId: "EMP-004",
    doctorName: "Dr. Priya Sharma",
    diagnosis: "Migraine with Aura",
    objectives: [
      "Reduce migraine frequency",
      "Minimize migraine severity",
      "Improve quality of life",
      "Prevent status migrainosus",
    ],
    interventions: [
      "Acute migraine management",
      "Preventive therapy",
      "Lifestyle modifications",
      "Trigger identification",
    ],
    medications: ["Sumatriptan", "Propranolol", "Amitriptyline"],
    startDate: "2026-05-12",
    expectedEndDate: "2026-08-12",
    status: "Active",
    progressNotes: "Patient responding well to acute therapy, starting preventive regimen",
    department: "Neurology",
  },
];


// ─── TREATMENT ROOMS MANAGEMENT ──────────────────────────────
export type RoomType = "ICU" | "General Ward" | "Private" | "Semi-Private" | "Isolation" | "Pediatric" | "Maternity" | "Recovery";
export type RoomStatus = "Available" | "Occupied" | "Maintenance" | "Cleaning" | "Reserved";

export interface TreatmentRoom {
  id: string;
  roomNumber: string;
  roomType: RoomType;
  department: Department;
  totalBeds: number;
  occupiedBeds: number;
  status: RoomStatus;
  dailyRate: number;
  amenities: string[];
  currentPatients?: string[];
  lastCleaned?: string;
  nextMaintenance?: string;
  notes?: string;
}

export const treatmentRooms: TreatmentRoom[] = [
  {
    id: "ROOM-001",
    roomNumber: "ICU-101",
    roomType: "ICU",
    department: "ICU",
    totalBeds: 2,
    occupiedBeds: 2,
    status: "Occupied",
    dailyRate: 3000,
    amenities: ["Ventilator", "Monitor", "Oxygen", "Suction"],
    currentPatients: ["PAT-001", "PAT-003"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-22",
    notes: "Both beds occupied, critical care",
  },
  {
    id: "ROOM-002",
    roomNumber: "CARD-201",
    roomType: "Private",
    department: "Cardiology",
    totalBeds: 1,
    occupiedBeds: 1,
    status: "Occupied",
    dailyRate: 2000,
    amenities: ["TV", "WiFi", "Private Bathroom", "AC"],
    currentPatients: ["PAT-004"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-25",
  },
  {
    id: "ROOM-003",
    roomNumber: "GEN-301",
    roomType: "General Ward",
    department: "Orthopedics",
    totalBeds: 4,
    occupiedBeds: 2,
    status: "Occupied",
    dailyRate: 800,
    amenities: ["Shared Bathroom", "AC", "Basic TV"],
    currentPatients: ["PAT-006"],
    lastCleaned: "2026-05-14",
    nextMaintenance: "2026-05-28",
  },
  {
    id: "ROOM-004",
    roomNumber: "PEDS-102",
    roomType: "Pediatric",
    department: "Pediatrics",
    totalBeds: 3,
    occupiedBeds: 1,
    status: "Occupied",
    dailyRate: 1200,
    amenities: ["Play Area", "Cartoon Channel", "Parent Bed", "Toys"],
    currentPatients: ["PAT-004"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-20",
  },
  {
    id: "ROOM-005",
    roomNumber: "ISO-401",
    roomType: "Isolation",
    department: "Emergency",
    totalBeds: 1,
    occupiedBeds: 0,
    status: "Available",
    dailyRate: 2500,
    amenities: ["Negative Pressure", "Isolation Gown Station", "Monitor"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-23",
  },
  {
    id: "ROOM-006",
    roomNumber: "SEMI-202",
    roomType: "Semi-Private",
    department: "Neurology",
    totalBeds: 2,
    occupiedBeds: 0,
    status: "Cleaning",
    dailyRate: 1500,
    amenities: ["Shared Bathroom", "TV", "AC"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-26",
    notes: "Post-discharge cleaning in progress",
  },
  {
    id: "ROOM-007",
    roomNumber: "RECOV-501",
    roomType: "Recovery",
    department: "Surgery",
    totalBeds: 6,
    occupiedBeds: 3,
    status: "Occupied",
    dailyRate: 1000,
    amenities: ["Recovery Bed", "Monitor", "Oxygen"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-24",
  },
  {
    id: "ROOM-008",
    roomNumber: "MAT-103",
    roomType: "Maternity",
    department: "Pediatrics",
    totalBeds: 2,
    occupiedBeds: 1,
    status: "Occupied",
    dailyRate: 2200,
    amenities: ["Delivery Bed", "Fetal Monitor", "Incubator", "Nursery"],
    currentPatients: ["PAT-002"],
    lastCleaned: "2026-05-15",
    nextMaintenance: "2026-05-21",
  },
];

// ─── ACCOUNTING / FINANCIAL MANAGEMENT ──────────────────────
export type TransactionType = "Revenue" | "Expense" | "Salary" | "Supplies" | "Utilities" | "Equipment" | "Other";
export type AccountingStatus = "Pending" | "Approved" | "Processed" | "Archived";

export interface AccountingRecord {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  description: string;
  amount: number;
  department?: Department;
  payee?: string;
  payer?: string;
  invoiceNumber?: string;
  status: AccountingStatus;
  approvedBy?: string;
  approvalDate?: string;
  notes?: string;
}

export const accountingRecords: AccountingRecord[] = [
  {
    id: "ACC-001",
    date: "2026-05-15",
    type: "Revenue",
    category: "Patient Billing",
    description: "Billing from Cardiology Department - May 2026",
    amount: 45000.00,
    department: "Cardiology",
    payer: "Insurance Companies & Patients",
    status: "Processed",
    approvedBy: "Finance Manager",
    approvalDate: "2026-05-15",
  },
  {
    id: "ACC-002",
    date: "2026-05-15",
    type: "Salary",
    category: "Staff Payroll",
    description: "Monthly salary - May 2026 (12 employees)",
    amount: 180000.00,
    department: "Administration",
    payee: "Hospital Staff",
    status: "Processed",
    approvedBy: "HR Manager",
    approvalDate: "2026-05-15",
  },
  {
    id: "ACC-003",
    date: "2026-05-14",
    type: "Supplies",
    category: "Medical Supplies",
    description: "Purchase of IV fluids, syringes, and dressings",
    amount: 12500.00,
    department: "ICU",
    payee: "MedSupply Inc.",
    invoiceNumber: "INV-2026-05-001",
    status: "Approved",
    approvedBy: "Procurement Manager",
    approvalDate: "2026-05-14",
  },
  {
    id: "ACC-004",
    date: "2026-05-13",
    type: "Utilities",
    category: "Operating Costs",
    description: "Electricity bill - May 2026",
    amount: 8500.00,
    status: "Pending",
    notes: "Awaiting approval from Finance Director",
  },
  {
    id: "ACC-005",
    date: "2026-05-12",
    type: "Equipment",
    category: "Capital Expenditure",
    description: "Purchase of ECG machine for Cardiology",
    amount: 75000.00,
    department: "Cardiology",
    payee: "Medical Equipment Ltd.",
    invoiceNumber: "INV-2026-05-002",
    status: "Approved",
    approvedBy: "CFO",
    approvalDate: "2026-05-12",
  },
  {
    id: "ACC-006",
    date: "2026-05-10",
    type: "Revenue",
    category: "Lab Services",
    description: "Revenue from laboratory tests - May 2026",
    amount: 18500.00,
    department: "Radiology",
    payer: "Patients & Insurance",
    status: "Processed",
    approvedBy: "Finance Manager",
    approvalDate: "2026-05-10",
  },
  {
    id: "ACC-007",
    date: "2026-05-09",
    type: "Supplies",
    category: "Pharmacy Supplies",
    description: "Purchase of medications and antibiotics",
    amount: 32000.00,
    department: "Administration",
    payee: "PharmaCorp Distributors",
    invoiceNumber: "INV-2026-05-003",
    status: "Processed",
    approvedBy: "Pharmacy Manager",
    approvalDate: "2026-05-09",
  },
  {
    id: "ACC-008",
    date: "2026-05-08",
    type: "Other",
    category: "Maintenance",
    description: "HVAC system maintenance and repair",
    amount: 5500.00,
    payee: "Facilities Management Co.",
    invoiceNumber: "INV-2026-05-004",
    status: "Approved",
    approvedBy: "Facilities Manager",
    approvalDate: "2026-05-08",
  },
];


// ─── DOCTOR APPOINTMENT SCHEDULING ──────────────────────────
export type AppointmentStatus = "Scheduled" | "Confirmed" | "In Progress" | "Completed" | "Cancelled" | "No Show";
export type AppointmentType = "Consultation" | "Follow-up" | "Surgery" | "Checkup" | "Emergency";

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: Department;
  appointmentDate: string;
  appointmentTime: string;
  duration: number; // in minutes
  type: AppointmentType;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  roomNumber?: string;
  createdDate: string;
}

export const appointments: Appointment[] = [
  {
    id: "APT-001",
    patientId: "PAT-001",
    patientName: "John Smith",
    doctorId: "EMP-001",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentDate: "2026-05-20",
    appointmentTime: "09:00",
    duration: 30,
    type: "Consultation",
    status: "Scheduled",
    reason: "Heart palpitations",
    roomNumber: "CARD-201",
    createdDate: "2026-05-15",
  },
  {
    id: "APT-002",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    doctorId: "EMP-002",
    doctorName: "Dr. Michael Chen",
    department: "Neurology",
    appointmentDate: "2026-05-20",
    appointmentTime: "10:30",
    duration: 45,
    type: "Follow-up",
    status: "Confirmed",
    reason: "Migraine follow-up",
    roomNumber: "NEURO-301",
    createdDate: "2026-05-14",
  },
  {
    id: "APT-003",
    patientId: "PAT-003",
    patientName: "Robert Wilson",
    doctorId: "EMP-003",
    doctorName: "Dr. Emily Davis",
    department: "Orthopedics",
    appointmentDate: "2026-05-21",
    appointmentTime: "14:00",
    duration: 30,
    type: "Checkup",
    status: "Scheduled",
    reason: "Knee injury assessment",
    roomNumber: "GEN-301",
    createdDate: "2026-05-15",
  },
  {
    id: "APT-004",
    patientId: "PAT-004",
    patientName: "Jennifer Lee",
    doctorId: "EMP-004",
    doctorName: "Dr. James Wilson",
    department: "Surgery",
    appointmentDate: "2026-05-22",
    appointmentTime: "08:00",
    duration: 120,
    type: "Surgery",
    status: "Confirmed",
    reason: "Appendectomy",
    roomNumber: "RECOV-501",
    createdDate: "2026-05-10",
  },
  {
    id: "APT-005",
    patientId: "PAT-005",
    patientName: "David Brown",
    doctorId: "EMP-001",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    appointmentDate: "2026-05-23",
    appointmentTime: "11:00",
    duration: 30,
    type: "Consultation",
    status: "Scheduled",
    reason: "Blood pressure check",
    roomNumber: "CARD-201",
    createdDate: "2026-05-15",
  },
];

// ─── PATIENT QUEUE MANAGEMENT ───────────────────────────────
export type QueueStatus = "Waiting" | "Called" | "In Service" | "Completed" | "Cancelled";

export interface QueueEntry {
  id: string;
  queueNumber: string;
  patientId: string;
  patientName: string;
  department: Department;
  appointmentId?: string;
  status: QueueStatus;
  arrivalTime: string;
  calledTime?: string;
  completedTime?: string;
  waitingTime?: number; // in minutes
  priority: "Normal" | "Urgent" | "VIP";
  notes?: string;
}

export const queueEntries: QueueEntry[] = [
  {
    id: "Q-001",
    queueNumber: "A001",
    patientId: "PAT-001",
    patientName: "John Smith",
    department: "Cardiology",
    appointmentId: "APT-001",
    status: "Waiting",
    arrivalTime: "2026-05-20 08:45",
    priority: "Normal",
  },
  {
    id: "Q-002",
    queueNumber: "A002",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    department: "Neurology",
    appointmentId: "APT-002",
    status: "Called",
    arrivalTime: "2026-05-20 10:15",
    calledTime: "2026-05-20 10:30",
    priority: "Normal",
  },
  {
    id: "Q-003",
    queueNumber: "A003",
    patientId: "PAT-006",
    patientName: "Lisa Anderson",
    department: "Pediatrics",
    status: "In Service",
    arrivalTime: "2026-05-20 09:00",
    calledTime: "2026-05-20 09:15",
    priority: "Urgent",
    notes: "Child with fever",
  },
  {
    id: "Q-004",
    queueNumber: "A004",
    patientId: "PAT-007",
    patientName: "Thomas Martin",
    department: "Emergency",
    status: "Completed",
    arrivalTime: "2026-05-20 07:30",
    calledTime: "2026-05-20 07:45",
    completedTime: "2026-05-20 08:30",
    waitingTime: 15,
    priority: "Urgent",
  },
  {
    id: "Q-005",
    queueNumber: "A005",
    patientId: "PAT-008",
    patientName: "Susan Taylor",
    department: "Cardiology",
    status: "Waiting",
    arrivalTime: "2026-05-20 09:30",
    priority: "VIP",
  },
];

// ─── PATIENT CHECK-IN / CHECK-OUT ───────────────────────────
export type VisitStatus = "Checked In" | "In Progress" | "Checked Out" | "Cancelled";

export interface PatientVisit {
  id: string;
  patientId: string;
  patientName: string;
  department: Department;
  visitType: "Outpatient" | "Inpatient" | "Emergency";
  checkInTime: string;
  checkOutTime?: string;
  status: VisitStatus;
  doctorName?: string;
  visitReason: string;
  roomNumber?: string;
  insuranceId?: string;
  copay?: number;
  notes?: string;
}


export const patientVisits: PatientVisit[] = [
  {
    id: "VIS-001",
    patientId: "PAT-001",
    patientName: "John Smith",
    department: "Cardiology",
    visitType: "Outpatient",
    checkInTime: "2026-05-20 08:45",
    status: "In Progress",
    doctorName: "Dr. Sarah Johnson",
    visitReason: "Heart palpitations",
    roomNumber: "CARD-201",
    insuranceId: "INS-12345",
    copay: 25,
  },
  {
    id: "VIS-002",
    patientId: "PAT-002",
    patientName: "Maria Garcia",
    department: "Neurology",
    visitType: "Outpatient",
    checkInTime: "2026-05-20 10:15",
    checkOutTime: "2026-05-20 11:00",
    status: "Checked Out",
    doctorName: "Dr. Michael Chen",
    visitReason: "Migraine follow-up",
    roomNumber: "NEURO-301",
    insuranceId: "INS-67890",
    copay: 30,
    notes: "Prescribed new medication",
  },
  {
    id: "VIS-003",
    patientId: "PAT-003",
    patientName: "Robert Wilson",
    department: "Orthopedics",
    visitType: "Inpatient",
    checkInTime: "2026-05-19 14:30",
    status: "In Progress",
    doctorName: "Dr. Emily Davis",
    visitReason: "Post-surgery follow-up",
    roomNumber: "GEN-301",
    insuranceId: "INS-11111",
  },
  {
    id: "VIS-004",
    patientId: "PAT-004",
    patientName: "Jennifer Lee",
    department: "Emergency",
    visitType: "Emergency",
    checkInTime: "2026-05-20 07:15",
    checkOutTime: "2026-05-20 09:45",
    status: "Checked Out",
    doctorName: "Dr. James Wilson",
    visitReason: "Acute abdominal pain",
    roomNumber: "ISO-401",
    copay: 100,
    notes: "Discharged with pain management plan",
  },
  {
    id: "VIS-005",
    patientId: "PAT-005",
    patientName: "David Brown",
    department: "Cardiology",
    visitType: "Outpatient",
    checkInTime: "2026-05-20 10:00",
    status: "Checked In",
    doctorName: "Dr. Sarah Johnson",
    visitReason: "Blood pressure check",
    roomNumber: "CARD-201",
    insuranceId: "INS-22222",
    copay: 25,
  },
];
