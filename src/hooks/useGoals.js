import { useState, useEffect, useCallback } from 'react';
import { getGoals, addGoal, updateGoal, deleteGoal } from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const useGoals = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGoals = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getGoals(user.uid);
      setGoals(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchGoals(); }, [fetchGoals]);

  const handleAdd = useCallback(async (data) => {
    if (!user) return;
    const id = await addGoal(user.uid, data);
    setGoals(prev => [{ id, uid: user.uid, completed: false, progress: 0, ...data }, ...prev]);
  }, [user]);

  const handleUpdate = useCallback(async (id, data) => {
    await updateGoal(id, data);
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...data } : g));
  }, []);

  const handleDelete = useCallback(async (id) => {
    await deleteGoal(id);
    setGoals(prev => prev.filter(g => g.id !== id));
  }, []);

  const handleComplete = useCallback(async (id, completed) => {
    await updateGoal(id, { completed, progress: completed ? 100 : 0 });
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed, progress: completed ? 100 : 0 } : g));
  }, []);

  return { goals, loading, addGoal: handleAdd, updateGoal: handleUpdate, deleteGoal: handleDelete, completeGoal: handleComplete };
};
