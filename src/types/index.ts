// 场景类型
type SceneType = 'work' | 'study' | 'exercise' | 'meditation' | 'cooking';

// 倒计时状态
type TimerState = 'idle' | 'running' | 'paused' | 'completed';

// 预设配置
interface Preset {
  id: string;
  name: string;
  duration: number; // 秒
  scene: SceneType;
  color: string;
  icon: string;
}

// 倒计时历史记录
interface TimerHistory {
  id: string;
  presetId: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  scene: SceneType;
  completed: boolean;
}

// 应用设置
interface AppSettings {
  soundEnabled: boolean;
  notificationEnabled: boolean;
  autoStartNext: boolean;
  theme: 'light' | 'dark' | 'auto';
}

// 倒计时配置
interface TimerConfig {
  duration: number;
  scene: SceneType;
  label?: string;
}

// 音频配置
interface AudioConfig {
  enabled: boolean;
  volume: number;
  sound: 'bell' | 'chime' | 'beep';
}

export type {
  SceneType,
  TimerState,
  Preset,
  TimerHistory,
  AppSettings,
  TimerConfig,
  AudioConfig
};