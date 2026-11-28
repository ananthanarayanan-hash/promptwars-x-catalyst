import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckCircle2,
  Clock,
  Volume2,
  AlertOctagon,
  Sun,
  Sunset,
  Moon,
  Check,
  RotateCcw,
  Activity,
  Mail,
  ShieldAlert
} from 'lucide-react';

export default function SeniorMode() {
  const {
    patient,
    medications,
    markDose,
    speakText,
    stats,
    setIsEmergencyModalOpen,
    triggerEmergencyAlert
  } = useApp();

  const caretaker = patient.emergencyContacts[0] || { name: 'Sarah Jenkins, RN', email: 's.jenkins@massgeneralbrigham.org' };
  const family = patient.emergencyContacts[1] || { name: 'David Pendelton', email: 'david.pendelton@techcorp.io' };

  const getSlotIcon = (slot) => {
    switch (slot.toLowerCase()) {
      case 'morning':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'afternoon':
        return <Sun className="w-5 h-5 text-orange-400" />;
      case 'evening':
        return <Sunset className="w-5 h-5 text-rose-400" />;
      case 'night':
        return <Moon className="w-5 h-5 text-indigo-400" />;
      default:
        return <Clock className="w-5 h-5 text-blue-400" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'taken':
        return {
          label: '✓ TAKEN',
          badgeClass: 'bg-emerald-600 text-white border-2 border-emerald-400',
          cardClass: 'border-emerald-500 bg-emerald-950/30'
        };
      case 'missed':
        return {
          label: '✕ MISSED',
          badgeClass: 'bg-rose-600 text-white border-2 border-rose-400 animate-pulse',
          cardClass: 'border-rose-500 bg-rose-950/40'
        };
      case 'upcoming':
      default:
        return {
          label: '⏳ UPCOMING',
          badgeClass: 'bg-amber-400 text-slate-950 border-2 border-amber-300 font-black',
          cardClass: 'border-slate-700 bg-slate-800/90'
        };
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] w-full overflow-hidden bg-slate-950 text-slate-100 flex flex-col p-2.5 sm:p-4 justify-between select-none">
      {/* Top Banner Row: Patient Greeting & Instant Alert Staff Button */}
      <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl px-4 py-2.5 sm:px-6 sm:py-3 shadow-lg flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-lg">
            👴
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {patient.name}
              </h1>
              <span className="text-xs font-bold text-slate-400">({patient.age} yrs)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-300 font-semibold mt-0.5">
              <Activity className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="truncate max-w-[280px] sm:max-w-md">
                Active Diagnoses: {patient.conditions.join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Adherence Metric Bar */}
        <div className="hidden lg:flex items-center gap-4 bg-slate-800/80 px-4 py-1.5 rounded-xl border border-slate-700">
          <div className="text-center">
            <span className="text-xs uppercase font-bold text-slate-400 block">Daily Doses</span>
            <span className="text-base font-black text-white">{stats.taken} of {stats.total} Taken</span>
          </div>
          <div className="w-24 bg-slate-700 h-3 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${(stats.taken / (stats.total || 1)) * 100}%` }}
            />
          </div>
          <span className="text-sm font-black text-emerald-400">{stats.adherenceRate}%</span>
        </div>

        {/* Giant Urgent Emergency Button */}
        <button
          onClick={triggerEmergencyAlert}
          className="h-12 sm:h-14 px-4 sm:px-6 rounded-xl bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-black text-sm sm:text-base uppercase tracking-wider shadow-lg flex items-center gap-2.5 transition-all animate-emergency border-2 border-white"
        >
          <AlertOctagon className="w-6 h-6 animate-bounce shrink-0" />
          <div className="text-left">
            <div className="leading-tight">ALERT STAFF VIA EMAIL</div>
            <div className="text-[10px] text-red-100 font-medium lowercase">to {caretaker.email}</div>
          </div>
        </button>
      </div>

      {/* Main Medications Grid: ZERO SCROLL, FILLS 100% REMAINING HEIGHT */}
      <div className="flex-1 my-2.5 sm:my-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 sm:gap-3.5 overflow-hidden">
        {medications.map((med) => {
          const badge = getStatusBadge(med.status);
          const isTaken = med.status === 'taken';
          const isMissed = med.status === 'missed';

          return (
            <div
              key={med.id}
              className={`rounded-2xl border-3 p-3 sm:p-4 flex flex-col justify-between shadow-md transition-all ${badge.cardClass}`}
            >
              {/* Card Top: Slot, Time & Status Badge */}
              <div>
                <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-700/60 mb-2">
                  <div className="flex items-center gap-1.5">
                    {getSlotIcon(med.timeSlot)}
                    <span className="text-xs sm:text-sm font-black text-white">
                      {med.scheduledTime}
                    </span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black uppercase tracking-wider ${badge.badgeClass}`}>
                    {badge.label}
                  </span>
                </div>

                {/* Medicine Title & Generic */}
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                  {med.name}
                </h3>
                <p className="text-xs font-bold text-slate-300 mt-0.5">
                  {med.genericName} • <span className="text-blue-400">{med.dosage}</span>
                </p>

                {/* Pill Shape Box */}
                <div className="mt-2 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700 text-[11px] text-slate-300 flex items-center justify-between">
                  <span>Look for:</span>
                  <strong className="text-white font-bold truncate max-w-[150px]">{med.shape}</strong>
                </div>

                {/* Plain-Language Senior Instructions */}
                <div className="mt-2 p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 leading-snug">
                  <span className="text-[10px] font-bold uppercase text-blue-400 block mb-0.5">Directions:</span>
                  "{med.seniorInstructions}"
                </div>
              </div>

              {/* Card Bottom: Action Targets */}
              <div className="pt-2 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 font-semibold">{med.mealRelation}</span>
                  <button
                    onClick={() => speakText(`Directions for ${med.name}: ${med.seniorInstructions}`)}
                    className="p-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-300 border border-blue-700"
                    title="Read Aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {!isTaken ? (
                  <button
                    onClick={() => markDose(med.id, 'taken')}
                    className="w-full h-12 sm:h-14 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-base sm:text-lg uppercase tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all border-2 border-emerald-400"
                  >
                    <Check className="w-6 h-6 stroke-[3]" />
                    <span>MARK AS TAKEN</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-900/60 border border-emerald-500 text-emerald-200">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Taken at {med.takenAt}</span>
                    </div>
                    <button
                      onClick={() => markDose(med.id, 'upcoming')}
                      className="text-xs text-slate-300 hover:text-white underline font-semibold flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Undo
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Bar: Zero-scroll footer info */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-2 flex flex-wrap items-center justify-between text-xs text-slate-400 shrink-0 gap-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-slate-300">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            Alerts routed to: <strong className="text-white">{caretaker.email}</strong> & <strong className="text-white">{family.email}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => speakText(`Patient ${patient.name}. You have ${stats.total} scheduled medications today. ${stats.taken} are confirmed taken.`)}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 font-bold flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Read Summary Aloud</span>
          </button>
        </div>
      </div>
    </div>
  );
}
