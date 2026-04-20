import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { StudyProvider } from './context/StudyContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import SubjectsPage from './pages/SubjectsPage';
import TimerPage from './pages/TimerPage';
import NotesPage from './pages/NotesPage';
import GoalsPage from './pages/GoalsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProfilePage from './pages/ProfilePage';
import './index.css';
import './styles/globals.css';

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <StudyProvider>
            <Toaster
              position="top-right"
              gutter={10}
              toastOptions={{
                duration: 3500,
                style: {
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--glass-border-md)',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.868rem',
                  fontWeight: 500,
                  borderRadius: '14px',
                  boxShadow: 'var(--shadow-md)',
                  padding: '14px 18px',
                  maxWidth: '380px',
                  lineHeight: 1.5,
                },
                success: {
                  iconTheme: { primary: '#10b981', secondary: '#fff' },
                  style: { borderColor: 'rgba(16,185,129,0.25)' },
                },
                error: {
                  iconTheme: { primary: '#ef4444', secondary: '#fff' },
                  style: { borderColor: 'rgba(239,68,68,0.25)' },
                },
              }}
            />
            <Routes>
              <Route path="/login"  element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <AppLayout><DashboardPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/subjects" element={
                <ProtectedRoute>
                  <AppLayout><SubjectsPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/timer" element={
                <ProtectedRoute>
                  <AppLayout><TimerPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/notes" element={
                <ProtectedRoute>
                  <AppLayout><NotesPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/goals" element={
                <ProtectedRoute>
                  <AppLayout><GoalsPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute>
                  <AppLayout><AnalyticsPage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <AppLayout><ProfilePage /></AppLayout>
                </ProtectedRoute>
              } />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </StudyProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
