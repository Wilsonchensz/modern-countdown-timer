import { useState, useEffect, useRef, useCallback } from 'react';
import type { TimerState, TimerConfig } from '../types';

interface UseTimerProps {
  config: TimerConfig;
  onComplete?: () => void;
  onTick?: (remaining: number) => void;
}

interface UseTimerReturn {
  timeLeft: number;
  state: TimerState;
  progress: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  setDuration: (duration: number) => void;
}

export const useTimer = ({ config, onComplete, onTick }: UseTimerProps): UseTimerReturn => {
  const [timeLeft, setTimeLeft] = useState(config.duration);
  const [state, setState] = useState<TimerState>('idle');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const pausedTimeRef = useRef<number>(0);

  const clearInterval = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = useCallback(() => {
    if (state === 'running') return;

    setState('running');
    startTimeRef.current = Date.now() - (config.duration - timeLeft) * 1000;

    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - (startTimeRef.current || 0);
      const remaining = Math.max(0, config.duration - Math.floor(elapsed / 1000));
      
      setTimeLeft(remaining);
      onTick?.(remaining);

      if (remaining === 0) {
        setState('completed');
        clearInterval();
        onComplete?.();
      }
    }, 100);
  }, [config.duration, state, timeLeft, onComplete, onTick]);

  const pause = useCallback(() => {
    if (state !== 'running') return;

    setState('paused');
    clearInterval();
    pausedTimeRef.current = Date.now();
  }, [state]);

  const reset = useCallback(() => {
    clearInterval();
    setState('idle');
    setTimeLeft(config.duration);
    startTimeRef.current = null;
    pausedTimeRef.current = 0;
  }, [config.duration]);

  const setDuration = useCallback((duration: number) => {
    clearInterval();
    setState('idle');
    setTimeLeft(duration);
    startTimeRef.current = null;
    pausedTimeRef.current = 0;
  }, []);

  useEffect(() => {
    setTimeLeft(config.duration);
    reset();
  }, [config.duration, reset]);

  useEffect(() => {
    return () => clearInterval();
  }, []);

  const progress = ((config.duration - timeLeft) / config.duration) * 100;

  return {
    timeLeft,
    state,
    progress,
    start,
    pause,
    reset,
    setDuration,
  };
};