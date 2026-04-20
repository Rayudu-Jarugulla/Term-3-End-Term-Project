import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg-base)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Ambient orbs */}
        <div style={{
          position: 'absolute', width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 65%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          borderRadius: '50%', animation: 'float 5s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {/* Animated logo */}
          <div style={{
            width: 64, height: 64,
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            borderRadius: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
            margin: '0 auto 24px',
            boxShadow: '0 12px 40px var(--primary-glow)',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}>
            🧠
          </div>
          <div className="spinner" style={{ margin: '0 auto 16px' }} />
          <p style={{
            color: 'var(--text-secondary)', fontSize: '0.88rem',
            fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600,
            letterSpacing: '-0.01em',
          }}>
            Loading StudyMind AI…
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.76rem', marginTop: 6 }}>
            Preparing your study environment
          </p>
        </div>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}
