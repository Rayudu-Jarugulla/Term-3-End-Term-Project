import { useState, useMemo } from 'react';
import { useNotes } from '../hooks/useNotes';
import { useSubjects } from '../hooks/useSubjects';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
  Plus, Search, Pin, Trash2, Edit3, X, Loader2,
  FileText, Star, Tag, StickyNote
} from 'lucide-react';

const NOTE_COLORS = [
  { label: 'Default', value: '', accent: 'var(--glass-border)' },
  { label: 'Violet',  value: 'rgba(124,58,237,0.09)',  accent: 'rgba(124,58,237,0.35)' },
  { label: 'Cyan',    value: 'rgba(6,182,212,0.09)',   accent: 'rgba(6,182,212,0.35)' },
  { label: 'Green',   value: 'rgba(16,185,129,0.09)',  accent: 'rgba(16,185,129,0.35)' },
  { label: 'Amber',   value: 'rgba(245,158,11,0.09)',  accent: 'rgba(245,158,11,0.35)' },
  { label: 'Pink',    value: 'rgba(236,72,153,0.09)',  accent: 'rgba(236,72,153,0.35)' },
];

/* ─── Note Modal ─── */
function NoteModal({ note, subjects, onClose, onSave }) {
  const editing = !!note;
  const [form, setForm] = useState(note
    ? { title: note.title, content: note.content||'', subjectId: note.subjectId||'', color: note.color||'', tags: (note.tags||[]).join(', ') }
    : { title: '', content: '', subjectId: '', color: '', tags: '' }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    try {
      const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      await onSave({ ...form, tags });
      onClose();
    } catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 560 }}>
        <div className="modal-header">
          <h2 className="modal-title">{editing ? '✏️ Edit Note' : '📝 New Note'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input className="form-input" value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="Note title…" required autoFocus />
            </div>

            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea className="form-textarea" value={form.content}
                onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                placeholder="Write your notes here…" style={{ minHeight: 150 }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <select className="form-input form-select" value={form.subjectId}
                  onChange={e => setForm(f => ({ ...f, subjectId: e.target.value }))}>
                  <option value="">No subject</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Card Color</label>
                <div style={{ display: 'flex', gap: 7, marginTop: 4, flexWrap: 'wrap' }}>
                  {NOTE_COLORS.map(c => (
                    <button key={c.value} type="button" onClick={() => setForm(f => ({ ...f, color: c.value }))}
                      title={c.label}
                      style={{
                        width: 24, height: 24, borderRadius: '50%',
                        background: c.value || 'var(--bg-elevated)',
                        border: `2px solid ${form.color === c.value ? c.accent : 'var(--glass-border)'}`,
                        cursor: 'pointer',
                        boxShadow: form.color === c.value ? `0 0 8px ${c.accent}` : 'none',
                        transform: form.color === c.value ? 'scale(1.18)' : 'scale(1)',
                        transition: 'all 0.15s',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tags <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none' }}>(comma separated)</span></label>
              <input className="form-input" value={form.tags}
                onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                placeholder="e.g. exam, important, chapter-3" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> : null}
              {editing ? 'Save Changes' : 'Create Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Note Card ─── */
function NoteCard({ note, subjects, onEdit, onDelete, onPin }) {
  const subjectName = subjects.find(s => s.id === note.subjectId)?.name;
  const subjectIcon = subjects.find(s => s.id === note.subjectId)?.icon;
  const colorConfig = NOTE_COLORS.find(c => c.value === note.color) || NOTE_COLORS[0];

  const dateStr = note.createdAt?.toDate
    ? format(note.createdAt.toDate(), 'MMM d, yyyy')
    : note.createdAt ? format(new Date(note.createdAt), 'MMM d, yyyy') : '';

  return (
    <div
      className={`note-card ${note.pinned ? 'pinned' : ''}`}
      style={{
        background: note.color ? note.color : 'var(--bg-card)',
        borderColor: note.pinned ? 'rgba(245,158,11,0.35)' : (note.color ? colorConfig.accent : 'var(--glass-border)'),
        cursor: 'pointer',
      }}
      onClick={() => onEdit(note)}
    >
      {note.pinned && <Pin size={13} className="note-pin" />}

      <div className="note-title" style={{ paddingRight: note.pinned ? 24 : 0 }}>
        {note.title}
      </div>

      {note.content && <div className="note-content">{note.content}</div>}

      {note.tags?.length > 0 && (
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10 }}>
          {note.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '0.67rem', padding: '2px 8px',
              background: 'rgba(124,58,237,0.14)', color: 'var(--primary-light)',
              borderRadius: 'var(--radius-full)', fontWeight: 700,
              border: '1px solid rgba(124,58,237,0.25)',
            }}>#{tag}</span>
          ))}
        </div>
      )}

      <div className="note-meta">
        {subjectName && (
          <span className="badge badge-cyan" style={{ fontSize: '0.67rem' }}>
            {subjectIcon} {subjectName}
          </span>
        )}
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{dateStr}</span>

        <button
          className="btn btn-ghost btn-icon btn-sm"
          style={{ padding: 4, color: note.pinned ? 'var(--warning)' : 'var(--text-muted)' }}
          onClick={e => { e.stopPropagation(); onPin(note.id, !note.pinned); }}
          title={note.pinned ? 'Unpin' : 'Pin'}
        >
          <Star size={13} style={{ fill: note.pinned ? 'var(--warning)' : 'transparent' }} />
        </button>

        <button
          className="btn btn-danger btn-icon btn-sm"
          style={{ padding: 4 }}
          onClick={e => { e.stopPropagation(); onDelete(note.id); }}
          title="Delete"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function NotesPage() {
  const { notes, loading, addNote, updateNote, deleteNote, pinNote } = useNotes();
  const { subjects } = useSubjects();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  const pinnedCount = notes.filter(n => n.pinned).length;

  const filtered = useMemo(() => {
    let arr = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    if (search) arr = arr.filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      (n.content || '').toLowerCase().includes(search.toLowerCase()) ||
      (n.tags || []).some(t => t.toLowerCase().includes(search.toLowerCase()))
    );
    if (filterSubject) arr = arr.filter(n => n.subjectId === filterSubject);
    return arr;
  }, [notes, search, filterSubject]);

  const handleDelete = async (id) => {
    await deleteNote(id);
    toast.success('Note deleted');
  };

  const handleSave = async (data) => {
    if (!modal || modal === 'add') {
      await addNote(data);
      toast.success('Note created! 📝');
    } else {
      await updateNote(modal.id, data);
      toast.success('Note updated!');
    }
  };

  return (
    <div className="page-container animate-fade">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>My Notes</h1>
            <p>
              <span style={{ color: 'var(--warning-light)', fontWeight: 700 }}>{pinnedCount}</span> pinned ·{' '}
              <span style={{ color: 'var(--primary-light)', fontWeight: 700 }}>{notes.length}</span> total notes
            </p>
          </div>
          <button className="btn btn-primary" id="add-note-btn" onClick={() => setModal('add')}>
            <Plus size={16} /> New Note
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
          <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
            <Search size={16} className="search-icon" />
            <input
              className="form-input"
              style={{ paddingLeft: 42 }}
              placeholder="Search notes, tags…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-input form-select"
            style={{ width: 190 }}
            value={filterSubject}
            onChange={e => setFilterSubject(e.target.value)}
          >
            <option value="">All subjects</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
          </select>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="spinner-container"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>{search || filterSubject ? 'No matching notes' : 'No notes yet'}</h3>
          <p>
            {search || filterSubject
              ? 'Try adjusting your search or filter.'
              : 'Capture your first idea, lecture note, or study insight.'}
          </p>
          {!search && !filterSubject && (
            <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setModal('add')}>
              <Plus size={15} /> Create First Note
            </button>
          )}
        </div>
      ) : (
        <div className="grid-auto">
          {filtered.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              subjects={subjects}
              onEdit={setModal}
              onDelete={handleDelete}
              onPin={async (id, pinned) => { await pinNote(id, pinned); }}
            />
          ))}
        </div>
      )}

      {modal && (
        <NoteModal
          note={modal === 'add' ? null : modal}
          subjects={subjects}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
