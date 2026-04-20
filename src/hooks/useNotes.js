import { useState, useEffect, useCallback } from 'react';
import { getNotes, addNote, updateNote, deleteNote } from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const useNotes = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getNotes(user.uid);
      setNotes(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const handleAdd = useCallback(async (data) => {
    if (!user) return;
    const id = await addNote(user.uid, data);
    setNotes(prev => [{ id, uid: user.uid, pinned: false, ...data }, ...prev]);
  }, [user]);

  const handleUpdate = useCallback(async (id, data) => {
    await updateNote(id, data);
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...data } : n));
  }, []);

  const handleDelete = useCallback(async (id) => {
    await deleteNote(id);
    setNotes(prev => prev.filter(n => n.id !== id));
  }, []);

  const handlePin = useCallback(async (id, pinned) => {
    await updateNote(id, { pinned });
    setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned } : n));
  }, []);

  return { notes, loading, addNote: handleAdd, updateNote: handleUpdate, deleteNote: handleDelete, pinNote: handlePin };
};
