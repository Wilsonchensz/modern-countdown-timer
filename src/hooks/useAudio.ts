import { useEffect, useRef, useCallback } from 'react';

interface UseAudioProps {
  enabled?: boolean;
  volume?: number;
}

export const useAudio = ({ enabled = true, volume = 0.5 }: UseAudioProps = {}) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!enabled) return;

    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.connect(audioContextRef.current.destination);
      gainNodeRef.current.gain.value = volume;
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [enabled]);

  const playSound = useCallback((type: 'bell' | 'chime' | 'beep' = 'bell') => {
    if (!enabled || !audioContextRef.current || !gainNodeRef.current) return;

    const audioContext = audioContextRef.current;
    const gainNode = gainNodeRef.current;

    // 确保音频上下文已启动
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    oscillator.connect(gainNode);

    switch (type) {
      case 'bell':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.5);
        gainNode.gain.setValueAtTime(volume * 0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        break;
      case 'chime':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.3);
        gainNode.gain.setValueAtTime(volume * 0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        break;
      case 'beep':
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
        gainNode.gain.setValueAtTime(volume * 0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        break;
    }

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }, [enabled, volume]);

  const playNotification = useCallback(() => {
    // 播放提醒音效
    playSound('bell');
    
    // 如果支持，显示浏览器通知
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('时间到了！', {
        body: '您的倒计时已完成',
        icon: '/favicon.ico',
        badge: '/favicon.ico',
      });
    }
  }, [playSound]);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  return {
    playSound,
    playNotification,
    requestNotificationPermission,
  };
};