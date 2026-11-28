# Elder Care Form - Clinical Medication & Care Management Portal

> Built with React, Vite, Tailwind CSS, and Lucide Icons. Designed with Clinical Modern & High-Contrast principles for elderly accessibility, full-viewport zero-scroll usability, email-exclusive alerting, and exclusive Judge Mode evaluation.

---

## 🌟 Key Architecture & Features

### 1. Dual-Interface Architecture (100vw × 100vh Full-Viewport Zero-Scroll)
- **Elderly Patient Interface**:
  - Engineered to fit 100% inside a single non-scrolling screen (`h-screen overflow-hidden`) with zero wasted margins or empty space.
  - Oversized typography, huge high-contrast color-coded badges: **Emerald Green (Taken)**, **Amber Yellow (Upcoming)**, and **Crimson Red (Missed)**.
  - Giant one-tap **"MARK AS TAKEN"** buttons with speech synthesis audio feedback (`window.speechSynthesis`).
  - Giant **"🚨 ALERT STAFF VIA EMAIL"** button that dispatches priority clinical email notifications to the registered staff and family member.
  - **Zero "Filter by Time" Controls**: All scheduled daily medications are immediately visible without extra clicks or sub-filters.

- **Medical Staff & Family Dashboard**:
  - Full-viewport sidebar layout with real-time adherence analytics and 7-day trend chart.
  - Complete Medication Schedule & Pharmacy Stock Tracker with low-stock alerts.
  - Doctor Appointments manager with clinic addresses and fasting/prep instructions.
  - Interactive **Email Alert Outbox** showing real-time automated notifications.

### 2. Three Distinct Role Logins (Name + Email Only)
- **No Passcodes, No PINs, No Role-Switcher Menus**: Authentication is strictly Name + Email based.
- **Three Dedicated Sign-In Portals**:
  1. **Patient Login**: Simple Name + Email entry jumping directly into the zero-scroll Elderly screen.
  2. **Family Member Login**: Name + Email entry to view care updates and email alerts.
  3. **Medical Staff / Caretaker Login & Intake**: Quick Staff Login AND a dedicated Staff-Only Patient Registration form where staff manually enter Patient Name, Patient Email, Family Email, and Diagnosed Medical Conditions.

### 3. Exclusively Restricted Judge Mode & Global Random Generator
- **Manual Staff Intake**: Staff registration is strictly manual, requiring input of actual patient names, emails, and diagnoses.
- **Judge-Exclusive Generator**: The random data generator is available **exclusively inside Judge Mode**:
  - **"Launch Judge Mode"** buttons for 1-click evaluation of Patient, Staff, and Family portals.
  - **"Generate New Random Case"** button instantly cycles through diverse global clinical cases:
    - **Indian**: Ramesh Iyer (75) - Type-2 Diabetes, Hypertension (Stage 2), Knee Osteoarthritis
    - **Western**: Arthur Pendelton (74) - Hypertension, Type-2 Diabetes, Osteoarthritis
    - **East Asian**: Mei-Ling Zhou (72) - Chronic Kidney Disease (Stage 3), Type-2 Diabetes, Neuropathy
    - **Hispanic**: Elena Rodriguez (76) - Congestive Heart Failure, Atrial Fibrillation, Hyperlipidemia

### 4. Email-Exclusive Alert System
- All alerts (missed doses, upcoming dose reminders, routine confirmations, and emergency SOS) are exclusively email-based.
- Directly routes alerts to registered Staff and Family emails (`caretaker.email` & `family.email`).
- Interactive **Alert Outbox & Email Drawer** logs recipient email, timestamp, subject, and clinical body.
- Prominent **"Simulate Missed Dose"** button available in the top navbar for instant judge evaluation.

---

## 🚀 Running the Project

```bash
# Navigate to the platform directory
cd elderly-care-platform

# Install dependencies
npm install

# Run Vite development server
npm run dev
```

Visit the app at `http://localhost:3000`.
