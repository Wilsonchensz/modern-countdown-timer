import { useState, useEffect } from 'react';
import type { AppSettings, TimerHistory } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'countdown-timer-settings',
  HISTORY: 'countdown-timer-history',
  LAST_PRESET: 'countdown-timer-last-preset',
};

interface UseStorageReturn {
  settings: AppSettings;
  history: TimerHistory[];
  lastPresetId: string | null;
  saveSettings: (settings: AppSettings) => void;
  addHistory: (history: TimerHistory) => void;
  clearHistory: () => void;
  saveLastPreset: (presetId: string) => void;
}

export const useStorage = (): UseStorageReturn => {
  const [settings, setSettings] = useState<AppSettings>({
    soundEnabled: true,
    notificationEnabled: true,
    autoStartNext: false,
    theme: 'light',
  });

  const [history, setHistory] = useState<TimerHistory[]>([]);
  const [lastPresetId, setLastPresetId] = useState<string | null>(null);

  // 从本地存储加载数据
  useEffect(() => {
    const loadFromStorage = () => {
      try {
        const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (savedSettings) {
          setSettings(JSON.parse(savedSettings));
        }

        const savedHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
        if (savedHistory) {
          setHistory(JSON.parse(savedHistory));
        }

        const savedLastPreset = localStorage.getItem(STORAGE_KEYS.LAST_PRESET);
        if (savedLastPreset) {
          setLastPresetId(savedLastPreset);
        }
      } catch (error) {
        console.error('Failed to load from storage:', error);
      }
    };

    loadFromStorage();
  }, []);

  const saveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const addHistory = (newHistory: TimerHistory) => {
    setHistory(prev => {
      const updated = [newHistory, ...prev];
      // 只保留最近100条记录
      const limited = updated.slice(0, 100);
      
      try {
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(limited));
      } catch (error) {
        console.error('Failed to save history:', error);
      }
      
      return limited;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEYS.HISTORY);
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  };

  const saveLastPreset = (presetId: string) => {
    setLastPresetId(presetId);
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_PRESET, presetId);
    } catch (error) {
      console.error('Failed to save last preset:', error);
    }
  };

  return {
    settings,
    history,
    lastPresetId,
    saveSettings,
    addHistory,
    clearHistory,
    saveLastPreset,
  };
};