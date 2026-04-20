import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSessions } from '../hooks/useSessions';
import { useGoals } from '../hooks/useGoals';
import { useSubjects } from '../hooks/useSubjects';
import { updateUserProfile } from '../services/firestoreService';
import { updateProfile } from 'firebase/auth';
import { auth } from '../services/firebase';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
  User, Mail, Clock, Target, BookOpen, Flame,
  Save, Edit3, Shield, Award, Star, BarChart3,
  Loader2, ExternalLink, Sparkles, Calendar
} from 'lucide-react';

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const { sessions } = useSessions();
  const { goals } = useGoals();
  const { subjects, totalTopics } = useSubjects();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    displayName: user?.displayName || '',
    dailyGoalHours: profile?.dailyGoalHours || 4,
  });

  const totalMin    = sessions.reduce((a, s) => a + (s.durationMinutes || 0), 0);
  const totalHours  = Math.round(totalMin / 60);
  const completedGoals = goals.filter(g => g.completed).length;
  const initials = (user?.displayName || user?.email || 'U')
    .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const joinDate = profile?.createdAt?.toDate
    ? format(profile.createdAt.toDate(), 'MMMM yyyy')
    : 'Recently';

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateProfile(auth.currentUser, { displayName: form.displayName });
      await updateUserProfile(user.uid, { displayName: form.displayName, dailyGoalHours: form.dailyGoalHours });
      await refreshProfile();
      setEditing(false);
      toast.success('Profile updated! ✨');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const statItems = [
    { icon: <Clock size={18} />,    label: 'Hours Studied',     value: `${totalHours}h`,       color: 'var(--primary-light)' },
    { icon: <BarChart3 size={18} />, label: 'Sessions',          value: sessions.length,        color: 'var(--accent-light)' },
    { icon: <Target size={18} />,   label: 'Goals Completed',   value: completedGoals,          color: 'var(--success-light)' },
    { icon: <BookOpen size={18} />, label: 'Subjects',           value: subjects.length,         color: 'var(--warning-light)' },
    { icon: <Star size={18} />,     label: 'Topics Tracked',    value: totalTopics,              color: 'var(--pink)' },
    { icon: <Flame size={18} />,    label: 'Daily Goal',        value: `${form.dailyGoalHours}h`, color: '#f97316' },
  ];

  return (
    <div className="page-container animate-fade">
      {/* Hero */}
      <div className="profile-hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="profile-avatar-xl">{initials}</div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <div style={{
                fontFamily: 'Space Grotesk', fontSize: '1.9rem', fontWeight: 800,
                letterSpacing: '-0.04em', color: 'var(--text-white)',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                {user?.displayName || 'Student'}
                <Sparkles size={18} style={{ color: 'var(--warning-light)', opacity: 0.85 }} />
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={13} />{user?.email}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                <span className="badge badge-purple"><Calendar size={10} />Joined {joinDate}</span>
                {user?.providerData?.[0]?.providerId === 'google.com' && (
                  <span className="badge badge-cyan"><Shield size={10} />Google Account</span>
                )}
                <span className="badge badge-green"><Award size={10} />Active Learner</span>
              </div>
            </div>

            <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
              {!editing ? (
                <button className="btn btn-secondary" onClick={() => setEditing(true)} id="edit-profile-btn">
                  <Edit3 size={14} /> Edit Profile
                </button>
              ) : (
                <>
                  <button className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
                  <button className="btn btn-primary" onClick={handleSave} disabled={saving} id="save-profile-btn">
                    {saving ? <Loader2 size={14} style={{ animation: 'spin 0.8s linear infinite' }} /> : <Save size={14} />}
                    {saving ? 'Saving…' : 'Save'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 24 }}>
        {/* Left: Account info + Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Account Details */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.1))',
                borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <User size={15} style={{ color: 'var(--primary-light)' }} />
              </div>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.97rem' }}>Account Details</h3>
            </div>

            {!editing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { icon: <User size={14} />, label: 'Display Name', value: user?.displayName || '—' },
                  { icon: <Mail size={14} />, label: 'Email', value: user?.email },
                  { icon: <Shield size={14} />, label: 'Provider', value: user?.providerData?.[0]?.providerId === 'google.com' ? 'Google' : 'Email/Password' },
                  { icon: <Calendar size={14} />, label: 'Member Since', value: joinDate },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 14px',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <div style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
                      <div style={{ fontSize: '0.87rem', color: 'var(--text-primary)', fontWeight: 600, marginTop: 2 }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Display Name</label>
                  <input className="form-input" value={form.displayName}
                    onChange={e => setForm(f => ({ ...f, displayName: e.target.value }))}
                    placeholder="Your name" />
                </div>
                <div style={{
                  padding: '12px 14px',
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.84rem', color: 'var(--text-secondary)',
                  display: 'flex', gap: 8, alignItems: 'center',
                }}>
                  <Shield size={13} style={{ flexShrink: 0 }} />
                  Email cannot be changed here for security reasons.
                </div>
              </div>
            )}
          </div>

          {/* Study Settings */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.06))',
                borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Target size={15} style={{ color: 'var(--warning-light)' }} />
              </div>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.97rem' }}>Study Settings</h3>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Daily Study Goal</span>
                <span style={{ color: 'var(--warning-light)', fontWeight: 800 }}>
                  {editing ? form.dailyGoalHours : (profile?.dailyGoalHours || 4)}h / day
                </span>
              </label>
              {editing ? (
                <>
                  <input
                    type="range" min={0.5} max={12} step={0.5}
                    value={form.dailyGoalHours}
                    onChange={e => setForm(f => ({ ...f, dailyGoalHours: Number(e.target.value) }))}
                    style={{ width: '100%', accentColor: 'var(--warning)', marginTop: 8 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    <span>0.5h</span><span>6h</span><span>12h</span>
                  </div>
                </>
              ) : (
                <div style={{ marginTop: 6 }}>
                  <div className="progress-bar" style={{ height: 6 }}>
                    <div className="progress-fill" style={{
                      width: `${Math.min(((profile?.dailyGoalHours || 4) / 12) * 100, 100)}%`,
                      background: 'linear-gradient(90deg, var(--warning), var(--warning-light))',
                    }} />
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 5 }}>
                    Adjust using Edit Profile
                  </div>
                </div>
              )}
            </div>

            {/* Goal presets */}
            {editing && (
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
                  Quick Presets
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[1, 2, 3, 4, 6, 8].map(h => (
                    <button key={h} type="button"
                      className={`btn btn-sm ${form.dailyGoalHours === h ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setForm(f => ({ ...f, dailyGoalHours: h }))}>
                      {h}h
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Achievement stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.06))',
                borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <BarChart3 size={15} style={{ color: 'var(--success-light)' }} />
              </div>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.97rem' }}>Your Achievements</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {statItems.map(({ icon, label, value, color }) => (
                <div key={label} style={{
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ color, opacity: 0.9 }}>{icon}</div>
                  <div style={{
                    fontFamily: 'Space Grotesk', fontSize: '1.55rem', fontWeight: 800,
                    letterSpacing: '-0.05em', color: 'var(--text-white)', lineHeight: 1,
                  }}>{value}</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Account actions */}
          <div className="card">
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <div style={{ width:32,height:32, background:'linear-gradient(135deg,rgba(239,68,68,0.15),rgba(239,68,68,0.04))', borderRadius:'var(--radius-sm)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Shield size={15} style={{ color:'var(--danger-light)' }} />
              </div>
              <h3 style={{ fontFamily:'Space Grotesk', fontWeight:700, fontSize:'0.97rem' }}>Account</h3>
            </div>
            <div style={{
              padding:'14px 16px',
              background:'rgba(239,68,68,0.05)',
              border:'1px solid rgba(239,68,68,0.12)',
              borderRadius:'var(--radius-md)',
              fontSize:'0.83rem',
              color:'var(--text-secondary)',
              lineHeight:1.6,
            }}>
              <strong style={{ color:'var(--text-primary)' }}>Manage your account</strong><br/>
              To delete your account or change your email, please contact support or manage directly through your Firebase console.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
