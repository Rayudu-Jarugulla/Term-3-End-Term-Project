<div align="center">

# 🧠 StudyMind AI

### *Your Intelligent Study Companion*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**StudyMind AI** is a production-grade, AI-powered study companion that transforms the way you learn. Track subjects, manage Pomodoro sessions, set goals, take notes, and gain deep analytics insights — all wrapped in a stunning dark/light UI.

[Live Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password + Google OAuth via Firebase Auth |
| ⏱️ **Pomodoro Timer** | SVG circular timer with focus/break modes & session logging |
| 📚 **Subjects & Topics** | Organize curriculum with color tags, icons & mastery tracking |
| 📝 **Smart Notes** | Rich notes with tags, subject linking & pin-to-top |
| 🎯 **Goal Tracking** | Priority-based goals with progress rings & due-date countdown |
| 📊 **Analytics** | Area, bar & pie charts powered by Recharts |
| 👤 **Profile** | Stats dashboard, daily goal slider & account management |
| 🌓 **Dark / Light Mode** | Two beautiful themes with animated toggle, persisted in localStorage |

---

## 🎨 Design System

### Dark Mode — "Deep Space"
- Deep navy/indigo backgrounds (`#020209` → `#0b0b1e`)
- Glowing **purple** (`#7c3aed`) & **cyan** (`#06b6d4`) accents
- Glassmorphism sidebars, modals & cards with `backdrop-filter`
- Animated shimmer edge lines and floating orbs

### Light Mode — "Aurora"
- Soft lavender background (`#f8f5ff`) with white cards
- Rich **purple** accents (`#6d28d9`) for consistency
- Crystal-clean cards with subtle `box-shadow` elevations
- Same premium animations — adapted for bright surfaces

---

## 🏗️ Tech Stack

```
Frontend:
├── React 19           — UI library
├── React Router v7    — Client-side routing
├── Recharts 3         — Data visualization
├── Lucide React       — Icon library
└── Vite 8             — Build tool & dev server

Backend:
├── Firebase Auth      — Authentication (Email + Google)
├── Cloud Firestore    — Real-time NoSQL database
└── react-hot-toast    — Toast notifications

Styling:
├── Vanilla CSS        — Custom design system
├── CSS Custom Props   — Theme tokens (dark + light)
├── Google Fonts       — Inter, Space Grotesk, JetBrains Mono
└── Glassmorphism      — backdrop-filter effects
```

---

## 🗂️ Project Structure

```
src/
├── context/
│   ├── AuthContext.jsx     # Firebase auth state
│   ├── StudyContext.jsx    # Global study state
│   └── ThemeContext.jsx    # Dark/light theme
│
├── hooks/
│   ├── useTimer.js         # Pomodoro logic
│   ├── useSessions.js      # Session CRUD
│   ├── useSubjects.js      # Subjects + topics CRUD
│   ├── useNotes.js         # Notes CRUD
│   └── useGoals.js         # Goals CRUD
│
├── services/
│   ├── firebase.js         # Firebase initialization
│   ├── authService.js      # Auth operations
│   └── firestoreService.js # All Firestore CRUD
│
├── pages/
│   ├── LoginPage.jsx       # Split-screen auth
│   ├── SignupPage.jsx      # Registration + validation
│   ├── DashboardPage.jsx   # Overview & quick actions
│   ├── TimerPage.jsx       # Pomodoro timer
│   ├── SubjectsPage.jsx    # Subject & topic management
│   ├── NotesPage.jsx       # Note-taking
│   ├── GoalsPage.jsx       # Goal tracking
│   ├── AnalyticsPage.jsx   # Charts & insights
│   └── ProfilePage.jsx     # User settings
│
├── components/layout/
│   ├── Sidebar.jsx         # Navigation sidebar
│   ├── Topbar.jsx          # Header + theme toggle
│   └── ProtectedRoute.jsx  # Route guard
│
├── styles/
│   └── globals.css         # Complete design system
│
└── App.jsx                 # Root routing & providers
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- A Firebase project (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/your-username/studymind-ai.git
cd studymind-ai
npm install
```

### 2. Configure Firebase

**a)** Go to [Firebase Console](https://console.firebase.google.com)

**b)** Create or open your project → ⚙️ Project Settings → Your Apps → Web App

**c)** Copy your config and paste into `src/services/firebase.js`:

```js
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "your-project.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};
```

**d)** Enable these Firebase services:
- **Authentication** → Email/Password + Google
- **Firestore Database** → Create → Start in test mode

**e)** Set Firestore rules (Authentication-gated):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 3. Run Locally

```bash
npm run dev
# Open http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## 🗄️ Firestore Collections

| Collection | Fields |
|---|---|
| `users` | uid, email, displayName, dailyGoalHours, streak, createdAt |
| `sessions` | uid, durationMinutes, subjectId, subjectName, label, type, createdAt |
| `subjects` | uid, name, category, color, icon, description, createdAt |
| `topics` | uid, subjectId, name, mastery (1–5), notes, createdAt |
| `notes` | uid, title, content, subjectId, color, tags[], pinned, createdAt |
| `goals` | uid, title, description, priority, category, targetDate, progress, completed, createdAt |

---

## 🖼️ Screenshots

> Dark Mode — Deep Space Theme

| Dashboard | Timer | Analytics |
|---|---|---|
| ![Dashboard](./screenshots/dashboard-dark.png) | ![Timer](./screenshots/timer-dark.png) | ![Analytics](./screenshots/analytics-dark.png) |

> Light Mode — Aurora Theme

| Login | Goals | Notes |
|---|---|---|
| ![Login](./screenshots/login-light.png) | ![Goals](./screenshots/goals-light.png) | ![Notes](./screenshots/notes-light.png) |

---

## 📐 Advanced React Patterns Used

- **Context API** — `AuthContext`, `StudyContext`, `ThemeContext` for global state
- **Custom Hooks** — `useTimer`, `useSessions`, `useSubjects`, `useNotes`, `useGoals`
- **`useMemo` + `useCallback`** — Optimised derived data and event handlers
- **Compound Components** — Modal + form composition pattern
- **Optimistic UI** — State updates before Firestore confirms
- **Route Guards** — `ProtectedRoute` wrapper with loading state

---

## 🔮 Roadmap

- [ ] AI-generated study tips based on session patterns
- [ ] Collaborative study rooms
- [ ] Flashcard system with spaced repetition
- [ ] Mobile app (React Native)
- [ ] Export data to CSV / PDF
- [ ] Notification reminders (PWA push)

---

## 📄 License

MIT © 2026 StudyMind AI

---

<div align="center">
  <i>Built with ❤️ as an End-Term Project</i><br/>
  <b>React · Firebase · Vite · Recharts</b>
</div>
# Term-3-End-Term-Project
