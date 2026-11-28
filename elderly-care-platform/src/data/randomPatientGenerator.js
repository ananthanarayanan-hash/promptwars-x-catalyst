export const GLOBAL_PATIENT_CASES = [
  {
    origin: "Western Clinical Case",
    name: "Arthur Pendelton",
    age: 74,
    gender: "Male",
    bloodGroup: "O+",
    location: "428 Elmwood Terrace, Boston, MA 02116",
    conditions: ["Hypertension (Stage 1)", "Type-2 Diabetes", "Mild Osteoarthritis"],
    allergies: ["Sulfa antibiotics (rash)"],
    dietaryNotes: "Low sodium, diabetic friendly, moderate carb",
    caretaker: {
      name: "Sarah Jenkins, RN",
      role: "Lead Clinical Caretaker",
      email: "sarah.jenkins@massgeneralbrigham.org",
      phone: "+1 (617) 555-0142"
    },
    family: {
      name: "David Pendelton",
      role: "Son / Family Monitor",
      email: "david.pendelton@techcorp.io",
      phone: "+1 (206) 555-0189"
    },
    medications: [
      {
        id: "med-1",
        name: "Metformin XR 1000mg",
        genericName: "Metformin Hydrochloride",
        dosage: "1 Tablet",
        category: "Diabetes",
        timeSlot: "Morning",
        scheduledTime: "08:30 AM",
        mealRelation: "With breakfast",
        seniorInstructions: "Take 1 tablet with morning breakfast and a full glass of water.",
        prescribedBy: "Dr. Eleanor Bennett",
        stockLeft: 28,
        refillThreshold: 10,
        status: "taken",
        takenAt: "08:35 AM",
        shape: "Oblong White Tablet (M-1000)"
      },
      {
        id: "med-2",
        name: "Lisinopril + Amlodipine 20/5mg",
        genericName: "Lisinopril / Amlodipine",
        dosage: "1 Tablet",
        category: "Hypertension",
        timeSlot: "Morning",
        scheduledTime: "09:00 AM",
        mealRelation: "After breakfast",
        seniorInstructions: "Take 1 tablet after breakfast for blood pressure regulation.",
        prescribedBy: "Dr. Arthur Vance",
        stockLeft: 24,
        refillThreshold: 8,
        status: "taken",
        takenAt: "09:05 AM",
        shape: "Round Peach Tablet (L-20)"
      },
      {
        id: "med-3",
        name: "Calcium Citrate + D3",
        genericName: "Calcium Citrate 500mg / Vit D3 400 IU",
        dosage: "1 Caplet",
        category: "Bone Support",
        timeSlot: "Afternoon",
        scheduledTime: "01:30 PM",
        mealRelation: "After lunch",
        seniorInstructions: "Take 1 caplet with water after lunch for bone and joint mobility.",
        prescribedBy: "Dr. Arthur Vance",
        stockLeft: 30,
        refillThreshold: 10,
        status: "upcoming",
        takenAt: null,
        shape: "Large White Capsule-Shaped Caplet"
      },
      {
        id: "med-4",
        name: "Atorvastatin (Lipitor) 20mg",
        genericName: "Atorvastatin Calcium",
        dosage: "1 Tablet",
        category: "Cardiovascular / Lipids",
        timeSlot: "Evening",
        scheduledTime: "08:00 PM",
        mealRelation: "After dinner",
        seniorInstructions: "Take 1 tablet after dinner for cardiovascular arterial health.",
        prescribedBy: "Dr. Arthur Vance",
        stockLeft: 6,
        refillThreshold: 10,
        status: "upcoming",
        takenAt: null,
        shape: "Small Oval White Coated Tablet"
      },
      {
        id: "med-5",
        name: "Tradjenta (Linagliptin) 5mg",
        genericName: "Linagliptin",
        dosage: "1 Tablet",
        category: "Diabetes",
        timeSlot: "Night",
        scheduledTime: "09:30 PM",
        mealRelation: "Before bedtime",
        seniorInstructions: "Take 1 tablet 15 minutes before bed to stabilize overnight glucose.",
        prescribedBy: "Dr. Eleanor Bennett",
        stockLeft: 22,
        refillThreshold: 10,
        status: "upcoming",
        takenAt: null,
        shape: "Round Light Red Film-Coated Tablet"
      }
    ],
    appointments: [
      {
        id: "apt-1",
        doctorName: "Dr. Arthur Vance",
        specialty: "Senior Cardiologist",
        hospital: "Massachusetts General Hospital - Yawkey Outpatient Center",
        dateTime: "2026-12-04T10:30",
        purpose: "Semi-Annual Blood Pressure Review & 12-Lead Resting ECG",
        instructions: "Bring home blood pressure log. 12-hour fasting for morning lipid blood draw.",
        contactNumber: "+1 (617) 726-2000",
        status: "Confirmed"
      }
    ]
  },
  {
    origin: "Indian Clinical Case",
    name: "Ramesh Iyer",
    age: 75,
    gender: "Male",
    bloodGroup: "B+",
    location: "4th Main, Malleshwaram, Bengaluru, Karnataka 560003",
    conditions: ["Type-2 Diabetes", "Hypertension (Stage 2)", "Mild Knee Osteoarthritis"],
    allergies: ["Sulfa drugs (mild rash)"],
    dietaryNotes: "Vegetarian, low sodium, diabetic friendly, warm water preference",
    caretaker: {
      name: "Dr. Priya Swaminathan, MD",
      role: "Primary Care Attending",
      email: "priya.swaminathan@apollohealth.org",
      phone: "+91 80 4111 2233"
    },
    family: {
      name: "Kavita Iyer",
      role: "Daughter / Family Proxy",
      email: "kavita.iyer@globaltech.io",
      phone: "+91 98450 12345"
    },
    medications: [
      {
        id: "med-1",
        name: "Glycomet-GP 1 Forte",
        genericName: "Glimepiride 1mg + Metformin 1000mg",
        dosage: "1 Tablet",
        category: "Diabetes",
        timeSlot: "Morning",
        scheduledTime: "08:30 AM",
        mealRelation: "After breakfast",
        seniorInstructions: "Take 1 tablet after idli or oats breakfast with warm water.",
        prescribedBy: "Dr. Meenakshi Sundaram",
        stockLeft: 25,
        refillThreshold: 10,
        status: "taken",
        takenAt: "08:35 AM",
        shape: "Oblong White Tablet"
      },
      {
        id: "med-2",
        name: "Telmisartan 40mg + Amlodipine 5mg",
        genericName: "Telmisartan / Amlodipine",
        dosage: "1 Tablet",
        category: "Blood Pressure",
        timeSlot: "Morning",
        scheduledTime: "09:00 AM",
        mealRelation: "After breakfast",
        seniorInstructions: "Take 1 tablet for blood pressure. Avoid high salt in diet.",
        prescribedBy: "Dr. Arvind Swaminathan",
        stockLeft: 20,
        refillThreshold: 8,
        status: "taken",
        takenAt: "09:05 AM",
        shape: "Round Pinkish Tablet"
      },
      {
        id: "med-3",
        name: "Shelcal-HD Calcium + D3",
        genericName: "Calcium 500mg + Vitamin D3 250 IU",
        dosage: "1 Tablet",
        category: "Joint & Bone Support",
        timeSlot: "Afternoon",
        scheduledTime: "01:30 PM",
        mealRelation: "After lunch",
        seniorInstructions: "Take 1 tablet after lunch with water. Helps with knee joint mobility.",
        prescribedBy: "Dr. Arvind Swaminathan",
        stockLeft: 30,
        refillThreshold: 10,
        status: "upcoming",
        takenAt: null,
        shape: "Oval White Coated Tablet"
      },
      {
        id: "med-4",
        name: "Rosuvastatin (Rosuvas) 10mg",
        genericName: "Rosuvastatin Calcium",
        dosage: "1 Tablet",
        category: "Cholesterol / Cardioprotective",
        timeSlot: "Evening",
        scheduledTime: "08:00 PM",
        mealRelation: "After dinner",
        seniorInstructions: "Take 1 tablet after dinner for heart artery protection.",
        prescribedBy: "Dr. Arvind Swaminathan",
        stockLeft: 5,
        refillThreshold: 10,
        status: "upcoming",
        takenAt: null,
        shape: "Small Yellow Round Tablet"
      }
    ],
    appointments: [
      {
        id: "apt-1",
        doctorName: "Dr. Arvind Swaminathan",
        specialty: "Senior Cardiologist",
        hospital: "Manipal Hospital, Old Airport Road",
        dateTime: "2026-12-08T11:00",
        purpose: "Cardiology Follow-up & Comprehensive BP Check",
        instructions: "Bring home blood pressure log book. 12-hr fasting lipid blood test.",
        contactNumber: "+91 80 2502 4444",
        status: "Confirmed"
      }
    ]
  },
  {
    origin: "East Asian Clinical Case",
    name: "Mei-Ling Zhou",
    age: 72,
    gender: "Female",
    bloodGroup: "A+",
    location: "840 Pacific Heights Blvd, San Francisco, CA 94115",
    conditions: ["Chronic Kidney Disease (Stage 3)", "Type-2 Diabetes", "Peripheral Neuropathy"],
    allergies: ["NSAIDs / Aspirin (gastric bleeding risk)"],
    dietaryNotes: "Renal-protective diet: low sodium, low phosphorus, controlled potassium",
    caretaker: {
      name: "Marcus Ward, RN",
      role: "Home Clinical Supervisor",
      email: "marcus.ward@ucsfhealth.org",
      phone: "+1 (415) 555-0812"
    },
    family: {
      name: "Kevin Zhou",
      role: "Son / Healthcare Proxy",
      email: "kevin.zhou@baydesign.io",
      phone: "+1 (415) 555-0931"
    },
    medications: [
      {
        id: "med-1",
        name: "Farxiga (Dapagliflozin) 10mg",
        genericName: "Dapagliflozin (SGLT2 Inhibitor)",
        dosage: "1 Tablet",
        category: "Renal / Glycemic Control",
        timeSlot: "Morning",
        scheduledTime: "08:30 AM",
        mealRelation: "With breakfast",
        seniorInstructions: "Take 1 tablet with breakfast. Maintain steady hydration throughout day.",
        prescribedBy: "Dr. Nathan Bailey, Nephrologist",
        stockLeft: 26,
        refillThreshold: 10,
        status: "taken",
        takenAt: "08:32 AM",
        shape: "Yellow Diamond-Shaped Tablet"
      },
      {
        id: "med-2",
        name: "Gabapentin 300mg",
        genericName: "Gabapentin Neuropathic Agent",
        dosage: "1 Capsule",
        category: "Neurology",
        timeSlot: "Afternoon",
        scheduledTime: "02:00 PM",
        mealRelation: "After lunch",
        seniorInstructions: "Take 1 capsule after lunch to relieve nerve discomfort in feet.",
        prescribedBy: "Dr. Nathan Bailey",
        stockLeft: 18,
        refillThreshold: 8,
        status: "upcoming",
        takenAt: null,
        shape: "Yellow Capsule (Neurontin 300)"
      },
      {
        id: "med-3",
        name: "Losartan Potassium 50mg",
        genericName: "Losartan Potassium",
        dosage: "1 Tablet",
        category: "Renal Protective / BP",
        timeSlot: "Evening",
        scheduledTime: "08:00 PM",
        mealRelation: "After dinner",
        seniorInstructions: "Take 1 tablet after dinner to reduce kidney filtration pressure.",
        prescribedBy: "Dr. Nathan Bailey",
        stockLeft: 22,
        refillThreshold: 8,
        status: "upcoming",
        takenAt: null,
        shape: "White Tear-Drop Shaped Tablet"
      }
    ],
    appointments: [
      {
        id: "apt-1",
        doctorName: "Dr. Nathan Bailey",
        specialty: "Nephrology Specialist",
        hospital: "UCSF Medical Center at Mission Bay, San Francisco",
        dateTime: "2026-12-10T14:00",
        purpose: "eGFR, Serum Creatinine & Renal Clearance Assessment",
        instructions: "Lab blood & urine collection required at Quest Diagnostics 3 days prior.",
        contactNumber: "+1 (415) 353-1000",
        status: "Confirmed"
      }
    ]
  },
  {
    origin: "Hispanic Clinical Case",
    name: "Elena Rodriguez",
    age: 76,
    gender: "Female",
    bloodGroup: "O-",
    location: "1420 Coral Way, Miami, FL 33145",
    conditions: ["Congestive Heart Failure (NYHA II)", "Atrial Fibrillation", "Hyperlipidemia"],
    allergies: ["Codeine (nausea)"],
    dietaryNotes: "Strict fluid restriction (1.5L/day), low sodium (<1500mg)",
    caretaker: {
      name: "Maria Hernandez, ARNP",
      role: "Cardiology Nurse Practitioner",
      email: "maria.hernandez@baptisthealth.net",
      phone: "+1 (305) 555-0419"
    },
    family: {
      name: "Carlos Rodriguez",
      role: "Son / Primary Family Contact",
      email: "carlos.rodriguez@floridatech.com",
      phone: "+1 (305) 555-0672"
    },
    medications: [
      {
        id: "med-1",
        name: "Entresto (Sacubitril/Valsartan) 24/26mg",
        genericName: "Sacubitril / Valsartan",
        dosage: "1 Tablet",
        category: "Heart Failure Therapy",
        timeSlot: "Morning",
        scheduledTime: "08:00 AM",
        mealRelation: "With breakfast",
        seniorInstructions: "Take 1 tablet in morning. Strengthens heart pump function.",
        prescribedBy: "Dr. Gabriel Santos, Cardiologist",
        stockLeft: 28,
        refillThreshold: 10,
        status: "taken",
        takenAt: "08:05 AM",
        shape: "Violet White Oval Film-Coated Tablet"
      },
      {
        id: "med-2",
        name: "Eliquis (Apixaban) 5mg",
        genericName: "Apixaban Anticoagulant",
        dosage: "1 Tablet",
        category: "Anticoagulation",
        timeSlot: "Morning",
        scheduledTime: "08:30 AM",
        mealRelation: "With food",
        seniorInstructions: "Take 1 tablet twice daily with water to prevent stroke.",
        prescribedBy: "Dr. Gabriel Santos",
        stockLeft: 30,
        refillThreshold: 10,
        status: "taken",
        takenAt: "08:35 AM",
        shape: "Yellow Oval Coated Tablet"
      },
      {
        id: "med-3",
        name: "Furosemide (Lasix) 20mg",
        genericName: "Furosemide Loop Diuretic",
        dosage: "1 Tablet",
        category: "Diuretic / Fluid Balance",
        timeSlot: "Afternoon",
        scheduledTime: "01:00 PM",
        mealRelation: "With lunch",
        seniorInstructions: "Take with lunch. Prevents ankle swelling and fluid retention in lungs.",
        prescribedBy: "Dr. Gabriel Santos",
        stockLeft: 19,
        refillThreshold: 8,
        status: "upcoming",
        takenAt: null,
        shape: "Round White Scored Tablet"
      },
      {
        id: "med-4",
        name: "Carvedilol 6.25mg",
        genericName: "Carvedilol Beta-Blocker",
        dosage: "1 Tablet",
        category: "Cardiovascular",
        timeSlot: "Evening",
        scheduledTime: "08:00 PM",
        mealRelation: "With dinner",
        seniorInstructions: "Take 1 tablet with dinner. Slows heart rate and eases cardiac workload.",
        prescribedBy: "Dr. Gabriel Santos",
        stockLeft: 24,
        refillThreshold: 8,
        status: "upcoming",
        takenAt: null,
        shape: "Round White Tablet"
      }
    ],
    appointments: [
      {
        id: "apt-1",
        doctorName: "Dr. Gabriel Santos",
        specialty: "Heart Failure Specialist",
        hospital: "Miami Cardiac & Vascular Institute - Baptist Health",
        dateTime: "2026-12-12T09:30",
        purpose: "Echocardiogram Ejection Fraction & Weight Assessment",
        instructions: "Bring daily morning weight log. Check for pedal edema.",
        contactNumber: "+1 (305) 595-5525",
        status: "Confirmed"
      }
    ]
  }
];

