import { useState, useEffect, useRef, useCallback } from 'react';

const MODES = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60
};

export const useTimer = (onSessionComplete) => {
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearTimer();
            setIsRunning(false);
            if (mode === 'pomodoro') {
              setSessionCount(c => c + 1);
              onSessionComplete && onSessionComplete(MODES.pomodoro / 60);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [isRunning, mode, clearTimer, onSessionComplete]);

  const switchMode = useCallback((newMode) => {
    clearTimer();
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(MODES[newMode]);
  }, [clearTimer]);

  const toggle = useCallback(() => setIsRunning(r => !r), []);

  const reset = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setTimeLeft(MODES[mode]);
  }, [mode, clearTimer]);

  const progress = 1 - timeLeft / MODES[mode];

  return { mode, timeLeft, isRunning, sessionCount, progress, toggle, reset, switchMode };
};
