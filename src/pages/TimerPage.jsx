import { useState, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useSessions } from '../hooks/useSessions';
import { useSubjects } from '../hooks/useSubjects';
import toast from 'react-hot-toast';
import { Play, Pause, RotateCcw, Coffee, BookOpen, Zap, CheckCircle, Info } from 'lucide-react';

const MODES = {
  pomodoro:   { label: 'Focus',        duration: 25 * 60, color: 'url(#timerGrad)', desc: '25 min deep work' },
  shortBreak: { label: 'Short Break',  duration: 5  * 60, color: '#10b981',         desc: '5 min rest' },
  longBreak:  { label: 'Long Break',   duration: 15 * 60, color: '#06b6d4',         desc: '15 min reset' },
};

function pad(n) { return String(n).padStart(2, '0'); }

const tips = [
  { icon: <Zap size={16} />, title: '25 min', desc: 'Deep focus block', color: 'var(--primary-light)' },
  { icon: <Coffee size={16} />, title: '5 min', desc: 'Short recharge', color: 'var(--success-light)' },
  { icon: <CheckCircle size={16} />, title: '4 rounds', desc: 'Then long break', color: 'var(--accent-light)' },
];

export default function TimerPage() {
  const { subjects } = useSubjects();
  const { logSession } = useSessions();
  const [selectedSubject, setSelectedSubject] = useState('');
  const [sessionLabel, setSessionLabel] = useState('');

  const handleComplete = useCallback(async (minutes) => {
    toast.success(`🎉 Pomodoro complete! ${minutes} min logged.`, { duration: 4000 });
    try {
      const subjectName = subjects.find(s => s.id === selectedSubject)?.name || 'General Study';
      await logSession({
        durationMinutes: minutes,
        subjectId: selectedSubject || null,
        subjectName,
        label: sessionLabel || 'Pomodoro Session',
        type: 'pomodoro',
      });
    } catch { /* fire & forget */ }
  }, [logSession, selectedSubject, sessionLabel, subjects]);

  const { mode, timeLeft, isRunning, sessionCount, progress, toggle, reset, switchMode } = useTimer(handleComplete);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const R = 126;
  const C = 2 * Math.PI * R;
  const strokeDash = C * (1 - progress);

  return (
    <div className="page-container animate-fade">
      <div className="page-header">
        <h1>Study Timer</h1>
        <p>Pomodoro technique — stay focused, stay sharp</p>
      </div>

      <div style={{ maxWidth: 660, margin: '0 auto' }}>
        {/* Mode Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 44 }}>
          <div className="timer-mode-tabs">
            {Object.entries(MODES).map(([key, { label }]) => (
              <button
                key={key}
                className={`timer-mode-tab ${mode === key ? 'active' : ''}`}
                onClick={() => switchMode(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="timer-container">
          {/* Circle Timer */}
          <div className="timer-circle-outer">
            <div className="timer-circle-wrapper">
              <svg className="timer-circle-svg" viewBox="0 0 300 300">
                <defs>
                  <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#8b5cf6" />
                    <stop offset="50%"  stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                {/* Background track */}
                <circle cx="150" cy="150" r={R} className="timer-circle-bg" />
                {/* Inner subtle ring */}
                <circle cx="150" cy="150" r={R - 14} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                {/* Progress arc */}
                <circle
                  cx="150" cy="150" r={R}
                  className="timer-circle-progress"
                  stroke={MODES[mode].color}
                  strokeDasharray={C}
                  strokeDashoffset={strokeDash}
                  filter="url(#glow)"
                />
              </svg>

              <div className="timer-center">
                <div style={{
                  fontSize: '0.68rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--text-muted)',
                  fontWeight: 700,
                  marginBottom: 2,
                }}>
                  {MODES[mode].label}
                </div>
                <div className="timer-display">
                  {pad(minutes)}:{pad(seconds)}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {MODES[mode].desc}
                </div>
                {sessionCount > 0 && (
                  <div style={{
                    marginTop: 8,
                    display: 'flex', alignItems: 'center', gap: 5,
                    fontSize: '0.72rem', color: 'var(--primary-light)',
                    fontWeight: 700,
                    background: 'rgba(124,58,237,0.12)',
                    padding: '3px 10px', borderRadius: 'var(--radius-full)',
                  }}>
                    <Zap size={10} /> Session {sessionCount}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Session dots */}
          <div className="session-count">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`session-dot ${i < sessionCount % 4 ? 'completed' : ''}`} />
            ))}
          </div>

          {/* Controls */}
          <div className="timer-controls">
            <button
              className="btn btn-secondary btn-icon"
              style={{ width: 52, height: 52, borderRadius: '50%' }}
              onClick={reset}
              title="Reset"
            >
              <RotateCcw size={18} />
            </button>

            <button
              className={`timer-play-btn ${isRunning ? 'running' : ''}`}
              onClick={toggle}
              id="timer-toggle-btn"
            >
              {isRunning ? <Pause size={28} /> : <Play size={28} style={{ marginLeft: 3 }} />}
            </button>

            <button
              className="btn btn-secondary btn-icon"
              style={{ width: 52, height: 52, borderRadius: '50%' }}
              title={`${sessionCount} sessions today`}
            >
              <div style={{ fontSize: '0.9rem', fontWeight: 800, fontFamily: 'Space Grotesk', color: 'var(--primary-light)' }}>
                {sessionCount}
              </div>
            </button>
          </div>

          {/* Session config */}
          <div className="session-selector">
            <div className="card" style={{ padding: '22px 24px' }}>
              <h3 style={{
                fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.92rem',
                marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{
                  width: 28, height: 28,
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.1))',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <BookOpen size={14} style={{ color: 'var(--primary-light)' }} />
                </div>
                Session Setup
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    className="form-input form-select"
                    value={selectedSubject}
                    onChange={e => setSelectedSubject(e.target.value)}
                  >
                    <option value="">📚 General Study</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">What are you working on?</label>
                  <input
                    className="form-input"
                    value={sessionLabel}
                    onChange={e => setSessionLabel(e.target.value)}
                    placeholder="e.g. Chapter 5 review, Problem sets..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pomodoro tips */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, width: '100%',
          }}>
            {tips.map(({ icon, title, desc, color }) => (
              <div key={title} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                textAlign: 'center',
                transition: 'all 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ color, marginBottom: 8, opacity: 0.9 }}>{icon}</div>
                <div style={{
                  fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1rem',
                  background: 'linear-gradient(135deg, var(--text-white), var(--text-accent))',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  {title}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
