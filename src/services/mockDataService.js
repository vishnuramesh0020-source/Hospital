import { HOSPITAL_BRANCHES } from './locationService';
const INITIAL_PATIENTS = [
  {
    id: 'PAT-1001',
    name: 'Rajesh Sharma',
    age: 42,
    gender: 'Male',
    bloodGroup: 'O+',
    mobile: '+91 98765 43210',
    email: 'rajesh.sharma@example.com',
    address: '42, Indiranagar, Bangalore',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    medicalHistory: 'Hypertension, Mild Asthma',
    allergies: 'Penicillin, Dust',
    insuranceDetails: 'Star Health Policy #SH-884920',
  },
  {
    id: 'PAT-1002',
    name: 'Ananya Verma',
    age: 29,
    gender: 'Female',
    bloodGroup: 'B+',
    mobile: '+91 98123 45678',
    email: 'ananya.v@example.com',
    address: '108, Koramangala 5th Block, Bangalore',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    medicalHistory: 'Type 2 Diabetes',
    allergies: 'Sulfa Drugs',
    insuranceDetails: 'HDFC ERGO Policy #HE-102938',
  },
  {
    id: 'PAT-1003',
    name: 'Vikramaditya Rao',
    age: 65,
    gender: 'Male',
    bloodGroup: 'A+',
    mobile: '+91 94455 66778',
    email: 'vikram.rao@example.com',
    address: '15, Whitefield Main Rd, Bangalore',
    status: 'Inactive',
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    medicalHistory: 'Coronary Artery Stent (2022)',
    allergies: 'None Reported',
    insuranceDetails: 'Religare Senior Health #RL-774920',
  },
  {
    id: 'PAT-1004',
    name: 'Kavita Reddy',
    age: 34,
    gender: 'Female',
    bloodGroup: 'AB+',
    mobile: '+91 97333 22110',
    email: 'kavita.reddy@example.com',
    address: '56, HSR Layout Sector 1, Bangalore',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    medicalHistory: 'Post-operative Recovery',
    allergies: 'Aspirin',
    insuranceDetails: 'Max Bupa Health #MB-402910',
  },
  {
    id: 'PAT-1005',
    name: 'Suresh Kumar',
    age: 51,
    gender: 'Male',
    bloodGroup: 'O-',
    mobile: '+91 96222 11009',
    email: 'suresh.k@example.com',
    address: '77, Electronic City Phase 1, Bangalore',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    medicalHistory: 'High Cholesterol',
    allergies: 'None Reported',
    insuranceDetails: 'ICICI Lombard Health #IL-883019',
  },
];
const INITIAL_DOCTORS = [
  {
    id: 'DOC-2000',
    name: 'Dr. Vishnu',
    department: 'General Medicine & Surgery',
    qualification: 'MD, MS (General Surgery), Chief Medical Officer',
    experience: '20 Years',
    consultationFee: 1500,
    availability: 'Mon - Sat (09:00 AM - 05:00 PM)',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200',
  },
  {
    id: 'DOC-2001',
    name: 'Dr. Sunita Rao',
    department: 'Cardiology',
    qualification: 'MD, DM (Cardiology)',
    experience: '14 Years',
    consultationFee: 800,
    availability: 'Mon - Fri (09:00 AM - 04:00 PM)',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200',
  },
  {
    id: 'DOC-2002',
    name: 'Dr. Arvind Swamy',
    department: 'Neurology',
    qualification: 'MBBS, M.Ch (Neurosurgery)',
    experience: '18 Years',
    consultationFee: 1200,
    availability: 'Tue, Thu, Sat (10:00 AM - 05:00 PM)',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200',
  },
  {
    id: 'DOC-2003',
    name: 'Dr. Meera Nambiar',
    department: 'Pediatrics',
    qualification: 'MD (Pediatrics), DCH',
    experience: '9 Years',
    consultationFee: 600,
    availability: 'Mon - Sat (08:30 AM - 01:30 PM)',
    status: 'Active',
    profileImage: 'https://images.unsplash.com/photo-1594824813566-78a9461f5f3e?w=200',
  },
];
const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-3001',
    patientName: 'Rajesh Sharma',
    doctorName: 'Dr. Sunita Rao',
    department: 'Cardiology',
    date: '2026-08-28',
    time: '10:30 AM',
    status: 'Confirmed',
    type: 'Routine Follow-up',
  },
  {
    id: 'APT-3002',
    patientName: 'Ananya Verma',
    doctorName: 'Dr. Arvind Swamy',
    department: 'Neurology',
    date: '2026-08-29',
    time: '11:45 AM',
    status: 'Upcoming',
    type: 'Consultation',
  },
];
const INITIAL_MEDICAL_RECORDS = [
  {
    id: 'REC-4001',
    patientName: 'Rajesh Sharma',
    patientId: 'PAT-1001',
    doctorName: 'Dr. Sunita Rao',
    diagnosis: 'Essential Hypertension',
    treatmentPlan: 'Daily BP Monitoring & Low Sodium Diet',
    vitals: { bp: '138/88 mmHg', pulse: '74 bpm', temp: '98.6°F', weight: '76 kg' },
    date: '2026-08-20',
  },
  {
    id: 'REC-4002',
    patientName: 'Ananya Verma',
    patientId: 'PAT-1002',
    doctorName: 'Dr. Arvind Swamy',
    diagnosis: 'Type 2 Diabetes Mellitus',
    treatmentPlan: 'Glycemic Control & Insulin Therapy Consultation',
    vitals: { bp: '122/80 mmHg', pulse: '80 bpm', temp: '98.4°F', weight: '62 kg' },
    date: '2026-08-21',
  },
  {
    id: 'REC-4003',
    patientName: 'Vikramaditya Rao',
    patientId: 'PAT-1003',
    doctorName: 'Dr. Sunita Rao',
    diagnosis: 'Coronary Artery Disease & Stent Follow-up',
    treatmentPlan: 'Cardiac Rehabilitation & Antiplatelet Schedule',
    vitals: { bp: '130/84 mmHg', pulse: '68 bpm', temp: '98.6°F', weight: '81 kg' },
    date: '2026-08-22',
  },
  {
    id: 'REC-4004',
    patientName: 'Kavita Reddy',
    patientId: 'PAT-1004',
    doctorName: 'Dr. Vishnu',
    diagnosis: 'Post-Op Surgical Recovery & Wound Care',
    treatmentPlan: 'Antibiotic Course & Wound Dressing Every 48 Hours',
    vitals: { bp: '118/76 mmHg', pulse: '72 bpm', temp: '98.8°F', weight: '58 kg' },
    date: '2026-08-24',
  },
  {
    id: 'REC-4005',
    patientName: 'Suresh Kumar',
    patientId: 'PAT-1005',
    doctorName: 'Dr. Meera Nambiar',
    diagnosis: 'Hyperlipidemia & Fatty Liver Management',
    treatmentPlan: 'Lipid Lowering Drugs & Dietary Restructuring',
    vitals: { bp: '134/86 mmHg', pulse: '76 bpm', temp: '98.6°F', weight: '84 kg' },
    date: '2026-08-26',
  },
];
const INITIAL_PRESCRIPTIONS = [
  {
    id: 'PRE-6001',
    patientName: 'Rajesh Sharma',
    patientId: 'PAT-1001',
    doctorName: 'Dr. Sunita Rao',
    date: '2026-08-25',
    medicines: [
      { name: 'Telmisartan 40mg', dosage: '1 Tablet Daily (Morning)', duration: '30 Days', instructions: 'Take after breakfast' },
      { name: 'Aspirin 75mg', dosage: '1 Tablet Daily (Night)', duration: '30 Days', instructions: 'Take after dinner' },
    ],
    instructions: 'Maintain low salt intake. Exercise 30 mins daily.',
  },
  {
    id: 'PRE-6002',
    patientName: 'Ananya Verma',
    patientId: 'PAT-1002',
    doctorName: 'Dr. Arvind Swamy',
    date: '2026-08-26',
    medicines: [
      { name: 'Metformin 500mg', dosage: '1 Tablet Twice Daily', duration: '60 Days', instructions: 'Take with meals' },
      { name: 'Sitagliptin 50mg', dosage: '1 Tablet Daily', duration: '30 Days', instructions: 'Take in morning' },
    ],
    instructions: 'Monitor blood glucose levels daily before meals.',
  },
  {
    id: 'PRE-6003',
    patientName: 'Vikramaditya Rao',
    patientId: 'PAT-1003',
    doctorName: 'Dr. Sunita Rao',
    date: '2026-08-27',
    medicines: [
      { name: 'Atorvastatin 20mg', dosage: '1 Tablet Daily (Bedtime)', duration: '90 Days', instructions: 'Take after dinner' },
      { name: 'Clopidogrel 75mg', dosage: '1 Tablet Daily', duration: '90 Days', instructions: 'Do not skip dose' },
    ],
    instructions: 'Avoid grapefruit juice and high-fat fried foods.',
  },
  {
    id: 'PRE-6004',
    patientName: 'Kavita Reddy',
    patientId: 'PAT-1004',
    doctorName: 'Dr. Vishnu',
    date: '2026-08-27',
    medicines: [
      { name: 'Amoxicillin 500mg', dosage: '1 Capsule Thrice Daily', duration: '7 Days', instructions: 'Complete full course' },
      { name: 'Paracetamol 650mg', dosage: '1 Tablet As Needed for Pain', duration: '5 Days', instructions: 'Max 3 times daily' },
    ],
    instructions: 'Keep surgical dressing clean and dry.',
  },
  {
    id: 'PRE-6005',
    patientName: 'Suresh Kumar',
    patientId: 'PAT-1005',
    doctorName: 'Dr. Meera Nambiar',
    date: '2026-08-28',
    medicines: [
      { name: 'Rosuvastatin 10mg', dosage: '1 Tablet Daily (Night)', duration: '30 Days', instructions: 'Take at night' },
    ],
    instructions: 'Follow low cholesterol diet and 45-min daily walking.',
  },
];
const INITIAL_LAB_REPORTS = [
  {
    id: 'LAB-7001',
    patientName: 'Rajesh Sharma',
    patientId: 'PAT-1001',
    testName: 'Lipid Profile & HbA1c',
    department: 'Pathology & Biochemistry',
    requestedBy: 'Dr. Sunita Rao',
    requestDate: '2026-08-23',
    date: '2026-08-23',
    status: 'Completed',
    resultSummary: 'HbA1c: 6.2% (Pre-diabetic range), Total Cholesterol: 195 mg/dL',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'LabReport_LAB-7001_LipidProfile.pdf',
  },
  {
    id: 'LAB-7002',
    patientName: 'Ananya Verma',
    patientId: 'PAT-1002',
    testName: 'Fasting Blood Sugar & OGTT',
    department: 'Endocrinology Lab',
    requestedBy: 'Dr. Arvind Swamy',
    requestDate: '2026-08-24',
    date: '2026-08-24',
    status: 'Completed',
    resultSummary: 'Fasting Glucose: 132 mg/dL, Post Prandial: 185 mg/dL',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'LabReport_LAB-7002_Glucose.pdf',
  },
  {
    id: 'LAB-7003',
    patientName: 'Vikramaditya Rao',
    patientId: 'PAT-1003',
    testName: '2D Echocardiogram & Cardiac Trop-I',
    department: 'Cardiology Diagnostics',
    requestedBy: 'Dr. Sunita Rao',
    requestDate: '2026-08-25',
    date: '2026-08-25',
    status: 'Completed',
    resultSummary: 'LVEF: 58%, Normal Valvular Function, Trop-I Negative',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'LabReport_LAB-7003_Echo.pdf',
  },
  {
    id: 'LAB-7004',
    patientName: 'Kavita Reddy',
    patientId: 'PAT-1004',
    testName: 'Complete Blood Count & ESR',
    department: 'Pathology & Hematology',
    requestedBy: 'Dr. Vishnu',
    requestDate: '2026-08-26',
    date: '2026-08-26',
    status: 'Completed',
    resultSummary: 'Hemoglobin: 13.5 g/dL, WBC Count: 7,800 /uL, ESR: 12 mm/hr',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'LabReport_LAB-7004_CBC.pdf',
  },
  {
    id: 'LAB-7005',
    patientName: 'Suresh Kumar',
    patientId: 'PAT-1005',
    testName: 'Liver Function Test & Serum Creatinine',
    department: 'Pathology & Biochemistry',
    requestedBy: 'Dr. Meera Nambiar',
    requestDate: '2026-08-27',
    date: '2026-08-27',
    status: 'Completed',
    resultSummary: 'SGOT: 28 U/L, SGPT: 34 U/L, Creatinine: 0.9 mg/dL',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'LabReport_LAB-7005_LFT.pdf',
  },
];
const INITIAL_BILLING = [
  {
    id: 'INV-4001',
    patientName: 'Rajesh Sharma',
    patientId: 'PAT-1001',
    consultationCharges: 800,
    labCharges: 1500,
    pharmacyCharges: 650,
    discountPercent: 10,
    discountAmount: 295,
    taxAmount: 477.9,
    amount: 3132.9,
    status: 'Paid',
    date: '2026-08-25',
    dueDate: '2026-08-25',
    receiptId: 'RCP-9001',
  },
  {
    id: 'INV-4002',
    patientName: 'Ananya Verma',
    patientId: 'PAT-1002',
    consultationCharges: 1200,
    labCharges: 900,
    pharmacyCharges: 350,
    discountPercent: 5,
    discountAmount: 122.5,
    taxAmount: 418.95,
    amount: 2746.45,
    status: 'Pending',
    date: '2026-08-26',
    dueDate: '2026-09-02',
    receiptId: 'RCP-9002',
  },
  {
    id: 'INV-4003',
    patientName: 'Vikramaditya Rao',
    patientId: 'PAT-1003',
    consultationCharges: 1500,
    labCharges: 2500,
    pharmacyCharges: 800,
    discountPercent: 10,
    discountAmount: 480,
    taxAmount: 777.6,
    amount: 5097.6,
    status: 'Paid',
    date: '2026-08-27',
    dueDate: '2026-08-27',
    receiptId: 'RCP-9003',
  },
  {
    id: 'INV-4004',
    patientName: 'Kavita Reddy',
    patientId: 'PAT-1004',
    consultationCharges: 1500,
    labCharges: 600,
    pharmacyCharges: 400,
    discountPercent: 0,
    discountAmount: 0,
    taxAmount: 450,
    amount: 2950,
    status: 'Paid',
    date: '2026-08-27',
    dueDate: '2026-08-27',
    receiptId: 'RCP-9004',
  },
  {
    id: 'INV-4005',
    patientName: 'Suresh Kumar',
    patientId: 'PAT-1005',
    consultationCharges: 600,
    labCharges: 1800,
    pharmacyCharges: 500,
    discountPercent: 10,
    discountAmount: 290,
    taxAmount: 469.8,
    amount: 3079.8,
    status: 'Pending',
    date: '2026-08-28',
    dueDate: '2026-09-05',
    receiptId: 'RCP-9005',
  },
];
const INITIAL_PHARMACY_STOCK = [
  {
    id: 'MED-101',
    name: 'Amlodipine 5mg',
    category: 'Cardiac & Antihypertensive',
    unitPrice: 15,
    stockQuantity: 150,
    reorderLevel: 20,
    supplierName: 'Sun Pharma Healthcare',
    supplierContact: '+91 22 5544 3322',
    expiryDate: '2028-06-30',
  },
  {
    id: 'MED-102',
    name: 'Metformin 500mg',
    category: 'Antidiabetics',
    unitPrice: 12,
    stockQuantity: 14,
    reorderLevel: 20,
    supplierName: 'Cipla Laboratories',
    supplierContact: '+91 22 8877 6655',
    expiryDate: '2027-12-31',
  },
];
const INITIAL_PURCHASE_HISTORY = [
  {
    id: 'PUR-801',
    medicineName: 'Amlodipine 5mg',
    supplierName: 'Sun Pharma Healthcare',
    quantityAdded: 200,
    unitCost: 10,
    totalCost: 2000,
    purchaseDate: '2026-08-01',
  },
];
const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    type: 'New Appointment',
    category: 'Appointments',
    title: 'New Appointment Scheduled',
    message: 'Rajesh Sharma booked a Cardiology consultation with Dr. Vishnu.',
    date: '2026-08-28 09:30 AM',
    read: false,
  },
  {
    id: 'NOTIF-2',
    type: 'Invoice Issued',
    category: 'Billing',
    title: 'Invoice Issued (#INV-4001)',
    message: 'Itemized invoice generated for Rajesh Sharma (Amount: ₹3,132.90).',
    date: '2026-08-28 10:15 AM',
    read: false,
  },
  {
    id: 'NOTIF-3',
    type: 'Prescription Issued',
    category: 'Prescriptions',
    title: 'Digital Prescription Issued',
    message: 'Dr. Sunita Rao issued prescription PRE-6001 for Rajesh Sharma.',
    date: '2026-08-28 11:00 AM',
    read: true,
  },
  {
    id: 'NOTIF-4',
    type: 'Lab Report Completed',
    category: 'Lab Reports',
    title: 'Lab Test Result Ready',
    message: 'Lipid Profile & HbA1c lab report completed for Rajesh Sharma.',
    date: '2026-08-28 11:45 AM',
    read: true,
  },
  {
    id: 'NOTIF-5',
    type: 'Patient Registered',
    category: 'Patients',
    title: 'New Patient Registration',
    message: 'Suresh Kumar (PAT-1005) registered in central hospital system.',
    date: '2026-08-28 02:20 PM',
    read: false,
  },
];
const INITIAL_USER_ACCOUNTS = [
  { id: 'USR-1', name: 'Dr. Vishnu', email: 'admin@vishnuhospital.com', role: 'Admin', department: 'Administration' },
  { id: 'USR-2', name: 'Dr. Sunita Rao', email: 'dr.sunita@vishnuhospital.com', role: 'Doctor', department: 'Neurology' },
  { id: 'USR-3', name: 'Priya Sharma (Reception)', email: 'reception@vishnuhospital.com', role: 'Receptionist', department: 'Front Desk' },
  { id: 'USR-4', name: 'Rajesh Sharma (Patient)', email: 'patient@example.com', role: 'Patient', department: 'Patient Care' },
];
const getStorageItem = (key, initial) => {
  let data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initial;
  }
};
const setStorageItem = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};
export const mockDataService = {
  getPatients: async () => {
    let patients = getStorageItem('vhms_patients', INITIAL_PATIENTS);
    if (!Array.isArray(patients) || patients.length < INITIAL_PATIENTS.length) {
      patients = INITIAL_PATIENTS;
      setStorageItem('vhms_patients', patients);
    }
    return patients;
  },
  savePatient: async (patientData) => {
    const patients = getStorageItem('vhms_patients', INITIAL_PATIENTS);
    if (patientData.id) {
      const idx = patients.findIndex((p) => p.id === patientData.id);
      if (idx !== -1) patients[idx] = { ...patients[idx], ...patientData };
    } else {
      const newId = `PAT-${1000 + patients.length + 1}`;
      patients.unshift({ id: newId, status: 'Active', profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200', ...patientData });
    }
    setStorageItem('vhms_patients', patients);
    return patients;
  },
  getDoctors: async () => {
    let doctors = getStorageItem('vhms_doctors', INITIAL_DOCTORS);
    if (!doctors.some((d) => d.name?.toLowerCase().includes('vishnu'))) {
      doctors = [INITIAL_DOCTORS[0], ...doctors];
      setStorageItem('vhms_doctors', doctors);
    }
    return doctors;
  },
  saveDoctor: async (doctorData) => {
    const doctors = getStorageItem('vhms_doctors', INITIAL_DOCTORS);
    if (doctorData.id) {
      const idx = doctors.findIndex((d) => d.id === doctorData.id);
      if (idx !== -1) doctors[idx] = { ...doctors[idx], ...doctorData };
    } else {
      const newId = `DOC-${2000 + doctors.length + 1}`;
      doctors.unshift({ id: newId, status: 'Active', profileImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200', ...doctorData });
    }
    setStorageItem('vhms_doctors', doctors);
    return doctors;
  },
  getAppointments: async () => getStorageItem('vhms_appointments', INITIAL_APPOINTMENTS),
  saveAppointment: async (aptData) => {
    const appointments = getStorageItem('vhms_appointments', INITIAL_APPOINTMENTS);
    if (aptData.id) {
      const idx = appointments.findIndex((a) => a.id === aptData.id);
      if (idx !== -1) appointments[idx] = { ...appointments[idx], ...aptData };
    } else {
      const newId = `APT-${3000 + appointments.length + 1}`;
      appointments.unshift({ id: newId, status: 'Upcoming', ...aptData });
    }
    setStorageItem('vhms_appointments', appointments);
    return appointments;
  },
  getMedicalRecords: async () => {
    let records = getStorageItem('vhms_medical_records', INITIAL_MEDICAL_RECORDS);
    if (!Array.isArray(records) || records.length < INITIAL_MEDICAL_RECORDS.length) {
      records = INITIAL_MEDICAL_RECORDS;
      setStorageItem('vhms_medical_records', records);
    }
    return records;
  },
  saveMedicalRecord: async (recordData) => {
    const records = getStorageItem('vhms_medical_records', INITIAL_MEDICAL_RECORDS);
    if (recordData.id) {
      const idx = records.findIndex((r) => r.id === recordData.id);
      if (idx !== -1) records[idx] = { ...records[idx], ...recordData };
    } else {
      const newId = `REC-${4000 + records.length + 1}`;
      records.unshift({ id: newId, date: new Date().toISOString().split('T')[0], ...recordData });
    }
    setStorageItem('vhms_medical_records', records);
    return records;
  },
  getPrescriptions: async () => {
    let prescs = getStorageItem('vhms_prescriptions', INITIAL_PRESCRIPTIONS);
    if (!Array.isArray(prescs) || prescs.length < INITIAL_PRESCRIPTIONS.length) {
      prescs = INITIAL_PRESCRIPTIONS;
      setStorageItem('vhms_prescriptions', prescs);
    }
    return prescs;
  },
  savePrescription: async (prescData) => {
    const prescs = getStorageItem('vhms_prescriptions', INITIAL_PRESCRIPTIONS);
    if (prescData.id) {
      const idx = prescs.findIndex((p) => p.id === prescData.id);
      if (idx !== -1) prescs[idx] = { ...prescs[idx], ...prescData };
    } else {
      const newId = `PRE-${6000 + prescs.length + 1}`;
      prescs.unshift({ id: newId, date: new Date().toISOString().split('T')[0], ...prescData });
    }
    setStorageItem('vhms_prescriptions', prescs);
    return prescs;
  },
  getLabReports: async () => {
    let labs = getStorageItem('vhms_lab', INITIAL_LAB_REPORTS);
    if (!Array.isArray(labs) || labs.length < INITIAL_LAB_REPORTS.length || !labs[0]?.requestedBy) {
      labs = INITIAL_LAB_REPORTS;
      setStorageItem('vhms_lab', labs);
    }
    return labs;
  },
  saveLabReport: async (labData) => {
    const labs = getStorageItem('vhms_lab', INITIAL_LAB_REPORTS);
    if (labData.id) {
      const idx = labs.findIndex((l) => l.id === labData.id);
      if (idx !== -1) labs[idx] = { ...labs[idx], ...labData };
    } else {
      const newId = `LAB-${7000 + labs.length + 1}`;
      labs.unshift({ id: newId, date: new Date().toISOString().split('T')[0], status: 'Completed', ...labData });
    }
    setStorageItem('vhms_lab', labs);
    return labs;
  },
  deleteLabReport: async (id) => {
    let labs = getStorageItem('vhms_lab', INITIAL_LAB_REPORTS);
    labs = labs.filter((l) => l.id !== id);
    setStorageItem('vhms_lab', labs);
    return labs;
  },
  getBilling: async () => {
    let bills = getStorageItem('vhms_billing', INITIAL_BILLING);
    if (!Array.isArray(bills) || bills.length < INITIAL_BILLING.length) {
      bills = INITIAL_BILLING;
      setStorageItem('vhms_billing', bills);
    }
    return bills;
  },
  saveBilling: async (billingData) => {
    const bills = getStorageItem('vhms_billing', INITIAL_BILLING);
    if (billingData.id) {
      const idx = bills.findIndex((b) => b.id === billingData.id);
      if (idx !== -1) bills[idx] = { ...bills[idx], ...billingData };
    } else {
      const newId = `INV-${4000 + bills.length + 1}`;
      bills.unshift({ id: newId, date: new Date().toISOString().split('T')[0], status: 'Pending', receiptId: `RCP-${9000 + bills.length + 1}`, ...billingData });
    }
    setStorageItem('vhms_billing', bills);
    return bills;
  },
  getPharmacyStock: async () => getStorageItem('vhms_pharmacy_stock', INITIAL_PHARMACY_STOCK),
  saveMedicine: async (medData) => {
    const meds = getStorageItem('vhms_pharmacy_stock', INITIAL_PHARMACY_STOCK);
    if (medData.id) {
      const idx = meds.findIndex((m) => m.id === medData.id);
      if (idx !== -1) meds[idx] = { ...meds[idx], ...medData };
    } else {
      const newId = `MED-${100 + meds.length + 1}`;
      meds.unshift({ id: newId, reorderLevel: 20, ...medData });
    }
    setStorageItem('vhms_pharmacy_stock', meds);
    return meds;
  },
  deleteMedicine: async (id) => {
    let meds = getStorageItem('vhms_pharmacy_stock', INITIAL_PHARMACY_STOCK);
    meds = meds.filter((m) => m.id !== id);
    setStorageItem('vhms_pharmacy_stock', meds);
    return meds;
  },
  getPurchaseHistory: async () => getStorageItem('vhms_purchase_history', INITIAL_PURCHASE_HISTORY),
  getNotifications: async () => {
    let notifs = getStorageItem('vhms_notifications', INITIAL_NOTIFICATIONS);
    if (!Array.isArray(notifs) || notifs.length < INITIAL_NOTIFICATIONS.length) {
      notifs = INITIAL_NOTIFICATIONS;
      setStorageItem('vhms_notifications', notifs);
    }
    return notifs;
  },
  saveNotification: async (notif) => {
    const list = getStorageItem('vhms_notifications', INITIAL_NOTIFICATIONS);
    const nowStr = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      date: nowStr,
      read: false,
      ...notif,
    };
    list.unshift(newNotif);
    setStorageItem('vhms_notifications', list);
    return list;
  },
  markNotificationRead: async (id) => {
    const list = getStorageItem('vhms_notifications', INITIAL_NOTIFICATIONS);
    const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    setStorageItem('vhms_notifications', updated);
    return updated;
  },
  markAllNotificationsRead: async () => {
    const list = getStorageItem('vhms_notifications', INITIAL_NOTIFICATIONS);
    const updated = list.map((n) => ({ ...n, read: true }));
    setStorageItem('vhms_notifications', updated);
    return updated;
  },
  deleteNotification: async (id) => {
    const list = getStorageItem('vhms_notifications', INITIAL_NOTIFICATIONS);
    const updated = list.filter((n) => n.id !== id);
    setStorageItem('vhms_notifications', updated);
    return updated;
  },
  clearAllNotifications: async () => {
    setStorageItem('vhms_notifications', []);
    return [];
  },
  getUserAccounts: async () => getStorageItem('vhms_user_accounts', INITIAL_USER_ACCOUNTS),
  saveUserAccount: async (userData) => {
    const users = getStorageItem('vhms_user_accounts', INITIAL_USER_ACCOUNTS);
    if (userData.id) {
      const idx = users.findIndex((u) => u.id === userData.id);
      if (idx !== -1) users[idx] = { ...users[idx], ...userData };
    }
    setStorageItem('vhms_user_accounts', users);
    return users;
  },
  deleteUserAccount: async (id) => {
    let users = getStorageItem('vhms_user_accounts', INITIAL_USER_ACCOUNTS);
    users = users.filter((u) => u.id !== id);
    setStorageItem('vhms_user_accounts', users);
    return users;
  },
  saveDataset: (key, data) => setStorageItem(key, data),
  getBranches: () => HOSPITAL_BRANCHES,
};
export default mockDataService;