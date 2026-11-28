import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_DATA } from '../data/initialData';
import { generateRandomPatient, GLOBAL_PATIENT_CASES } from '../data/randomPatientGenerator';

const AppContext = createContext(null);

const STORAGE_KEY = 'ELDER_CARE_FORM_V4';

export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load state from localStorage:", e);
    }
    return INITIAL_DATA;
  });

  // REQUIREMENT: Open directly on Login Page on initial load (null)
  const [currentUser, setCurrentUser] = useState(null); // { role, name, email } | null
  const [isJudgeMode, setIsJudgeMode] = useState(false);
  const [judgeCaseIndex, setJudgeCaseIndex] = useState(0);

  // Global drawer state for Email Alert Outbox
  const [isOutboxOpen, setIsOutboxOpen] = useState(false);

  // Toast / visual notification banner
  const [activeToast, setActiveToast] = useState(null);

  // Emergency SOS Modal
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  // Sync data changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Failed to persist data:", e);
    }
  }, [data]);

  // Toast auto-dismiss
  useEffect(() => {
    if (activeToast) {
      const timer = setTimeout(() => setActiveToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [activeToast]);

  const showToast = (title, message, type = 'info') => {
    setActiveToast({ title, message, type, id: Date.now() });
  };

  // Text-To-Speech reader for elderly accessibility
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Authentication: Name + Email only (NO PASSWORDS, NO PINS)
  const loginUser = (role, name, email) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    setIsJudgeMode(false);
    setCurrentUser({
      role,
      name: trimmedName,
      email: trimmedEmail
    });

    if (role === 'elderly') {
      setData(prev => ({
        ...prev,
        patient: {
          ...prev.patient,
          name: trimmedName,
          email: trimmedEmail
        }
      }));
    } else if (role === 'caretaker') {
      setData(prev => {
        const contacts = [...prev.patient.emergencyContacts];
        if (contacts[0]) {
          contacts[0] = { ...contacts[0], name: trimmedName, email: trimmedEmail };
        }
        return {
          ...prev,
          patient: {
            ...prev.patient,
            emergencyContacts: contacts
          }
        };
      });
    } else if (role === 'family') {
      setData(prev => {
        const contacts = [...prev.patient.emergencyContacts];
        if (contacts[1]) {
          contacts[1] = { ...contacts[1], name: trimmedName, email: trimmedEmail };
        }
        return {
          ...prev,
          patient: {
            ...prev.patient,
            emergencyContacts: contacts
          }
        };
      });
    }

    showToast('Authenticated', `Signed in as ${trimmedName} (${role.toUpperCase()})`, 'success');
  };

  // Launch Judge Mode
  const launchJudgeMode = (targetRole = 'elderly') => {
    setIsJudgeMode(true);
    let name = data.patient.name;
    let email = data.patient.email || 'patient@carenet.org';

    if (targetRole === 'caretaker') {
      name = data.patient.emergencyContacts[0]?.name || 'Sarah Jenkins, RN';
      email = data.patient.emergencyContacts[0]?.email || 'sarah.jenkins@massgeneralbrigham.org';
    } else if (targetRole === 'family') {
      name = data.patient.emergencyContacts[1]?.name || 'David Pendelton';
      email = data.patient.emergencyContacts[1]?.email || 'david.pendelton@techcorp.io';
    }

    setCurrentUser({
      role: targetRole,
      name,
      email
    });

    showToast('Judge Mode Active', `Launched into ${targetRole.toUpperCase()} view with global case simulation`, 'info');
  };

  // Generate New Random Case ONLY FOR JUDGE MODE
  const generateNewRandomJudgeCase = () => {
    const nextIdx = (judgeCaseIndex + 1) % GLOBAL_PATIENT_CASES.length;
    setJudgeCaseIndex(nextIdx);
    const generated = generateRandomPatient(nextIdx);

    setData(prev => ({
      ...prev,
      ...generated
    }));

    // Update current user if in patient/staff view to match the generated case
    if (currentUser?.role === 'elderly') {
      setCurrentUser(prev => ({
        ...prev,
        name: generated.patient.name,
        email: `${generated.patient.name.toLowerCase().replace(/[^a-z]/g, '')}@carenet.org`
      }));
    } else if (currentUser?.role === 'caretaker') {
      setCurrentUser(prev => ({
        ...prev,
        name: generated.patient.emergencyContacts[0]?.name,
        email: generated.patient.emergencyContacts[0]?.email
      }));
    } else if (currentUser?.role === 'family') {
      setCurrentUser(prev => ({
        ...prev,
        name: generated.patient.emergencyContacts[1]?.name,
        email: generated.patient.emergencyContacts[1]?.email
      }));
    }

    showToast(
      'New Case Loaded',
      `${generated.patient.name} (${generated.patient.origin} - ${generated.patient.conditions.join(', ')})`,
      'success'
    );
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setIsJudgeMode(false);
    showToast('Logged Out', 'Returned to Elder Care Form Clinical Login Portal', 'info');
  };

  // Staff-Only Patient Registration (STRICTLY MANUAL: NO RANDOM GENERATORS IN STAFF FLOW)
  const registerPatientByStaff = ({ patientName, patientEmail, familyEmail, conditions }) => {
    const conditionsArr = typeof conditions === 'string'
      ? conditions.split(',').map(s => s.trim()).filter(Boolean)
      : conditions;

    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const staffName = currentUser?.name || data.patient.emergencyContacts[0]?.name || "Staff Nurse";
    const staffEmail = currentUser?.email || data.patient.emergencyContacts[0]?.email || "staff@massgeneralbrigham.org";

    const welcomeEmail = {
      id: 'mail-' + Date.now(),
      recipient: `${familyEmail}`,
      subject: `[Elder Care Form] Patient Registration Confirmation: ${patientName}`,
      timestamp: `Today at ${nowTimeStr}`,
      category: "REPORT",
      urgency: "INFO",
      bodyHtml: `Official Clinical Registration Notice:\n• Patient: ${patientName} (${patientEmail})\n• Clinical Staff In-Charge: ${staffName} (${staffEmail})\n• Diagnosed Conditions: ${conditionsArr.join(', ')}\n• Email-Exclusive Alert Subscription: ACTIVE.\nReal-time alerts will route to ${staffEmail} and ${familyEmail}.`
    };

    setData(prev => {
      const contacts = [...prev.patient.emergencyContacts];
      if (contacts[0]) {
        contacts[0] = { ...contacts[0], name: staffName, email: staffEmail };
      }
      if (contacts[1]) {
        contacts[1] = { ...contacts[1], email: familyEmail };
      }

      return {
        ...prev,
        patient: {
          ...prev.patient,
          name: patientName,
          email: patientEmail,
          conditions: conditionsArr,
          emergencyContacts: contacts
        },
        emailOutbox: [welcomeEmail, ...prev.emailOutbox]
      };
    });

    showToast('Patient Registered', `Intake recorded for ${patientName}`, 'success');
  };

  // Mark Dose Status (taken | missed | upcoming)
  const markDose = (medId, status) => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let updatedMed = null;

    setData(prev => {
      const patientName = prev.patient.name;
      const staffContact = prev.patient.emergencyContacts[0] || { name: 'Clinical Staff', email: 'staff@carenet.org' };
      const familyContact = prev.patient.emergencyContacts[1] || { name: 'Family Contact', email: 'family@carenet.org' };

      const updatedMeds = prev.medications.map(med => {
        if (med.id === medId) {
          const isTaking = status === 'taken';
          const newStock = isTaking && med.stockLeft > 0 ? med.stockLeft - 1 : med.stockLeft;
          updatedMed = {
            ...med,
            status,
            takenAt: isTaking ? nowTimeStr : null,
            stockLeft: newStock
          };
          return updatedMed;
        }
        return med;
      });

      // Email-Exclusive Alert System
      let newEmails = [...prev.emailOutbox];
      if (updatedMed) {
        if (status === 'taken') {
          newEmails.unshift({
            id: 'mail-' + Date.now(),
            recipient: `${staffContact.email}`,
            subject: `[Elder Care Form] Dose Confirmed: ${updatedMed.name} (${nowTimeStr})`,
            timestamp: `Today at ${nowTimeStr}`,
            category: "DOSE_LOGGED",
            urgency: "SUCCESS",
            bodyHtml: `Patient: ${patientName}\nMedication: ${updatedMed.name} (${updatedMed.dosage})\nScheduled Slot: ${updatedMed.scheduledTime}\nStatus: CONFIRMED TAKEN (${nowTimeStr})\nRemaining Stock: ${updatedMed.stockLeft} doses.`
          });
        } else if (status === 'missed') {
          newEmails.unshift({
            id: 'mail-' + Date.now(),
            recipient: `${staffContact.email}, ${familyContact.email}`,
            subject: `[CRITICAL MISSED DOSE ALERT] ${updatedMed.name} - ${patientName}`,
            timestamp: `Today at ${nowTimeStr}`,
            category: "MISSED_DOSE",
            urgency: "HIGH",
            bodyHtml: `URGENT CARE ALERT:\n${patientName} missed the scheduled ${updatedMed.scheduledTime} dose of ${updatedMed.name} (${updatedMed.genericName}).\nAutomated notification dispatched to Registered Staff (${staffContact.email}) and Family Contact (${familyContact.email}).`
          });
        }
      }

      return {
        ...prev,
        medications: updatedMeds,
        emailOutbox: newEmails
      };
    });

    if (status === 'taken') {
      showToast('Dose Logged', `Marked ${updatedMed?.name || 'Medication'} as taken!`, 'success');
      speakText(`Marked ${updatedMed?.name || 'Medication'} as taken. Good job ${data.patient.name}!`);
    } else if (status === 'missed') {
      showToast('Missed Dose Email Dispatched', `Alert dispatched to ${data.patient.emergencyContacts[0]?.email}!`, 'danger');
    }
  };

  // Simulate Missed Dose (Judge Instant Testing Feature)
  const simulateMissedDose = () => {
    const target = data.medications.find(m => m.status === 'upcoming') || data.medications[0];
    if (target) {
      markDose(target.id, 'missed');
      setIsOutboxOpen(true);
    }
  };

  // Simulate Upcoming Dose Reminder
  const simulateUpcomingAlert = (medId) => {
    const med = data.medications.find(m => m.id === medId) || data.medications[0];
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const staffContact = data.patient.emergencyContacts[0];
    const familyContact = data.patient.emergencyContacts[1];

    const newMail = {
      id: 'mail-' + Date.now(),
      recipient: `${staffContact?.email || 'staff@carenet.org'}, ${familyContact?.email || 'family@carenet.org'}`,
      subject: `[Elder Care Form] Upcoming Dose Reminder: ${med.name} due in 30 minutes`,
      timestamp: `Today at ${nowTimeStr}`,
      category: "UPCOMING_ALERT",
      urgency: "INFO",
      bodyHtml: `Upcoming Administration Reminder:\nPatient: ${data.patient.name}\nMedication: ${med.name} (${med.dosage})\nScheduled Slot: ${med.scheduledTime}\nInstructions: ${med.seniorInstructions}`
    };

    setData(prev => ({
      ...prev,
      emailOutbox: [newMail, ...prev.emailOutbox]
    }));

    showToast('Due Reminder Email Dispatched', `Alert sent to ${staffContact?.email}`, 'info');
    setIsOutboxOpen(true);
  };

  // Emergency SOS Trigger
  const triggerEmergencyAlert = () => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const staff = data.patient.emergencyContacts[0] || { name: 'Clinical Staff', email: 'staff@massgeneralbrigham.org' };
    const family = data.patient.emergencyContacts[1] || { name: 'Family Contact', email: 'family@carenet.org' };

    const emergencyMail = {
      id: 'mail-' + Date.now(),
      recipient: `${staff.email}, ${family.email}, ems-dispatch@cityemergency.gov`,
      subject: `🚨 [CRITICAL EMERGENCY SOS] ${data.patient.name} Requested Immediate Assistance!`,
      timestamp: `Today at ${nowTimeStr}`,
      category: "EMERGENCY_SOS",
      urgency: "CRITICAL",
      bodyHtml: `PRIORITY 1 CLINICAL SOS DISPATCH:\n• Patient: ${data.patient.name} (Age: ${data.patient.age})\n• Residence: ${data.patient.location}\n• Medical Conditions: ${data.patient.conditions.join(', ')}\n• Timestamp: ${nowTimeStr}\n• Notification Status: Dispatched to Registered Staff (${staff.email}) and Family (${family.email}).`
    };

    setData(prev => ({
      ...prev,
      emailOutbox: [emergencyMail, ...prev.emailOutbox]
    }));

    speakText(`Emergency alert email has been sent to medical staff and family contacts.`);
    showToast('SOS Email Sent!', `High-priority dispatch email sent to ${staff.email}`, 'danger');
  };

  // Medication CRUD
  const addMedication = (newMed) => {
    const medWithId = {
      ...newMed,
      id: 'med-' + Date.now(),
      status: 'upcoming',
      takenAt: null
    };
    setData(prev => ({
      ...prev,
      medications: [...prev.medications, medWithId]
    }));
    showToast('Medication Added', `${newMed.name} added to schedule`, 'success');
  };

  const updateMedication = (id, updatedFields) => {
    setData(prev => ({
      ...prev,
      medications: prev.medications.map(m => m.id === id ? { ...m, ...updatedFields } : m)
    }));
    showToast('Medication Updated', 'Changes saved successfully', 'info');
  };

  const deleteMedication = (id) => {
    setData(prev => ({
      ...prev,
      medications: prev.medications.filter(m => m.id !== id)
    }));
    showToast('Medication Deleted', 'Removed from schedule', 'info');
  };

  // Appointments CRUD
  const addAppointment = (newApt) => {
    const aptWithId = {
      ...newApt,
      id: 'apt-' + Date.now(),
      status: 'Confirmed'
    };
    setData(prev => ({
      ...prev,
      appointments: [...prev.appointments, aptWithId]
    }));
    showToast('Appointment Scheduled', `Consultation with ${newApt.doctorName} saved`, 'success');
  };

  const updateAppointment = (id, updatedFields) => {
    setData(prev => ({
      ...prev,
      appointments: prev.appointments.map(a => a.id === id ? { ...a, ...updatedFields } : a)
    }));
    showToast('Appointment Updated', 'Changes saved successfully', 'info');
  };

  const deleteAppointment = (id) => {
    setData(prev => ({
      ...prev,
      appointments: prev.appointments.filter(a => a.id !== id)
    }));
    showToast('Appointment Removed', 'Removed from schedule', 'info');
  };

  const sendAppointmentReminderEmail = (aptId) => {
    const apt = data.appointments.find(a => a.id === aptId);
    if (!apt) return;
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const staff = data.patient.emergencyContacts[0];
    const family = data.patient.emergencyContacts[1];

    const mail = {
      id: 'mail-' + Date.now(),
      recipient: `${staff?.email || 'staff@carenet.org'}, ${family?.email || 'family@carenet.org'}`,
      subject: `[Elder Care Form] Clinic Consultation Reminder: ${apt.doctorName}`,
      timestamp: `Today at ${nowTimeStr}`,
      category: "APPOINTMENT",
      urgency: "INFO",
      bodyHtml: `Scheduled Medical Consultation:\n• Patient: ${data.patient.name}\n• Physician: ${apt.doctorName} (${apt.specialty})\n• Facility: ${apt.hospital}\n• Date & Time: ${new Date(apt.dateTime).toLocaleString()}\n• Purpose: ${apt.purpose}\n• Clinical Preparation: ${apt.instructions}`
    };

    setData(prev => ({
      ...prev,
      emailOutbox: [mail, ...prev.emailOutbox]
    }));
    showToast('Appointment Reminder Sent', `Email dispatched to ${staff?.email}`, 'info');
    setIsOutboxOpen(true);
  };

  const resetToDefaults = () => {
    setData(INITIAL_DATA);
    showToast('Data Restored', 'Reset to clinical defaults', 'info');
  };

  // Real-time stats
  const totalDosesToday = data.medications.length;
  const takenDosesToday = data.medications.filter(m => m.status === 'taken').length;
  const missedDosesToday = data.medications.filter(m => m.status === 'missed').length;
  const upcomingDosesToday = data.medications.filter(m => m.status === 'upcoming').length;
  const todayAdherencePercentage = totalDosesToday > 0 ? Math.round((takenDosesToday / (takenDosesToday + missedDosesToday || 1)) * 100) : 100;

  return (
    <AppContext.Provider
      value={{
        patient: data.patient,
        medications: data.medications,
        appointments: data.appointments,
        emailOutbox: data.emailOutbox,
        weeklyAdherenceHistory: data.weeklyAdherenceHistory,
        aiInsights: data.aiInsights,
        currentUser,
        isJudgeMode,
        loginUser,
        launchJudgeMode,
        generateNewRandomJudgeCase,
        logoutUser,
        registerPatientByStaff,
        isOutboxOpen,
        setIsOutboxOpen,
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        activeToast,
        showToast,
        speakText,
        markDose,
        simulateMissedDose,
        simulateUpcomingAlert,
        triggerEmergencyAlert,
        addMedication,
        updateMedication,
        deleteMedication,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        sendAppointmentReminderEmail,
        resetToDefaults,
        stats: {
          total: totalDosesToday,
          taken: takenDosesToday,
          missed: missedDosesToday,
          upcoming: upcomingDosesToday,
          adherenceRate: todayAdherencePercentage
        }
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
