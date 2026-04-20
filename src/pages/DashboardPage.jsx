import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSessions } from '../hooks/useSessions';
import { useSubjects } from '../hooks/useSubjects';
import { useGoals } from '../hooks/useGoals';
import { format, isToday, startOfDay } from 'date-fns';
import {
  Clock, BookOpen, Target, Flame, TrendingUp,
  Timer, ChevronRight, Zap, Award, Calendar, ArrowRight
} from 'lucide-react';

function StatCard({ icon: Icon, value, label, colorClass, change, delay = 0 }) {
  return (
    <div className="stat-card animate-up" style={{ animationDelay: `${delay}ms` }}>
      <div className={`stat-icon ${colorClass}`}><Icon size={22} /></div>
      <div style={{ flex: 1 }}>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        {change && (
          <div className="stat-change up">
            <TrendingUp size={11} />{change}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickAction({ to, icon, label, desc, color, delay = 0 }) {
  return (
    <Link to={to} style={{ textDecoration: 'none' }}>
      <div
        className="animate-up"
        style={{
          padding: '18px',
          background: 'var(--bg-card)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          transition: 'all 0.25s ease',
          cursor: 'pointer',
          animationDelay: `${delay}ms`,
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)';
          e.currentTarget.style.transform = 'translateY(-3px)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.08)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--glass-border)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div style={{
          width: 44, height: 44,
          borderRadius: 'var(--radius-md)',
          background: color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.3rem', flexShrink: 0,
        }}>
          {icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 2 }}>{label}</div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{desc}</div>
        </div>
        <ArrowRight size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const { sessions } = useSessions();
  const { subjects, totalTopics } = useSubjects();
  const { goals } = useGoals();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? '☀️ Good morning' : hour < 17 ? '👋 Good afternoon' : '🌙 Good evening';
  const firstName = (user?.displayName || 'Student').split(' ')[0];

  const stats = useMemo(() => {
    const todaySessions = sessions.filter(s => {
      const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt || 0);
      return isToday(d);
    });
    const todayMinutes = todaySessions.reduce((a, s) => a + (s.durationMinutes || 0), 0);
    const totalMinutes = sessions.reduce((a, s) => a + (s.durationMinutes || 0), 0);

    const daySet = new Set(sessions.map(s => {
      const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt || 0);
      return startOfDay(d).toDateString();
    }));
    let streak = 0;
    let d = new Date();
    while (daySet.has(startOfDay(d).toDateString())) {
      streak++;
      d.setDate(d.getDate() - 1);
    }

    return {
      todayHours: (todayMinutes / 60).toFixed(1),
      todaySessions: todaySessions.length,
      totalHours: Math.round(totalMinutes / 60),
      todayMinutes,
      streak,
    };
  }, [sessions]);

  const recentSessions = sessions.slice(0, 5);
  const activeGoals = goals.filter(g => !g.completed).slice(0, 3);
  const completedGoals = goals.filter(g => g.completed).length;

  const dailyGoalHours = profile?.dailyGoalHours || 4;
  const dailyProgress = Math.min((stats.todayMinutes / (dailyGoalHours * 60)) * 100, 100);

  return (
    <div className="page-container animate-fade">
      {/* Welcome Banner */}
      <div className="dashboard-welcome">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="welcome-greeting">{greeting},</div>
          <div className="welcome-title">
            {firstName}&nbsp;<span className="welcome-emoji">✨</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
            <div className="streak-badge">
              <Flame size={13} />
              {stats.streak} day streak
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {format(new Date(), 'EEEE, MMMM d, yyyy')}
            </span>
          </div>

          {/* Daily goal progress */}
          <div style={{ marginTop: 20, maxWidth: 340 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 7 }}>
              <span>Daily Goal Progress</span>
              <span style={{ color: 'var(--primary-light)', fontWeight: 700 }}>{stats.todayHours}h / {dailyGoalHours}h</span>
            </div>
            <div className="progress-bar" style={{ height: 6, background: 'rgba(255,255,255,0.08)' }}>
              <div className="progress-fill" style={{ width: `${dailyProgress}%` }} />
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/timer" className="btn btn-primary btn-lg" id="start-session-btn">
              <Timer size={16} />
              Start Study Session
            </Link>
            <Link to="/subjects" className="btn btn-secondary btn-lg">
              <BookOpen size={16} />
              My Subjects
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4 stagger" style={{ marginBottom: 28 }}>
        <StatCard icon={Clock}   value={`${stats.todayHours}h`} label="Today's Study" colorClass="purple" change="Active"  delay={0} />
        <StatCard icon={Zap}     value={stats.todaySessions}    label="Sessions Today" colorClass="cyan"               delay={60} />
        <StatCard icon={BookOpen} value={subjects.length}        label="Subjects"        colorClass="green"             delay={120} />
        <StatCard icon={Flame}   value={stats.streak}           label="Day Streak"      colorClass="amber"             delay={180} />
      </div>

      {/* Two-col: Goals + Sessions */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Active Goals */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem' }}>Active Goals</h3>
              <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {completedGoals} completed total
              </p>
            </div>
            <Link to="/goals" className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              View all <ChevronRight size={13} />
            </Link>
          </div>

          {activeGoals.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)' }}>
              <Target size={30} style={{ margin: '0 auto 8px', opacity: 0.35 }} />
              <p style={{ fontSize: '0.84rem', marginBottom: 10 }}>No active goals yet</p>
              <Link to="/goals" className="btn btn-primary btn-sm">Add Goal</Link>
            </div>
          ) : activeGoals.map((goal, i) => (
            <div key={goal.id} style={{
              padding: '13px 0',
              borderBottom: i < activeGoals.length - 1 ? '1px solid var(--border)' : 'none',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>{goal.title}</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${goal.progress || 0}%` }} />
                </div>
              </div>
              <span style={{
                fontSize: '0.73rem', color: 'var(--primary-light)',
                fontWeight: 800, minWidth: 36, textAlign: 'right',
                fontFamily: 'Space Grotesk',
              }}>
                {goal.progress || 0}%
              </span>
            </div>
          ))}
        </div>

        {/* Recent Sessions */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem' }}>Recent Sessions</h3>
              <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {stats.totalHours}h total studied
              </p>
            </div>
            <Link to="/analytics" className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              Analytics <ChevronRight size={13} />
            </Link>
          </div>

          {recentSessions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)' }}>
              <Clock size={30} style={{ margin: '0 auto 8px', opacity: 0.35 }} />
              <p style={{ fontSize: '0.84rem', marginBottom: 10 }}>No sessions yet</p>
              <Link to="/timer" className="btn btn-primary btn-sm">Start Timer</Link>
            </div>
          ) : recentSessions.map((s, i) => {
            const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date();
            return (
              <div key={s.id} style={{
                padding: '11px 0',
                borderBottom: i < recentSessions.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 38, height: 38,
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.18), rgba(6,182,212,0.08))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Timer size={16} style={{ color: 'var(--primary-light)' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.84rem', fontWeight: 600,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {s.subjectName || 'Study Session'}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 1 }}>
                    {format(d, 'MMM d, h:mm a')}
                  </div>
                </div>
                <span className="badge badge-purple">{s.durationMinutes || 25}m</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions + Summary Row */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Quick actions */}
        <div>
          <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.95rem', marginBottom: 14, color: 'var(--text-secondary)' }}>
            Quick Actions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <QuickAction to="/notes"     icon="📝" label="Take a Note"         desc="Capture ideas quickly"                color="linear-gradient(135deg,rgba(6,182,212,0.2),rgba(6,182,212,0.06))"    delay={0} />
            <QuickAction to="/subjects"  icon="📚" label="Manage Subjects"     desc="Add topics and track mastery"        color="linear-gradient(135deg,rgba(16,185,129,0.2),rgba(16,185,129,0.06))"   delay={60} />
            <QuickAction to="/analytics" icon="📊" label="View Analytics"      desc="Deep dive into your study patterns"  color="linear-gradient(135deg,rgba(245,158,11,0.2),rgba(245,158,11,0.06))"   delay={120} />
          </div>
        </div>

        {/* Summary stats */}
        <div>
          <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.95rem', marginBottom: 14, color: 'var(--text-secondary)' }}>
            Your Summary
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {[
              { icon: <Award size={22} />, value: completedGoals, label: 'Goals Done', color: 'var(--warning)' },
              { icon: <BookOpen size={22} />, value: totalTopics, label: 'Topics', color: 'var(--accent)' },
              { icon: <Calendar size={22} />, value: sessions.length, label: 'Sessions', color: 'var(--success)' },
              { icon: <Clock size={22} />, value: `${stats.totalHours}h`, label: 'Total Study', color: 'var(--primary-light)' },
            ].map(({ icon, value, label, color }) => (
              <div key={label} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '18px',
                textAlign: 'center',
                transition: 'all 0.25s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ color, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.04em' }}>{value}</div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
