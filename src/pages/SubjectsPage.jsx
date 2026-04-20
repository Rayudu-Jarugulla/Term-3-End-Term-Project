import { useState, useMemo } from 'react';
import { useSubjects } from '../hooks/useSubjects';
import toast from 'react-hot-toast';
import {
  Plus, BookOpen, Trash2, Edit3, ChevronDown, ChevronUp,
  Star, Search, X, Loader2, Layers, Tag, GraduationCap
} from 'lucide-react';

const COLORS = [
  '#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444',
  '#ec4899','#8b5cf6','#14b8a6','#f97316','#6366f1',
];
const ICONS  = ['📚','🔬','💻','🎨','🌍','🧮','📖','⚗️','🏛️','🎵','🧠','🔭','🖥️','📐','🌐'];
const CATEGORIES = ['Science', 'Arts', 'Tech', 'Math', 'Language', 'History', 'Other'];

/* ─── Subject Modal ─── */
function SubjectModal({ subject, onClose, onSave }) {
  const editing = !!subject;
  const [form, setForm] = useState(
    subject
      ? { name: subject.name, category: subject.category||'Other', color: subject.color||COLORS[0], icon: subject.icon||'📚', description: subject.description||'' }
      : { name: '', category: 'Other', color: COLORS[0], icon: '📚', description: '' }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setLoading(true);
    try { await onSave(form); onClose(); }
    catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <h2 className="modal-title">{editing ? 'Edit Subject' : '✨ Add New Subject'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Preview */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 16px',
              background: `${form.color}18`,
              border: `1px solid ${form.color}35`,
              borderRadius: 'var(--radius-md)',
              marginBottom: 4,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${form.color}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', flexShrink: 0,
              }}>{form.icon}</div>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                  {form.name || 'Subject name'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{form.category}</div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject Name</label>
              <input className="form-input" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Machine Learning" required />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input form-select" value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Icon</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ICONS.map(ico => (
                  <button key={ico} type="button" onClick={() => setForm(f => ({ ...f, icon: ico }))} style={{
                    width: 42, height: 42, borderRadius: 10, fontSize: '1.25rem',
                    background: form.icon === ico ? `${form.color}22` : 'var(--bg-elevated)',
                    border: `2px solid ${form.icon === ico ? form.color : 'var(--glass-border)'}`,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s', transform: form.icon === ico ? 'scale(1.12)' : 'scale(1)',
                  }}>{ico}</button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Color</label>
              <div className="color-swatches">
                {COLORS.map(c => (
                  <button key={c} type="button"
                    onClick={() => setForm(f => ({ ...f, color: c }))}
                    className={`color-swatch ${form.color === c ? 'selected' : ''}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description (optional)</label>
              <textarea className="form-textarea" value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="What will you study in this subject?"
                style={{ minHeight: 70 }} />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> : null}
              {editing ? 'Save Changes' : 'Add Subject'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Topic Modal ─── */
function TopicModal({ topic, onClose, onSave }) {
  const editing = !!topic;
  const [form, setForm] = useState(
    topic ? { name: topic.name, mastery: topic.mastery||1, notes: topic.notes||'' }
          : { name: '', mastery: 1, notes: '' }
  );
  const [loading, setLoading] = useState(false);

  const masteryColors = ['','#ef4444','#f59e0b','#06b6d4','#10b981','#7c3aed'];
  const masteryLabels = ['','Beginner','Familiar','Comfortable','Proficient','Expert'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setLoading(true);
    try { await onSave(form); onClose(); }
    catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editing ? 'Edit Topic' : 'Add Topic'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Topic Name</label>
              <input className="form-input" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Neural Networks" required />
            </div>

            <div className="form-group">
              <label className="form-label">Mastery Level</label>
              {/* Visual mastery selector */}
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                {[1,2,3,4,5].map(n => (
                  <button key={n} type="button" onClick={() => setForm(f => ({ ...f, mastery: n }))}
                    style={{
                      flex: 1, height: 40, borderRadius: 'var(--radius-sm)',
                      background: form.mastery >= n ? `${masteryColors[n]}20` : 'var(--bg-elevated)',
                      border: `1.5px solid ${form.mastery >= n ? masteryColors[n] : 'var(--glass-border)'}`,
                      color: form.mastery >= n ? masteryColors[n] : 'var(--text-muted)',
                      cursor: 'pointer', fontWeight: 800, fontSize: '0.85rem',
                      transition: 'all 0.15s',
                    }}>{n}</button>
                ))}
              </div>
              <div style={{
                marginTop: 8, fontSize: '0.76rem', fontWeight: 700,
                color: masteryColors[form.mastery],
              }}>
                ★ {masteryLabels[form.mastery]}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notes (optional)</label>
              <textarea className="form-textarea" value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                placeholder="Key points, formulas, resources…"
                style={{ minHeight: 80 }} />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> : null}
              {editing ? 'Save' : 'Add Topic'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Subject Card ─── */
function SubjectCard({ subject, topics, onEdit, onDelete, onAddTopic, onEditTopic, onDeleteTopic }) {
  const [expanded, setExpanded] = useState(false);
  const [topicModal, setTopicModal] = useState(null);
  const avgMastery = topics.length
    ? (topics.reduce((a, t) => a + (t.mastery||1), 0) / topics.length).toFixed(1)
    : 0;
  const masteryPct = topics.length ? Math.round((Number(avgMastery) / 5) * 100) : 0;

  return (
    <div className="subject-card" style={{ position: 'relative' }}>
      {/* Color bar */}
      <div className="subject-color-bar" style={{
        background: subject.color || 'var(--primary)',
        boxShadow: `0 0 12px ${subject.color || 'var(--primary)'}60`,
      }} />

      <div className="subject-card-header" style={{ paddingTop: 22 }}>
        <div className="subject-icon-wrapper" style={{ background: `${subject.color || '#7c3aed'}22` }}>
          {subject.icon || '📚'}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="subject-name">{subject.name}</div>
          <div className="subject-category">
            <Tag size={10} />{subject.category || 'Other'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onEdit(subject)} title="Edit">
            <Edit3 size={14} />
          </button>
          <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDelete(subject.id)} title="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div style={{ padding: '0 20px 18px' }}>
        {subject.description && (
          <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.55 }}>
            {subject.description}
          </p>
        )}

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <span className="badge badge-purple"><Layers size={10} />{topics.length} topics</span>
          {topics.length > 0 && (
            <span className="badge badge-amber"><Star size={10} />{avgMastery} mastery</span>
          )}
        </div>

        {/* Mastery progress */}
        {topics.length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 5 }}>
              <span>Avg. Mastery</span>
              <span style={{ color: subject.color, fontWeight: 700 }}>{masteryPct}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{
                width: `${masteryPct}%`,
                background: `linear-gradient(90deg, ${subject.color}aa, ${subject.color})`,
              }} />
            </div>
          </div>
        )}

        {/* Topics toggle */}
        <button
          className="btn btn-ghost btn-sm w-full"
          style={{ justifyContent: 'space-between', marginBottom: expanded ? 12 : 0 }}
          onClick={() => setExpanded(v => !v)}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <GraduationCap size={13} /> Topics
          </span>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {expanded && (
          <div>
            {topics.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '12px 0' }}>
                No topics yet — add your first!
              </p>
            ) : topics.map((t, i) => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 0',
                borderBottom: i < topics.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{t.name}</div>
                  <div style={{ display: 'flex', gap: 2, marginTop: 4 }}>
                    {[1,2,3,4,5].map(n => (
                      <Star key={n} size={11} style={{
                        color: n <= (t.mastery||1) ? 'var(--warning)' : 'var(--text-muted)',
                        fill: n <= (t.mastery||1) ? 'var(--warning)' : 'transparent',
                      }} />
                    ))}
                  </div>
                </div>
                <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setTopicModal(t)}>
                  <Edit3 size={12} />
                </button>
                <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDeleteTopic(subject.id, t.id)}>
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            <button
              className="btn btn-secondary btn-sm w-full"
              style={{ marginTop: 10 }}
              onClick={() => setTopicModal('add')}
            >
              <Plus size={13} /> Add Topic
            </button>
          </div>
        )}
      </div>

      {topicModal && (
        <TopicModal
          topic={topicModal !== 'add' ? topicModal : null}
          onClose={() => setTopicModal(null)}
          onSave={async (data) => {
            if (topicModal === 'add') {
              await onAddTopic(subject.id, data);
              toast.success('Topic added! 📘');
            } else {
              await onEditTopic(subject.id, topicModal.id, data);
              toast.success('Topic updated!');
            }
          }}
        />
      )}
    </div>
  );
}

/* ─── Main Page ─── */
export default function SubjectsPage() {
  const {
    subjects, topicsMap, loading,
    addSubject, updateSubject, deleteSubject,
    addTopic, updateTopic, deleteTopic, totalTopics,
  } = useSubjects();

  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() =>
    subjects.filter(s => s.name.toLowerCase().includes(search.toLowerCase())),
    [subjects, search]
  );

  const handleDelete = async (id) => {
    if (!confirm('Delete this subject and all its topics?')) return;
    await deleteSubject(id);
    toast.success('Subject deleted');
  };

  const handleSave = async (data) => {
    if (modal === 'add') {
      await addSubject(data);
      toast.success('Subject added! 🎉');
    } else {
      await updateSubject(modal.id, data);
      toast.success('Subject updated!');
    }
  };

  return (
    <div className="page-container animate-fade">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Subjects & Topics</h1>
            <p>
              <span style={{ color: 'var(--primary-light)', fontWeight: 700 }}>{subjects.length}</span> subjects ·{' '}
              <span style={{ color: 'var(--accent-light)', fontWeight: 700 }}>{totalTopics}</span> topics tracked
            </p>
          </div>
          <button className="btn btn-primary" id="add-subject-btn" onClick={() => setModal('add')}>
            <Plus size={16} /> Add Subject
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 22, alignItems: 'center' }}>
          <div className="search-bar" style={{ flex: 1, maxWidth: 380 }}>
            <Search size={16} className="search-icon" />
            <input
              className="form-input"
              style={{ paddingLeft: 42 }}
              placeholder="Search subjects…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {search && (
            <button className="btn btn-ghost btn-sm" onClick={() => setSearch('')}>
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="spinner-container"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <h3>{search ? 'No results found' : 'No subjects yet'}</h3>
          <p>
            {search
              ? `No subjects match "${search}". Try a different search.`
              : 'Add your first subject to start tracking topics and mastery progress.'}
          </p>
          {!search && (
            <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setModal('add')}>
              <Plus size={15} /> Add Your First Subject
            </button>
          )}
        </div>
      ) : (
        <div className="grid-auto">
          {filtered.map(s => (
            <SubjectCard
              key={s.id}
              subject={s}
              topics={topicsMap[s.id] || []}
              onEdit={setModal}
              onDelete={handleDelete}
              onAddTopic={addTopic}
              onEditTopic={updateTopic}
              onDeleteTopic={deleteTopic}
            />
          ))}
        </div>
      )}

      {modal && (
        <SubjectModal
          subject={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
