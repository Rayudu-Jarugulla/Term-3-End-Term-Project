import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, BookOpen, Timer, FileText, Target,
  BarChart3, User, LogOut, Sparkles, Zap, BrainCircuit
} from 'lucide-react';

const navItems = [
  { path: '/',          icon: LayoutDashboard, label: 'Dashboard',    color: 'var(--primary-light)' },
  { path: '/subjects',  icon: BookOpen,        label: 'Subjects',     color: 'var(--accent-light)'  },
  { path: '/timer',     icon: Timer,           label: 'Study Timer',  color: 'var(--success-light)', badge: 'Focus' },
  { path: '/notes',     icon: FileText,        label: 'Notes',        color: 'var(--warning-light)' },
  { path: '/goals',     icon: Target,          label: 'Goals',        color: 'var(--pink)'           },
  { path: '/analytics', icon: BarChart3,       label: 'Analytics',    color: 'var(--text-accent)'   },
  { path: '/profile',   icon: User,            label: 'Profile',      color: 'var(--text-secondary)' },
];

export default function Sidebar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success('See you soon! 👋');
      navigate('/login');
    } catch {
      toast.error('Failed to logout');
    }
  };

  const initials = (user?.displayName || user?.email || 'U')
    .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">🧠</div>
        <div>
          <div className="logo-text">StudyMind AI</div>
          <div className="logo-sub">Study Companion</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>

        {navItems.map(({ path, icon: Icon, label, color, badge }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {({ isActive }) => (
              <>
                <div style={{
                  width: 28, height: 28,
                  borderRadius: 7,
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(124,58,237,0.1))'
                    : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}>
                  <Icon
                    size={16}
                    style={{ color: isActive ? color : 'currentColor' }}
                  />
                </div>
                <span style={{ flex: 1 }}>{label}</span>
                {badge && (
                  <span style={{
                    fontSize: '0.6rem',
                    padding: '2px 7px',
                    background: 'rgba(16,185,129,0.15)',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--success-light)',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    border: '1px solid rgba(16,185,129,0.25)',
                  }}>
                    {badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>Account</div>

        <button
          className="nav-item"
          onClick={handleLogout}
          style={{
            width: '100%', textAlign: 'left', background: 'none',
            color: 'var(--danger-light)',
          }}
          id="sidebar-logout-btn"
        >
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: 'rgba(239,68,68,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <LogOut size={15} style={{ color: 'var(--danger-light)' }} />
          </div>
          Logout
        </button>

        {/* AI badge */}
        <div style={{
          margin: '14px 4px 4px',
          padding: '13px 14px',
          background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.05))',
          border: '1px solid rgba(124,58,237,0.18)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, transparent 30%, rgba(124,58,237,0.04))',
            pointerEvents: 'none',
          }} />
          <div style={{
            width: 30, height: 30,
            borderRadius: 8,
            background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.15))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <BrainCircuit size={15} style={{ color: 'var(--primary-light)' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-primary)' }}>AI-Powered</div>
            <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', marginTop: 1 }}>Smart recommendations</div>
          </div>
          <Sparkles size={12} style={{ color: 'var(--warning-light)', flexShrink: 0, opacity: 0.8 }} />
        </div>
      </nav>

      {/* User Card */}
      <div className="sidebar-user">
        <NavLink to="/profile" className="user-card" style={{ textDecoration: 'none' }}>
          <div className="user-avatar">{initials}</div>
          <div className="user-info">
            <div className="user-name">{user?.displayName || 'Student'}</div>
            <div className="user-email">{user?.email}</div>
          </div>
          <Sparkles size={12} style={{ color: 'var(--primary-light)', flexShrink: 0, opacity: 0.7 }} />
        </NavLink>
      </div>
    </aside>
  );
}
