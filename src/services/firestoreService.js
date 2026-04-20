import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, getDoc, query, where, orderBy,
  serverTimestamp, onSnapshot
} from 'firebase/firestore';
import { db } from './firebase';

/* ───────────── SUBJECTS ───────────── */
export const getSubjects = async (uid) => {
  const q = query(collection(db, 'subjects'), where('uid', '==', uid), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addSubject = async (uid, data) => {
  const ref = await addDoc(collection(db, 'subjects'), {
    uid, ...data, createdAt: serverTimestamp()
  });
  return ref.id;
};

export const updateSubject = async (id, data) => {
  await updateDoc(doc(db, 'subjects', id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteSubject = async (id) => {
  await deleteDoc(doc(db, 'subjects', id));
};

/* ───────────── TOPICS ───────────── */
export const getTopics = async (subjectId) => {
  const q = query(collection(db, 'topics'), where('subjectId', '==', subjectId), orderBy('createdAt', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addTopic = async (uid, subjectId, data) => {
  const ref = await addDoc(collection(db, 'topics'), {
    uid, subjectId, ...data, mastery: data.mastery || 1, createdAt: serverTimestamp()
  });
  return ref.id;
};

export const updateTopic = async (id, data) => {
  await updateDoc(doc(db, 'topics', id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteTopic = async (id) => {
  await deleteDoc(doc(db, 'topics', id));
};

/* ───────────── STUDY SESSIONS ───────────── */
export const logStudySession = async (uid, data) => {
  const ref = await addDoc(collection(db, 'sessions'), {
    uid, ...data, createdAt: serverTimestamp()
  });
  return ref.id;
};

export const getSessions = async (uid) => {
  const q = query(collection(db, 'sessions'), where('uid', '==', uid), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

/* ───────────── NOTES ───────────── */
export const getNotes = async (uid) => {
  const q = query(collection(db, 'notes'), where('uid', '==', uid), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addNote = async (uid, data) => {
  const ref = await addDoc(collection(db, 'notes'), {
    uid, ...data, pinned: false, createdAt: serverTimestamp()
  });
  return ref.id;
};

export const updateNote = async (id, data) => {
  await updateDoc(doc(db, 'notes', id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteNote = async (id) => {
  await deleteDoc(doc(db, 'notes', id));
};

/* ───────────── GOALS ───────────── */
export const getGoals = async (uid) => {
  const q = query(collection(db, 'goals'), where('uid', '==', uid), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addGoal = async (uid, data) => {
  const ref = await addDoc(collection(db, 'goals'), {
    uid, ...data, completed: false, progress: 0, createdAt: serverTimestamp()
  });
  return ref.id;
};

export const updateGoal = async (id, data) => {
  await updateDoc(doc(db, 'goals', id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteGoal = async (id) => {
  await deleteDoc(doc(db, 'goals', id));
};

/* ───────────── USER PROFILE ───────────── */
export const updateUserProfile = async (uid, data) => {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() });
};
