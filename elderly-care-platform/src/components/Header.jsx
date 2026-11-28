import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse,
  Stethoscope,
  Users,
  Clock,
  Mail,
  AlertTriangle,
  LogOut,
  Bell,
  Activity,
  Dices,
  Gavel
} from 'lucide-react';

export default function Header() {
  const {
    currentUser,
    isJudgeMode,
    generateNewRandomJudgeCase,
    logoutUser,
    patient,
    emailOutbox,
    setIsOutboxOpen,
    simulateMissedDose,
    activeToast
  } = useApp();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getRoleBadge = () => {
    if (currentUser?.role === 'elderly') {
      return {
        label: 'Patient View',
        color: 'bg-blue-600 text-white',
        icon: HeartPulse
      };
    }
    if (currentUser?.role === 'caretaker') {
      return {
        label: 'Clinical Staff',
        color: 'bg-emerald-600 text-white',
        icon: Stethoscope
      };
    }
    return {
      label: 'Family Monitor',
      color: 'bg-purple-600 text-white',
      icon: Users
    };
  };

  const badge = getRoleBadge();
  const Icon = badge.icon;

  return (
    <>
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
        <div className="w-full px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/50 text-base sm:text-xl">
              🩺
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black tracking-tight font-heading text-white">
                  Elder Care Form
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 ${badge.color}`}>
                  <Icon className="w-3 h-3" />
                  <span>{badge.label}</span>
                </span>
                {isJudgeMode && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                    <Gavel className="w-3 h-3 text-amber-400" />
                    <span>Judge Mode</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <span>Patient: <strong className="text-white font-semibold">{patient.name}</strong></span>
                {patient.conditions.length > 0 && (
                  <span className="hidden lg:inline-flex items-center gap-1 text-[11px] bg-slate-800 border border-slate-700 px-2 py-0.2 rounded-md text-blue-300 truncate max-w-sm">
                    <Activity className="w-3 h-3 text-blue-400 shrink-0" />
                    {patient.conditions.join(', ')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Center: Live Time & Judge Mode Only Generator */}
          <div className="hidden lg:flex items-center gap-2.5">
            {isJudgeMode && (
              <button
                onClick={() => generateNewRandomJudgeCase()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-slate-950 border border-amber-500/60 text-xs font-bold transition-all shadow-sm"
                title="Cycle Random Cases (Indian, Western, East Asian, Hispanic)"
              >
                <Dices className="w-3.5 h-3.5" />
                <span>Generate New Random Case</span>
              </button>
            )}

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-300 text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Judge Simulation Action: Simulate Missed Dose */}
            <button
              onClick={simulateMissedDose}
              title="Test real-time proactive email & notification trigger"
              className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <AlertTriangle className="w-3.5 h-3.5 animate-bounce shrink-0" />
              <span className="hidden sm:inline">Simulate Missed Dose</span>
              <span className="sm:hidden">Missed</span>
            </button>

            {/* Email Outbox Drawer Trigger */}
            <button
              onClick={() => setIsOutboxOpen(true)}
              className="relative flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-xs transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="hidden md:inline">Alert Outbox</span>
              <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-blue-600 text-white">
                {emailOutbox.length}
              </span>
            </button>

            {/* User identity & Single Logout Button */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
              <div className="hidden sm:block text-right">
                <span className="text-[11px] font-bold text-white block leading-tight truncate max-w-[120px]">
                  {currentUser?.name}
                </span>
                <span className="text-[10px] text-slate-400 font-mono block leading-tight truncate max-w-[120px]">
                  {currentUser?.email}
                </span>
              </div>

              <button
                onClick={logoutUser}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-300 font-bold text-xs transition-colors"
                title="Log out and return to Login Portal"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Toast Notification */}
      {activeToast && (
        <div className="fixed bottom-4 right-4 z-50 max-w-md w-full p-3.5 rounded-2xl shadow-2xl border-2 flex items-start gap-3 transition-all animate-slide-up bg-slate-900 border-slate-700 text-white">
          <div className="p-2 rounded-xl bg-blue-600 text-white shrink-0">
            <Bell className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-xs text-white">{activeToast.title}</h4>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{activeToast.message}</p>
          </div>
        </div>
      )}
    </>
  );
}
