import { useState, useMemo } from 'react';
import { useGoals } from '../hooks/useGoals';
import toast from 'react-hot-toast';
import {
  Plus, Target, Trash2, Edit3, CheckCircle, X,
  Loader2, Flame, Trophy, Calendar, Flag
} from 'lucide-react';

const PRIORITIES = ['high', 'medium', 'low'];
const CATEGORIES = ['Academic', 'Study Habit', 'Skill', 'Project', 'Personal', 'Other'];

const PRIORITY_CONFIG = {
  high:   { label: 'High',   emoji: '🔥', class: 'priority-high',   badge: 'badge-red' },
  medium: { label: 'Medium', emoji: '⚡', class: 'priority-medium', badge: 'badge-amber' },
  low:    { label: 'Low',    emoji: '🌱', class: 'priority-low',    badge: 'badge-green' },
};

/* ─── Circular Progress Ring ─── */
function GoalRing({ progress, size = 60 }) {
  const R = size * 0.38;
  const C = 2 * Math.PI * R;
  const dash = C * (1 - (progress || 0) / 100);
  const cx = size / 2;

  return (
    <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="goalGradRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx={cx} cy={cx} r={R} fill="none" stroke="var(--bg-elevated)" strokeWidth="4" />
        <circle
          cx={cx} cy={cx} r={R}
          fill="none"
          stroke={progress >= 100 ? '#10b981' : 'url(#goalGradRing)'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={dash}
          style={{ transition: 'stroke-dashoffset 0.7s ease', filter: 'drop-shadow(0 0 4px rgba(124,58,237,0.5))' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size < 56 ? '0.6rem' : '0.7rem',
        fontWeight: 800,
        fontFamily: 'Space Grotesk',
        color: progress >= 100 ? 'var(--success-light)' : 'var(--text-primary)',
      }}>
        {progress || 0}%
      </div>
    </div>
  );
}

/* ─── Goal Modal ─── */
function GoalModal({ goal, onClose, onSave }) {
  const editing = !!goal;
  const [form, setForm] = useState(goal
    ? { title: goal.title, description: goal.description||'', priority: goal.priority||'medium', category: goal.category||'Academic', targetDate: goal.targetDate||'', progress: goal.progress||0 }
    : { title: '', description: '', priority: 'medium', category: 'Academic', targetDate: '', progress: 0 }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    try { await onSave(form); onClose(); }
    catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editing ? '✏️ Edit Goal' : '🎯 New Goal'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Goal Title</label>
              <input className="form-input" value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Master Data Structures" required autoFocus />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="What does success look like for you?"
                style={{ minHeight: 80 }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                  {PRIORITIES.map(p => {
                    const cfg = PRIORITY_CONFIG[p];
                    return (
                      <button key={p} type="button" onClick={() => setForm(f => ({ ...f, priority: p }))}
                        style={{
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${form.priority === p ? 'rgba(124,58,237,0.5)' : 'var(--glass-border)'}`,
                          background: form.priority === p ? 'rgba(124,58,237,0.12)' : 'var(--bg-elevated)',
                          color: form.priority === p ? 'var(--text-primary)' : 'var(--text-secondary)',
                          cursor: 'pointer', fontSize: '0.83rem', fontWeight: 600,
                          display: 'flex', alignItems: 'center', gap: 8,
                          transition: 'all 0.15s',
                        }}>
                        <span>{cfg.emoji}</span> {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input form-select" value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>

                <div className="form-group" style={{ marginTop: 12 }}>
                  <label className="form-label">Target Date</label>
                  <input className="form-input" type="date" value={form.targetDate}
                    onChange={e => setForm(f => ({ ...f, targetDate: e.target.value }))} />
                </div>
              </div>
            </div>

            {editing && (
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Progress</span>
                  <span style={{ color: 'var(--primary-light)', fontWeight: 800 }}>{form.progress}%</span>
                </label>
                <input type="range" min={0} max={100} value={form.progress}
                  onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))}
                  style={{ width: '100%', accentColor: 'var(--primary)', marginTop: 4 }} />
                <div className="progress-bar" style={{ marginTop: 8 }}>
                  <div className="progress-fill" style={{ width: `${form.progress}%` }} />
                </div>
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> : null}
              {editing ? 'Save Changes' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Goal Card ─── */
function GoalCard({ goal, onEdit, onDelete, onComplete }) {
  const cfg = PRIORITY_CONFIG[goal.priority || 'medium'];

  const daysLeft = goal.targetDate
    ? Math.ceil((new Date(goal.targetDate) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className={`goal-card ${goal.completed ? 'completed' : ''}`}>
      <div className="goal-header">
        <div style={{ flex: 1 }}>
          {/* Badges row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
            <span className={`priority-badge ${cfg.class}`}>
              {cfg.emoji} {cfg.label}
            </span>
            {goal.category && (
              <span className="badge badge-cyan" style={{ fontSize: '0.66rem' }}>{goal.category}</span>
            )}
            {goal.completed && (
              <span className="badge badge-green" style={{ fontSize: '0.66rem' }}>
                <CheckCircle size={9} /> Done
              </span>
            )}
          </div>

          <div className="goal-title">{goal.title}</div>
          {goal.description && <div className="goal-description">{goal.description}</div>}

          {goal.targetDate && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontSize: '0.73rem',
              color: daysLeft !== null && daysLeft < 7 && !goal.completed
                ? 'var(--danger-light)' : 'var(--text-muted)',
              marginTop: 7, fontWeight: daysLeft !== null && daysLeft < 7 ? 700 : 400,
            }}>
              <Calendar size={11} />
              {new Date(goal.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              {daysLeft !== null && !goal.completed && (
                <span style={{
                  marginLeft: 4,
                  color: daysLeft < 0 ? 'var(--danger-light)' : daysLeft < 7 ? 'var(--warning-light)' : 'var(--text-muted)',
                }}>
                  {daysLeft < 0 ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? '· Due today' : `· ${daysLeft}d left`}
                </span>
              )}
            </div>
          )}
        </div>
        <GoalRing progress={goal.progress || 0} size={60} />
      </div>

      {/* Progress bar */}
      <div className="progress-bar" style={{ marginBottom: 14 }}>
        <div className="progress-fill" style={{ width: `${goal.progress || 0}%` }} />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
        <button
          className={`btn btn-sm ${goal.completed ? 'btn-secondary' : 'btn-ghost'}`}
          style={{ color: goal.completed ? 'var(--success-light)' : undefined }}
          onClick={() => onComplete(goal.id, !goal.completed)}
        >
          <CheckCircle size={13} />
          {goal.completed ? 'Undo' : 'Complete'}
        </button>
        <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onEdit(goal)} title="Edit">
          <Edit3 size={13} />
        </button>
        <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDelete(goal.id)} title="Delete">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function GoalsPage() {
  const { goals, loading, addGoal, updateGoal, deleteGoal, completeGoal } = useGoals();
  const [modal, setModal] = useState(null);
  const [filter, setFilter] = useState('active');

  const filtered = useMemo(() => {
    if (filter === 'active') return goals.filter(g => !g.completed);
    if (filter === 'completed') return goals.filter(g => g.completed);
    return goals;
  }, [goals, filter]);

  const stats = useMemo(() => ({
    total:       goals.length,
    completed:   goals.filter(g => g.completed).length,
    high:        goals.filter(g => g.priority === 'high' && !g.completed).length,
    avgProgress: goals.length
      ? Math.round(goals.reduce((a, g) => a + (g.progress || 0), 0) / goals.length)
      : 0,
  }), [goals]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this goal?')) return;
    await deleteGoal(id);
    toast.success('Goal deleted');
  };

  const handleSave = async (data) => {
    if (!modal || modal === 'add') {
      await addGoal(data);
      toast.success('Goal created! 🎯');
    } else {
      await updateGoal(modal.id, data);
      toast.success('Goal updated!');
    }
  };

  const filterTabs = [
    { id: 'all',       label: 'All',       count: goals.length },
    { id: 'active',    label: 'Active',    count: goals.filter(g => !g.completed).length },
    { id: 'completed', label: 'Completed', count: goals.filter(g => g.completed).length },
  ];

  return (
    <div className="page-container animate-fade">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Goals & Milestones</h1>
            <p>Track your learning objectives and celebrate every victory</p>
          </div>
          <button className="btn btn-primary" id="add-goal-btn" onClick={() => setModal('add')}>
            <Plus size={16} /> New Goal
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4 stagger" style={{ marginBottom: 28 }}>
        <div className="stat-card"><div className="stat-icon purple"><Target size={20} /></div><div><div className="stat-value">{stats.total}</div><div className="stat-label">Total Goals</div></div></div>
        <div className="stat-card"><div className="stat-icon green"><Trophy size={20} /></div><div><div className="stat-value">{stats.completed}</div><div className="stat-label">Completed</div></div></div>
        <div className="stat-card"><div className="stat-icon amber"><Flame size={20} /></div><div><div className="stat-value">{stats.high}</div><div className="stat-label">High Priority</div></div></div>
        <div className="stat-card"><div className="stat-icon cyan"><Flag size={20} /></div><div><div className="stat-value">{stats.avgProgress}%</div><div className="stat-label">Avg Progress</div></div></div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
        {filterTabs.map(tab => (
          <button
            key={tab.id}
            className={`btn btn-sm ${filter === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
            <span style={{
              marginLeft: 6, padding: '1px 7px',
              background: filter === tab.id ? 'rgba(255,255,255,0.18)' : 'var(--bg-elevated)',
              borderRadius: 'var(--radius-full)', fontSize: '0.7rem', fontWeight: 800,
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="spinner-container"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{filter === 'completed' ? '🏆' : '🎯'}</div>
          <h3>
            {filter === 'completed' ? 'No completed goals yet' :
             filter === 'active' ? 'No active goals' : 'No goals yet'}
          </h3>
          <p>
            {filter === 'completed'
              ? 'Complete your active goals to see them here!'
              : 'Set meaningful goals and start making unstoppable progress.'}
          </p>
          {filter !== 'completed' && (
            <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setModal('add')}>
              <Plus size={15} /> Create Your First Goal
            </button>
          )}
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map(g => (
            <GoalCard
              key={g.id}
              goal={g}
              onEdit={setModal}
              onDelete={handleDelete}
              onComplete={async (id, completed) => {
                await completeGoal(id, completed);
                toast.success(completed ? '🏆 Goal completed! Amazing!' : 'Goal marked active');
              }}
            />
          ))}
        </div>
      )}

      {modal && (
        <GoalModal
          goal={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
