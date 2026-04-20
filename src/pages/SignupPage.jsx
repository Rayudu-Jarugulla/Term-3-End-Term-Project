import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, loginWithGoogle } from '../services/authService';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: '🧠',
    bg: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(124,58,237,0.08))',
    title: 'AI-Powered Insights',
    desc: 'Smart recommendations based on your learning patterns',
  },
  {
    icon: '📝',
    bg: 'linear-gradient(135deg, rgba(6,182,212,0.25), rgba(6,182,212,0.08))',
    title: 'Smart Notes',
    desc: 'Organize and retrieve knowledge effortlessly',
  },
  {
    icon: '🔥',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(245,158,11,0.08))',
    title: 'Study Streaks',
    desc: 'Build consistency and celebrate daily progress',
  },
];

const perks = ['Free forever plan', 'No credit card required', 'Cancel anytime'];

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await registerUser(form.email, form.password, form.name);
      toast.success('Account created! Welcome to StudyMind AI 🚀');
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
      toast.success('Welcome to StudyMind AI 🚀');
      navigate('/');
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth.*\)\.?/, ''));
    } finally {
      setGoogleLoading(false);
    }
  };

  const pwStrength = form.password.length === 0 ? 0
    : form.password.length < 6 ? 1
    : form.password.length < 10 ? 2 : 3;
  const pwColors = ['', '#ef4444', '#f59e0b', '#10b981'];
  const pwLabels = ['', 'Weak', 'Good', 'Strong'];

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
          Start studying<br />
          <span style={{
            background: 'linear-gradient(135deg, #06b6d4, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            smarter today
          </span>
        </h1>
        <p className="auth-hero-sub">
          Join thousands of students who use StudyMind AI to track progress, build habits, and achieve their academic goals.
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

        {/* Perks */}
        <div style={{
          display: 'flex',
          gap: 20,
          marginTop: 36,
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 1,
        }}>
          {perks.map(p => (
            <div key={p} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: '0.78rem', color: 'var(--text-secondary)',
            }}>
              <CheckCircle2 size={14} style={{ color: 'var(--success-light)', flexShrink: 0 }} />
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div style={{ width: '100%', maxWidth: 400 }}>
          <h2 className="auth-form-title">Create account</h2>
          <p className="auth-form-subtitle">
            Start your intelligent study journey today — free forever
          </p>

          <button
            id="google-signup-btn"
            className="google-btn"
            onClick={handleGoogle}
            disabled={googleLoading}
          >
            {googleLoading
              ? <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
              : <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M16.51 8H8.98v3h4.28c-.31 1.48-1.14 2.73-2.44 3.57v2.95h3.96c2.31-2.13 3.65-5.27 3.65-9.01 0-.61-.06-1.2-.17-1.51z"/>
                  <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-3.96-2.95c-.82.55-1.87.87-3.34.87-2.57 0-4.74-1.73-5.52-4.06H.35v3.05C1.67 15.08 5.07 17 8.98 17z"/>
                  <path fill="#FBBC05" d="M3.46 10.92A5.8 5.8 0 0 1 3.15 9c0-.66.11-1.3.31-1.92V4.03H.35A9 9 0 0 0 0 9c0 1.47.36 2.85.95 4.08l3.1-2.28-.59.12z"/>
                  <path fill="#EA4335" d="M8.98 3.58c1.32 0 2.5.45 3.43 1.34l2.58-2.58C13.95.89 12.14 0 8.98 0 5.07 0 1.67 1.92.35 4.97l3.11 2.42c.78-2.33 2.95-3.81 5.52-3.81z"/>
                </svg>
            }
            Sign up with Google
          </button>

          <div className="auth-divider">or create with email</div>

          {error && <div className="error-msg" style={{ marginBottom: 16 }}>{error}</div>}

          <form onSubmit={handleSignup} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-name">Full Name</label>
                <input
                  id="signup-name"
                  name="name"
                  className="form-input"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-email">Email address</label>
                <input
                  id="signup-email"
                  name="email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-password">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-password"
                    name="password"
                    className="form-input"
                    type={showPw ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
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
                    }}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Password strength */}
                {form.password.length > 0 && (
                  <div style={{ marginTop: 6 }}>
                    <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                      {[1,2,3].map(i => (
                        <div key={i} style={{
                          flex: 1, height: 3, borderRadius: 4,
                          background: i <= pwStrength ? pwColors[pwStrength] : 'var(--bg-elevated)',
                          transition: 'background 0.3s ease',
                        }} />
                      ))}
                    </div>
                    <span style={{ fontSize: '0.72rem', color: pwColors[pwStrength], fontWeight: 600 }}>
                      {pwLabels[pwStrength]}
                    </span>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-confirm">Confirm Password</label>
                <input
                  id="signup-confirm"
                  name="confirm"
                  className="form-input"
                  type="password"
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={handleChange}
                  required
                  style={{
                    borderColor: form.confirm && form.confirm !== form.password
                      ? 'rgba(239,68,68,0.5)' : undefined,
                  }}
                />
                {form.confirm && form.confirm === form.password && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--success-light)', marginTop: 4 }}>
                    <CheckCircle2 size={12} /> Passwords match
                  </div>
                )}
              </div>
            </div>

            <button
              id="signup-submit-btn"
              type="submit"
              className="btn btn-primary w-full btn-lg"
              disabled={loading}
              style={{ marginTop: 22, borderRadius: 'var(--radius-md)' }}
            >
              {loading ? <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} /> : null}
              {loading ? 'Creating account...' : 'Create Free Account →'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
