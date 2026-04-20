import { useState, useEffect, useMemo, useCallback } from 'react';
import { getSubjects, addSubject, updateSubject, deleteSubject, getTopics, addTopic, updateTopic, deleteTopic } from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const useSubjects = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [topicsMap, setTopicsMap] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchSubjects = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getSubjects(user.uid);
      setSubjects(data);
      // Fetch topics for each subject
      const map = {};
      await Promise.all(data.map(async (s) => {
        map[s.id] = await getTopics(s.id);
      }));
      setTopicsMap(map);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchSubjects(); }, [fetchSubjects]);

  const handleAddSubject = useCallback(async (data) => {
    if (!user) return;
    const id = await addSubject(user.uid, data);
    setSubjects(prev => [{ id, uid: user.uid, ...data }, ...prev]);
    setTopicsMap(prev => ({ ...prev, [id]: [] }));
  }, [user]);

  const handleUpdateSubject = useCallback(async (id, data) => {
    await updateSubject(id, data);
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  }, []);

  const handleDeleteSubject = useCallback(async (id) => {
    await deleteSubject(id);
    setSubjects(prev => prev.filter(s => s.id !== id));
    setTopicsMap(prev => { const m = { ...prev }; delete m[id]; return m; });
  }, []);

  const handleAddTopic = useCallback(async (subjectId, data) => {
    if (!user) return;
    const id = await addTopic(user.uid, subjectId, data);
    setTopicsMap(prev => ({
      ...prev,
      [subjectId]: [...(prev[subjectId] || []), { id, uid: user.uid, subjectId, ...data }]
    }));
  }, [user]);

  const handleUpdateTopic = useCallback(async (subjectId, topicId, data) => {
    await updateTopic(topicId, data);
    setTopicsMap(prev => ({
      ...prev,
      [subjectId]: (prev[subjectId] || []).map(t => t.id === topicId ? { ...t, ...data } : t)
    }));
  }, []);

  const handleDeleteTopic = useCallback(async (subjectId, topicId) => {
    await deleteTopic(topicId);
    setTopicsMap(prev => ({
      ...prev,
      [subjectId]: (prev[subjectId] || []).filter(t => t.id !== topicId)
    }));
  }, []);

  const totalTopics = useMemo(() =>
    Object.values(topicsMap).reduce((acc, t) => acc + t.length, 0),
    [topicsMap]
  );

  return {
    subjects, topicsMap, loading,
    addSubject: handleAddSubject, updateSubject: handleUpdateSubject, deleteSubject: handleDeleteSubject,
    addTopic: handleAddTopic, updateTopic: handleUpdateTopic, deleteTopic: handleDeleteTopic,
    totalTopics, refetch: fetchSubjects
  };
};
