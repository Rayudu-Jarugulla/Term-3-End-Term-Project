import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration — replace with your own project credentials
const firebaseConfig = {
  apiKey: "AIzaSyCTEHBDoHUJBvC-r50-fBX9ufn7N5vLsnE",
  authDomain: "gen-lang-client-0371203750.firebaseapp.com",
  projectId: "gen-lang-client-0371203750",
  storageBucket: "gen-lang-client-0371203750.firebasestorage.app",
  messagingSenderId: "586866015098",
  appId: "1:586866015098:web:1f0df19c4633e145abb4c3",
  measurementId: "G-1V1LML0HKG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
