import React from 'react';
import { useApp } from './context/AppContext';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import SeniorMode from './components/senior/SeniorMode';
import CaretakerDashboard from './components/caretaker/CaretakerDashboard';
import EmailOutboxModal from './components/caretaker/EmailOutboxModal';
import EmergencyModal from './components/common/EmergencyModal';

export default function App() {
  const { currentUser } = useApp();

  // If no active session, show Login screen
  if (!currentUser) {
    return <LoginScreen />;
  }

  // Full-viewport (100vw × 100vh, overflow-hidden on desktop) layout
  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-950 flex flex-col font-sans select-none">
      <Header />

      <main className="flex-1 w-full overflow-hidden">
        {currentUser.role === 'elderly' ? (
          <SeniorMode />
        ) : (
          <CaretakerDashboard />
        )}
      </main>

      {/* Global Interactive Modals */}
      <EmailOutboxModal />
      <EmergencyModal />
    </div>
  );
}
