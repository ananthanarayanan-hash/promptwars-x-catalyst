import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Phone,
  Mail,
  MapPin,
  RotateCcw,
  Activity,
  Plus,
  X,
  Stethoscope,
  PlusCircle,
  ShieldCheck
} from 'lucide-react';

export default function SettingsTab() {
  const {
    patient,
    currentUser,
    resetToDefaults,
    updateNames,
    addDiagnosisCondition,
    removeDiagnosisCondition,
    registerPatientByStaff,
    showToast
  } = useApp();

  // Name updates
  const [pName, setPName] = useState(patient.name);
  const [cName, setCName] = useState(patient.emergencyContacts[0]?.name || 'Sarah Jenkins, RN');
  const [fName, setFName] = useState(patient.emergencyContacts[1]?.name || 'David Pendelton');
  const [newCond, setNewCond] = useState('');

  // Staff-Only Manual Intake Form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regFamEmail, setRegFamEmail] = useState('');
  const [regConds, setRegConds] = useState('');

  const isStaff = currentUser?.role === 'caretaker';

  const handleSaveAllNames = (e) => {
    e.preventDefault();
    updateNames(pName.trim(), cName.trim(), fName.trim());
  };

  const handleAddCond = () => {
    if (newCond.trim()) {
      addDiagnosisCondition(newCond.trim());
      setNewCond('');
    }
  };

  const handleManualStaffIntake = (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regFamEmail || !regConds) return;
    registerPatientByStaff({
      patientName: regName,
      patientEmail: regEmail,
      familyEmail: regFamEmail,
      conditions: regConds
    });
    setRegName('');
    setRegEmail('');
    setRegFamEmail('');
    setRegConds('');
    showToast('Intake Completed', `Patient ${regName} registered into platform`, 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl pb-10">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Patient Profile & Clinical Registration</h2>
        <p className="text-xs text-slate-500">
          Manage patient profile, active diagnoses, alert notification emails, and clinical intake (Passcode-free authentication).
        </p>
      </div>

      {/* Staff-Only Dedicated Manual Patient Intake (NO AUTO-GENERATE BUTTONS HERE) */}
      {isStaff && (
        <div className="p-5 rounded-2xl bg-emerald-50/60 border-2 border-emerald-300 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-emerald-200 pb-2.5">
            <Stethoscope className="w-5 h-5 text-emerald-700" />
            <div>
              <h3 className="text-base font-bold text-emerald-950">Staff-Only Manual Patient Intake</h3>
              <p className="text-xs text-emerald-800">
                Register a new patient into the clinical monitoring queue. Enter actual patient and alert email addresses below:
              </p>
            </div>
          </div>

          <form onSubmit={handleManualStaffIntake} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-300 bg-white text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">
                  Patient Email *
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="e.g. eleanor.vance@carenet.org"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-300 bg-white text-slate-900 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">
                  Family Member Email (Alert Recipient) *
                </label>
                <input
                  type="email"
                  required
                  value={regFamEmail}
                  onChange={(e) => setRegFamEmail(e.target.value)}
                  placeholder="e.g. family.contact@domain.com"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-300 bg-white text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">
                  Diagnosed Medical Condition(s) *
                </label>
                <input
                  type="text"
                  required
                  value={regConds}
                  onChange={(e) => setRegConds(e.target.value)}
                  placeholder="e.g. Cardiac Arrhythmia, Osteoporosis"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-300 bg-white text-slate-900 font-medium"
                />
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Enroll Patient Profile</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Patient Diagnosed Medical Condition Field */}
      <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <Activity className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-bold text-slate-900">Active Diagnosed Condition(s) / Medical Profile</h3>
        </div>

        <p className="text-xs text-slate-500">
          Enter or edit medical conditions for {patient.name}. These conditions are displayed in the header and dynamically adjust the AI Routine & Care Advisor.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {patient.conditions.map((condition) => (
            <span
              key={condition}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-300 text-xs font-bold text-blue-900"
            >
              <span>{condition}</span>
              <button
                type="button"
                onClick={() => removeDiagnosisCondition(condition)}
                className="p-0.5 rounded-full hover:bg-blue-200 text-blue-700 hover:text-red-700"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newCond}
            onChange={(e) => setNewCond(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCond();
              }
            }}
            placeholder="Type new diagnosis (e.g., Congestive Heart Failure, Osteoarthritis)..."
            className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300"
          />
          <button
            type="button"
            onClick={handleAddCond}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Diagnosis</span>
          </button>
        </div>
      </div>

      {/* Dynamic Role Names */}
      <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Configured Role Names</h3>
          </div>
          <span className="text-[11px] font-mono bg-blue-50 text-blue-800 px-2 py-0.5 rounded-md font-bold">
            Live Synchronized
          </span>
        </div>

        <form onSubmit={handleSaveAllNames} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Patient Full Name
              </label>
              <input
                type="text"
                required
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Staff Caretaker Name
              </label>
              <input
                type="text"
                required
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Family Monitor Name
              </label>
              <input
                type="text"
                required
                value={fName}
                onChange={(e) => setFName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 font-medium"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm"
            >
              Save Names
            </button>
          </div>
        </form>
      </div>

      {/* Emergency & Alert Email Directory */}
      <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <Mail className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-bold text-slate-900">Email-Exclusive Alert Dispatch Directory</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {patient.emergencyContacts.map(contact => (
            <div key={contact.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{contact.name}</span>
                {contact.isPrimary && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Staff Primary
                  </span>
                )}
              </div>
              <p className="text-slate-500">{contact.relation}</p>
              <div className="pt-1.5 text-slate-700 font-semibold flex flex-col gap-0.5">
                <span>✉️ Alert Email: <strong className="text-slate-900">{contact.email}</strong></span>
                <span>📞 Phone: {contact.phone}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Data */}
      <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="font-bold text-red-950 text-sm">Reset Sample Case</h4>
          <p className="text-xs text-red-800 mt-0.5">
            Restores initial default patient data in localStorage.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm("Reset all platform data back to initial defaults?")) {
              resetToDefaults();
            }
          }}
          className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Sample Case</span>
        </button>
      </div>
    </div>
  );
}
