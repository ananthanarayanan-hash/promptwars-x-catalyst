import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import OverviewTab from './OverviewTab';
import MedicationsTab from './MedicationsTab';
import AppointmentsTab from './AppointmentsTab';
import AiInsightsTab from './AiInsightsTab';
import SettingsTab from './SettingsTab';
import {
  LayoutDashboard,
  Pill,
  Calendar,
  Sparkles,
  Mail,
  Settings,
  HeartPulse,
  Stethoscope,
  Users,
  Dices,
  PlusCircle,
  Menu,
  X
} from 'lucide-react';

export default function CaretakerDashboard() {
  const {
    currentUser,
    isJudgeMode,
    generateNewRandomJudgeCase,
    patient,
    emailOutbox,
    setIsOutboxOpen
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const isStaff = currentUser?.role === 'caretaker';

  const navItems = [
    { id: 'overview', label: 'Overview & Adherence', icon: LayoutDashboard },
    { id: 'medications', label: 'Medication Manager', icon: Pill },
    { id: 'appointments', label: 'Doctor Appointments', icon: Calendar },
    { id: 'insights', label: 'AI Routine & Drug Advisor', icon: Sparkles, badge: 'Smart' },
    { id: 'settings', label: isStaff ? 'Intake & Patient Profile' : 'Patient Profile', icon: Settings }
  ];

  return (
    <div className="h-[calc(100vh-4rem)] sm:h-[calc(100vh-4.5rem)] w-full overflow-hidden bg-slate-50 flex flex-col md:flex-row text-slate-900">
      {/* Mobile Sidebar Toggle Header */}
      <div className="md:hidden bg-slate-900 text-white p-3 flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          {isStaff ? <Stethoscope className="w-4 h-4 text-emerald-400" /> : <Users className="w-4 h-4 text-purple-400" />}
          <span className="font-bold text-xs">
            {isStaff ? 'Clinical Staff In-Charge' : 'Family Member Monitor'}
          </span>
        </div>
        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-1.5 rounded-lg bg-slate-800 text-slate-300"
        >
          {isMobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 p-4 flex flex-col justify-between transform transition-transform duration-200 md:static md:translate-x-0 shrink-0 ${
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-5">
          {/* Patient Quick Info Card */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Monitoring Patient</span>
            <div className="font-bold text-sm text-white mt-0.5">{patient.name}</div>
            <div className="text-xs text-slate-400">Age {patient.age} • {patient.gender}</div>
            <div className="mt-2 pt-2 border-t border-slate-700/60 text-[11px] text-blue-300 font-semibold truncate">
              {patient.conditions.join(', ')}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className="text-[9px] uppercase font-black px-1.5 py-0.5 rounded-md bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Actions */}
        <div className="space-y-2 pt-4 border-t border-slate-800">
          {/* Judge Mode Only: Random Case Generator */}
          {isJudgeMode && (
            <button
              onClick={() => generateNewRandomJudgeCase()}
              className="w-full py-2.5 px-3 rounded-xl bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-slate-950 border border-amber-500/50 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
              title="Exclusively for Judge Mode: Cycle Global Cases"
            >
              <Dices className="w-4 h-4" />
              <span>Generate New Case (Judge)</span>
            </button>
          )}

          <button
            onClick={() => setIsOutboxOpen(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
          >
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              <span>Email Alert Outbox</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px]">
              {emailOutbox.length}
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-3 sm:p-5 lg:p-6 overflow-y-auto">
        {activeTab === 'overview' && <OverviewTab setActiveTab={setActiveTab} />}
        {activeTab === 'medications' && <MedicationsTab />}
        {activeTab === 'appointments' && <AppointmentsTab />}
        {activeTab === 'insights' && <AiInsightsTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </main>
    </div>
  );
}
