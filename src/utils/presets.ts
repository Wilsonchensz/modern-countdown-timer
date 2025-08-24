import type { Preset } from '../types';

export const presets: Preset[] = [
  {
    id: 'pomodoro-25',
    name: '番茄工作法',
    duration: 25 * 60, // 25分钟
    scene: 'work',
    color: 'work',
    icon: '🍅',
  },
  {
    id: 'pomodoro-break-5',
    name: '短休息',
    duration: 5 * 60, // 5分钟
    scene: 'work',
    color: 'work',
    icon: '☕',
  },
  {
    id: 'study-45',
    name: '深度学习',
    duration: 45 * 60, // 45分钟
    scene: 'study',
    color: 'study',
    icon: '📚',
  },
  {
    id: 'exercise-30',
    name: '运动训练',
    duration: 30 * 60, // 30分钟
    scene: 'exercise',
    color: 'exercise',
    icon: '💪',
  },
  {
    id: 'meditation-10',
    name: '冥想放松',
    duration: 10 * 60, // 10分钟
    scene: 'meditation',
    color: 'meditation',
    icon: '🧘',
  },
  {
    id: 'cooking-15',
    name: '烹饪计时',
    duration: 15 * 60, // 15分钟
    scene: 'cooking',
    color: 'cooking',
    icon: '🍳',
  },
  {
    id: 'quick-5',
    name: '快速提醒',
    duration: 5 * 60, // 5分钟
    scene: 'work',
    color: 'work',
    icon: '⏰',
  },
  {
    id: 'long-focus-60',
    name: '长时专注',
    duration: 60 * 60, // 60分钟
    scene: 'study',
    color: 'study',
    icon: '🎯',
  },
];

export const getSceneConfig = (scene: string) => {
  const configs = {
    work: {
      name: '工作',
      gradient: 'gradient-work',
      icon: '💼',
      description: '专注工作，提高效率',
    },
    study: {
      name: '学习',
      gradient: 'gradient-study',
      icon: '📖',
      description: '深度学习，知识积累',
    },
    exercise: {
      name: '运动',
      gradient: 'gradient-exercise',
      icon: '🏃',
      description: '活力运动，健康生活',
    },
    meditation: {
      name: '冥想',
      gradient: 'gradient-meditation',
      icon: '🌸',
      description: '内心平静，放松身心',
    },
    cooking: {
      name: '烹饪',
      gradient: 'gradient-cooking',
      icon: '🥘',
      description: '美食时光，烹饪乐趣',
    },
  };
  return configs[scene as keyof typeof configs] || configs.work;
};