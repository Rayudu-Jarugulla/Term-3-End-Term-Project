import { createContext, useContext, useState, useCallback } from 'react';

const StudyContext = createContext(null);

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [notes, setNotes] = useState([]);
  const [goals, setGoals] = useState([]);
  const [activeSession, setActiveSession] = useState(null);

  const addSessionToState = useCallback((session) => {
    setSessions(prev => [session, ...prev]);
  }, []);

  return (
    <StudyContext.Provider value={{
      subjects, setSubjects,
      sessions, setSessions, addSessionToState,
      notes, setNotes,
      goals, setGoals,
      activeSession, setActiveSession
    }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
};
