import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse,
  Stethoscope,
  Users,
  Building2,
  ArrowRight,
  Sparkles,
  ClipboardCheck,
  CheckCircle2,
  Mail,
  User,
  PlusCircle,
  Dices,
  ShieldCheck,
  Gavel
} from 'lucide-react';
import { GLOBAL_PATIENT_CASES } from '../data/randomPatientGenerator';

export default function LoginScreen() {
  const {
    patient,
    loginUser,
    launchJudgeMode,
    generateNewRandomJudgeCase,
    registerPatientByStaff
  } = useApp();

  const [activeTab, setActiveTab] = useState('elderly'); // 'elderly' | 'family' | 'staff'

  // Patient Login Form
  const [elderlyName, setElderlyName] = useState(patient.name || 'Arthur Pendelton');
  const [elderlyEmail, setElderlyEmail] = useState(patient.email || 'arthur.pendelton@carenet.org');

  // Family Login Form
  const [familyName, setFamilyName] = useState(patient.emergencyContacts[1]?.name || 'David Pendelton');
  const [familyEmail, setFamilyEmail] = useState(patient.emergencyContacts[1]?.email || 'david.pendelton@techcorp.io');

  // Staff Login Form
  const [staffName, setStaffName] = useState(patient.emergencyContacts[0]?.name || 'Sarah Jenkins, RN');
  const [staffEmail, setStaffEmail] = useState(patient.emergencyContacts[0]?.email || 'sarah.jenkins@massgeneralbrigham.org');

  // Staff-Only Registration Mode Toggle & Form (MANUAL ONLY)
  const [isStaffRegistering, setIsStaffRegistering] = useState(false);
  const [regPatientName, setRegPatientName] = useState('');
  const [regPatientEmail, setRegPatientEmail] = useState('');
  const [regFamilyEmail, setRegFamilyEmail] = useState('');
  const [regConditions, setRegConditions] = useState('');

  const handleElderlySubmit = (e) => {
    e.preventDefault();
    if (!elderlyName || !elderlyEmail) return;
    loginUser('elderly', elderlyName, elderlyEmail);
  };

  const handleFamilySubmit = (e) => {
    e.preventDefault();
    if (!familyName || !familyEmail) return;
    loginUser('family', familyName, familyEmail);
  };

  const handleStaffLogin = (e) => {
    e.preventDefault();
    if (!staffName || !staffEmail) return;
    loginUser('caretaker', staffName, staffEmail);
  };

  const handleStaffRegister = (e) => {
    e.preventDefault();
    if (!regPatientName || !regPatientEmail || !regFamilyEmail || !regConditions) return;
    registerPatientByStaff({
      patientName: regPatientName,
      patientEmail: regPatientEmail,
      familyEmail: regFamilyEmail,
      conditions: regConditions
    });
    // Log directly into staff dashboard with the authenticated staff credentials
    loginUser('caretaker', staffName, staffEmail);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center items-center p-3 sm:p-6 lg:p-8 text-slate-100">
      {/* Enterprise Western Clinical Portal Header */}
      <div className="text-center mb-5 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 shadow-md mb-2">
          <Building2 className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-bold tracking-wider uppercase text-slate-300">
            Enterprise Clinical Health Gateway
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white flex items-center justify-center gap-3">
          <span className="text-blue-400">Elder Care Form</span>
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm mt-1.5 font-medium">
          Zero-Scroll Full-Viewport Architecture • Email-Exclusive Alerts • Staff Registration
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Three Distinct Role Login Tabs & Forms */}
        <div className="lg:col-span-7 bg-slate-800/95 border border-slate-700/80 rounded-3xl p-5 sm:p-7 backdrop-blur shadow-2xl">
          {/* Tab Selector Header */}
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3.5 mb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Portal Role:</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> No Passcodes
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-900/80 rounded-2xl border border-slate-700 mb-5">
            <button
              onClick={() => { setActiveTab('elderly'); setIsStaffRegistering(false); }}
              className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'elderly'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <HeartPulse className="w-4 h-4 shrink-0" />
              <span className="truncate">1. Patient</span>
            </button>

            <button
              onClick={() => { setActiveTab('family'); setIsStaffRegistering(false); }}
              className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'family'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span className="truncate">2. Family</span>
            </button>

            <button
              onClick={() => setActiveTab('staff')}
              className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'staff'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Stethoscope className="w-4 h-4 shrink-0" />
              <span className="truncate">3. Staff</span>
            </button>
          </div>

          {/* TAB 1: Elderly Patient Login */}
          {activeTab === 'elderly' && (
            <form onSubmit={handleElderlySubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-800/60 mb-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-blue-400" />
                  Elderly Patient Direct Sign-In
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Enter Name & Email. Immediately launches the <strong>zero-scroll full-viewport</strong> senior screen with giant 1-tap "Mark as Taken" and "Alert Staff via Email" buttons.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Patient Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={elderlyName}
                    onChange={(e) => setElderlyName(e.target.value)}
                    placeholder="e.g. Arthur Pendelton"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Patient Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={elderlyEmail}
                    onChange={(e) => setElderlyEmail(e.target.value)}
                    placeholder="e.g. arthur.pendelton@carenet.org"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <span>Enter Patient Portal (Zero-Scroll)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* TAB 2: Family Member Login */}
          {activeTab === 'family' && (
            <form onSubmit={handleFamilySubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-purple-950/40 border border-purple-800/60 mb-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  Family Member Oversight Portal
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Sign in with Name + Email to monitor real-time adherence scores, doctor notes, and clinical email alert transmissions.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Family Member Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    placeholder="e.g. David Pendelton"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                  Family Email Address (Receives Alerts)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={familyEmail}
                    onChange={(e) => setFamilyEmail(e.target.value)}
                    placeholder="e.g. david.pendelton@techcorp.io"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <span>Enter Family Oversight Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* TAB 3: Medical Staff / Caretaker Login & STRICTLY MANUAL Registration */}
          {activeTab === 'staff' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-base text-white">
                    {isStaffRegistering ? 'Staff-Only Patient Registration (Manual Entry)' : 'Medical Staff Clinical Login'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStaffRegistering(!isStaffRegistering)}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 underline"
                >
                  {isStaffRegistering ? '← Switch to Staff Login' : '+ Register New Patient'}
                </button>
              </div>

              {!isStaffRegistering ? (
                /* Regular Staff Login */
                <form onSubmit={handleStaffLogin} className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Clinical staff sign-in to review adherence logs, manage schedules, and review automated email alerts.
                  </p>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Staff Member Name & Credential
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={staffName}
                        onChange={(e) => setStaffName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins, RN"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Staff Clinic / Hospital Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        value={staffEmail}
                        onChange={(e) => setStaffEmail(e.target.value)}
                        placeholder="e.g. sarah.jenkins@massgeneralbrigham.org"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Sign In to Staff Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Dedicated Staff-Only Patient Registration Form (STRICTLY MANUAL INPUT) */
                <form onSubmit={handleStaffRegister} className="space-y-3 bg-slate-900/70 p-4 rounded-2xl border border-slate-700">
                  <div className="text-xs text-slate-300 mb-1 font-medium">
                    Manual patient registration. Please enter the patient details, alert recipients, and medical conditions below:
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                        Patient Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={regPatientName}
                        onChange={(e) => setRegPatientName(e.target.value)}
                        placeholder="e.g. Margaret Holloway"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                        Patient Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={regPatientEmail}
                        onChange={(e) => setRegPatientEmail(e.target.value)}
                        placeholder="e.g. margaret.holloway@carenet.org"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Family Member Email (For Alerts) *
                    </label>
                    <input
                      type="email"
                      required
                      value={regFamilyEmail}
                      onChange={(e) => setRegFamilyEmail(e.target.value)}
                      placeholder="e.g. thomas.holloway@midwestlaw.com"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Diagnosed Medical Condition(s) *
                    </label>
                    <input
                      type="text"
                      required
                      value={regConditions}
                      onChange={(e) => setRegConditions(e.target.value)}
                      placeholder="e.g. Cardiac Arrhythmia, Severe Osteoporosis"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow flex items-center justify-center gap-2 transition-colors mt-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Complete Intake & Enter Portal</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Right Side: EXCLUSIVE JUDGE MODE & EVALUATOR TOOLBAR */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-500/60 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Gavel className="w-5 h-5 text-amber-400" />
              <span>Judge & Evaluator Mode</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/50 px-2 py-0.5 rounded-full">
              Testing Suite
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Per competition rules, random case generation is restricted exclusively to Judge Mode. Evaluators can launch instant views and generate globally diverse cases:
          </p>

          {/* Launch Judge Mode Direct Role Buttons */}
          <div className="space-y-2">
            <button
              onClick={() => launchJudgeMode('elderly')}
              className="w-full p-3 rounded-xl bg-blue-900/40 hover:bg-blue-800/60 border border-blue-600/80 text-left transition-all flex items-center justify-between group"
            >
              <div>
                <div className="font-bold text-xs text-blue-300 flex items-center gap-1.5">
                  <HeartPulse className="w-4 h-4 text-blue-400" />
                  <span>Launch Judge Mode: Elderly Interface</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  100vw × 100vh full-viewport zero-scroll layout
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => launchJudgeMode('caretaker')}
              className="w-full p-3 rounded-xl bg-emerald-900/40 hover:bg-emerald-800/60 border border-emerald-600/80 text-left transition-all flex items-center justify-between group"
            >
              <div>
                <div className="font-bold text-xs text-emerald-300 flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4 text-emerald-400" />
                  <span>Launch Judge Mode: Staff Dashboard</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Clinical schedules, adherence & email outbox
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => launchJudgeMode('family')}
              className="w-full p-3 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-600/80 text-left transition-all flex items-center justify-between group"
            >
              <div>
                <div className="font-bold text-xs text-purple-300 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>Launch Judge Mode: Family View</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Remote weekly adherence digests & alerts
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Random Case Generator EXCLUSIVELY for Judges */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-500/40 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-300 flex items-center gap-1.5">
                <Dices className="w-4 h-4 text-amber-400" />
                <span>Global Clinical Case Generator</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">4 Global Profiles</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug">
              Instantly populates diverse test cases across <strong>Indian</strong> (Ramesh Iyer), <strong>Western</strong> (Arthur Pendelton), <strong>East Asian</strong> (Mei-Ling Zhou), and <strong>Hispanic</strong> (Elena Rodriguez) backgrounds:
            </p>

            <button
              type="button"
              onClick={() => generateNewRandomJudgeCase()}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Dices className="w-4 h-4 text-slate-950" />
              <span>Generate New Random Case</span>
            </button>

            <div className="text-[10px] text-center text-slate-400 pt-1">
              Active Case: <strong className="text-white">{patient.name}</strong> ({patient.conditions.join(', ')})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