export function generateRandomPatient(profileIndex = null) {
  const selected = profileIndex !== null
    ? GLOBAL_PATIENT_CASES[profileIndex % GLOBAL_PATIENT_CASES.length]
    : GLOBAL_PATIENT_CASES[Math.floor(Math.random() * GLOBAL_PATIENT_CASES.length)];

  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    patient: {
      origin: selected.origin,
      name: selected.name,
      age: selected.age,
      gender: selected.gender,
      bloodGroup: selected.bloodGroup,
      location: selected.location,
      conditions: [...selected.conditions],
      allergies: [...selected.allergies],
      dietaryNotes: selected.dietaryNotes,
      emergencyContacts: [
        {
          id: "c1",
          name: selected.caretaker.name,
          relation: selected.caretaker.role,
          phone: selected.caretaker.phone,
          email: selected.caretaker.email,
          city: selected.location.split(',')[1]?.trim() || "Clinical Center",
          isPrimary: true
        },
        {
          id: "c2",
          name: selected.family.name,
          relation: selected.family.role,
          phone: selected.family.phone,
          email: selected.family.email,
          city: "Family Residence",
          isPrimary: false
        }
      ],
      doctors: [
        {
          name: "Dr. Arthur Vance",
          specialty: "Senior Cardiologist",
          hospital: "Regional Medical Center",
          phone: "+1 (617) 726-2000"
        }
      ]
    },
    medications: selected.medications.map(m => ({ ...m })),
    appointments: selected.appointments.map(a => ({ ...a })),
    emailOutbox: [
      {
        id: "mail-init-1",
        recipient: `${selected.caretaker.email}`,
        subject: `[Elder Care Form] Clinical Profile Enrolled - ${selected.name} (${selected.origin})`,
        timestamp: `Today at ${nowTime}`,
        category: "REPORT",
        urgency: "SUCCESS",
        bodyHtml: `Patient Enrollment Notice:\n• Name: ${selected.name} (Age: ${selected.age})\n• Medical Conditions: ${selected.conditions.join(', ')}\n• Registered Caregiver: ${selected.caretaker.name} (${selected.caretaker.email})\n• Registered Family: ${selected.family.name} (${selected.family.email})\n• Status: Active Email Alert Dispatching Enabled.`
      },
      {
        id: "mail-init-2",
        recipient: `${selected.family.email}`,
        subject: `[Elder Care Form] Family Caregiver Subscription Confirmation`,
        timestamp: `Today at ${nowTime}`,
        category: "REPORT",
        urgency: "INFO",
        bodyHtml: `Dear ${selected.family.name},\nYou have been registered for automated clinical alerts regarding ${selected.name}. You will receive immediate notifications for scheduled doses, missed doses, and medical updates.`
      }
    ],
    weeklyAdherenceHistory: [
      { day: "Mon", rate: 100, taken: 5, total: 5 },
      { day: "Tue", rate: 80, taken: 4, total: 5 },
      { day: "Wed", rate: 100, taken: 5, total: 5 },
      { day: "Thu", rate: 60, taken: 3, total: 5 },
      { day: "Fri", rate: 100, taken: 5, total: 5 },
      { day: "Sat", rate: 80, taken: 4, total: 5 },
      { day: "Sun", rate: 100, taken: 2, total: 2 }
    ],
    aiInsights: [
      {
        id: "ins-1",
        type: "ROUTINE_OPTIMIZATION",
        title: "Clinical Schedule Synchronization",
        severity: "warning",
        finding: `Daily administration schedule optimized for ${selected.name}'s active diagnoses (${selected.conditions.join(', ')}).`,
        recommendation: `Align medication schedule with meal intervals to maintain 100% compliance.`,
        actionLabel: "Optimize Schedule",
        targetMedId: selected.medications[0]?.id
      }
    ]
  };
}
