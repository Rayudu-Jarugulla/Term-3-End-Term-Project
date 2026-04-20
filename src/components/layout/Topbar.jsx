import { useLocation } from 'react-router-dom';
import { Bell, Search, Cpu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const pageTitles = {
  '/':          { title: 'Dashboard',          emoji: '🏠', subtitle: 'Your learning overview' },
  '/subjects':  { title: 'Subjects & Topics',  emoji: '📚', subtitle: 'Manage your curriculum' },
  '/timer':     { title: 'Study Timer',         emoji: '⏱️', subtitle: 'Pomodoro focus sessions' },
  '/notes':     { title: 'My Notes',            emoji: '📝', subtitle: 'Capture your knowledge' },
  '/goals':     { title: 'Goals & Milestones',  emoji: '🎯', subtitle: 'Track your objectives' },
  '/analytics': { title: 'Analytics',           emoji: '📊', subtitle: 'Study patterns & insights' },
  '/profile':   { title: 'Profile Settings',    emoji: '👤', subtitle: 'Manage your account' },
};

export default function Topbar() {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const page = pageTitles[location.pathname] || { title: 'StudyMind AI', emoji: '🧠', subtitle: 'Smart Study Companion' };

  return (
    <header className="topbar">
      {/* Page info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
        <div style={{
          width: 36, height: 36, flexShrink: 0,
          background: 'linear-gradient(135deg, var(--primary-soft), var(--accent-soft))',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem',
        }}>
          {page.emoji}
        </div>
        <div style={{ minWidth: 0 }}>
          <h2 className="topbar-title" style={{ marginBottom: 0 }}>{page.title}</h2>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 1 }}>
            {page.subtitle}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="topbar-actions">
        {/* Search */}
        <div className="topbar-search" style={{ display: 'flex' }}>
          <Search size={13} />
          <span style={{ fontSize: '0.8rem' }}>Quick search…</span>
          <span style={{
            marginLeft: 8, padding: '1px 6px',
            background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)',
            fontSize: '0.65rem', color: 'var(--text-muted)',
            fontFamily: "'JetBrains Mono', monospace",
          }}>⌘K</span>
        </div>

        {/* Notification */}
        <button className="topbar-btn" title="Notifications" id="topbar-notifications-btn">
          <Bell size={15} />
        </button>

        {/* ── THEME TOGGLE ── */}
        <button
          id="theme-toggle-btn"
          className="theme-toggle"
          onClick={toggleTheme}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
        >
          <div className="theme-toggle-track">
            <span style={{ opacity: isDark ? 0.4 : 1 }}>☀️</span>
            <span style={{ opacity: isDark ? 1 : 0.4 }}>🌙</span>
          </div>
          <div className="theme-toggle-thumb">
            {isDark ? '🌙' : '☀️'}
          </div>
        </button>

        {/* AI badge */}
        <div className="topbar-badge">
          <Cpu size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
          AI Powered
        </div>
      </div>
    </header>
  );
}
