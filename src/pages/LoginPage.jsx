import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, loginWithGoogle } from '../services/authService';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2, Brain, Timer, BarChart3, Target, Zap, BookOpen } from 'lucide-react';

const features = [
  {
    icon: '⏱️',
    bg: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(124,58,237,0.08))',
    title: 'Pomodoro Focus Timer',
    desc: 'Deep work sessions with AI-powered breaks',
  },
  {
    icon: '📊',
    bg: 'linear-gradient(135deg, rgba(6,182,212,0.25), rgba(6,182,212,0.08))',
    title: 'Smart Analytics',
    desc: 'Visualise your study patterns & progress',
  },
  {
    icon: '🎯',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(16,185,129,0.08))',
    title: 'Goal Tracking',
    desc: 'Set milestones and celebrate every win',
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginUser(email, password);
      toast.success('Welcome back! 🎉');
      navigate('/');
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth.*\)\.?/, ''));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      await loginWithGoogle();
      toast.success('Welcome back! 🎉');
      navigate('/');
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth.*\)\.?/, ''));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left feature panel */}
      <div className="auth-feature-panel">
        <div className="auth-grid-dots" />

        <div className="auth-feature-logo">
          <div className="auth-logo-icon-lg">🧠</div>
          <div>
            <div className="auth-brand-title">StudyMind AI</div>
            <div className="auth-brand-sub">Smart Study Companion</div>
          </div>
        </div>

        <h1 className="auth-hero-heading">
          Master your<br />
          <span style={{
            background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            learning journey
          </span>
        </h1>
        <p className="auth-hero-sub">
          The AI-powered study companion that transforms how you learn — smarter sessions, deeper insights, and unstoppable momentum.
        </p>

        <div className="auth-features">
          {features.map(f => (
            <div key={f.title} className="auth-feature-item">
              <div className="auth-feature-icon" style={{ background: f.bg }}>
                {f.icon}
              </div>
              <div className="auth-feature-text">
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div style={{ width: '100%', maxWidth: 400 }}>
          {/* Mobile logo */}
          <div className="auth-logo-sm" style={{ marginBottom: 32 }}>
            <div className="auth-logo-icon" style={{ display: 'none' }}>🧠</div>
          </div>

          <h2 className="auth-form-title">Welcome back</h2>
          <p className="auth-form-subtitle">
            Sign in to continue your learning journey
          </p>

          {/* Google button */}
          <button
            id="google-login-btn"
            className="google-btn"
            onClick={handleGoogle}
            disabled={googleLoading}
          >
            {googleLoading ? (
              <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M16.51 8H8.98v3h4.28c-.31 1.48-1.14 2.73-2.44 3.57v2.95h3.96c2.31-2.13 3.65-5.27 3.65-9.01 0-.61-.06-1.2-.17-1.51z"/>
                <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-3.96-2.95c-.82.55-1.87.87-3.34.87-2.57 0-4.74-1.73-5.52-4.06H.35v3.05C1.67 15.08 5.07 17 8.98 17z"/>
                <path fill="#FBBC05" d="M3.46 10.92A5.8 5.8 0 0 1 3.15 9c0-.66.11-1.3.31-1.92V4.03H.35A9 9 0 0 0 0 9c0 1.47.36 2.85.95 4.08l3.1-2.28-.59.12z"/>
                <path fill="#EA4335" d="M8.98 3.58c1.32 0 2.5.45 3.43 1.34l2.58-2.58C13.95.89 12.14 0 8.98 0 5.07 0 1.67 1.92.35 4.97l3.11 2.42c.78-2.33 2.95-3.81 5.52-3.81z"/>
              </svg>
            )}
            Continue with Google
          </button>

          <div className="auth-divider">or continue with email</div>

          {error && <div className="error-msg" style={{ marginBottom: 16 }}>{error}</div>}

          <form onSubmit={handleLogin} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="login-password">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="login-password"
                    className="form-input"
                    type={showPw ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{ paddingRight: 46 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    style={{
                      position: 'absolute', right: 13, top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none', border: 'none',
                      color: 'var(--text-muted)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center',
                      transition: 'color 0.15s',
                    }}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="btn btn-primary w-full btn-lg"
              disabled={loading}
              style={{ marginTop: 22, borderRadius: 'var(--radius-md)' }}
            >
              {loading
                ? <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
                : null}
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="auth-footer">
            Don't have an account?{' '}
            <Link to="/signup">Create one free</Link>
          </div>

          <div style={{
            marginTop: 28,
            padding: '12px 16px',
            background: 'rgba(124,58,237,0.07)',
            border: '1px solid rgba(124,58,237,0.15)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textAlign: 'center',
            lineHeight: 1.5,
          }}>
            🔒 Your data is encrypted and secure. We never share your information.
          </div>
        </div>
      </div>
    </div>
  );
}
