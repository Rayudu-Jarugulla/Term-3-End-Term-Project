import { useState, useEffect, useCallback } from 'react';
import { getSessions, logStudySession } from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const useSessions = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getSessions(user.uid);
      setSessions(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const logSession = useCallback(async (data) => {
    if (!user) return;
    const id = await logStudySession(user.uid, data);
    const newSession = { id, uid: user.uid, ...data };
    setSessions(prev => [newSession, ...prev]);
    return newSession;
  }, [user]);

  return { sessions, loading, logSession, refetch: fetchSessions };
};
