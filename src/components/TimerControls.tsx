import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from './ui/Button';
import type { TimerState } from '../types';

interface TimerControlsProps {
  state: TimerState;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  scene: string;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  state,
  onStart,
  onPause,
  onReset,
  scene,
}) => {
  const getButtonVariant = () => {
    switch (scene) {
      case 'work': return 'bg-work-500 hover:bg-work-600 text-white';
      case 'study': return 'bg-study-500 hover:bg-study-600 text-white';
      case 'exercise': return 'bg-exercise-500 hover:bg-exercise-600 text-white';
      case 'meditation': return 'bg-meditation-500 hover:bg-meditation-600 text-white';
      case 'cooking': return 'bg-cooking-500 hover:bg-cooking-600 text-white';
      default: return 'bg-gray-500 hover:bg-gray-600 text-white';
    }
  };

  return (
    <motion.div
      className="flex items-center justify-center space-x-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {state === 'idle' || state === 'paused' ? (
        <Button
          onClick={onStart}
          className={`w-16 h-16 rounded-full shadow-lg ${getButtonVariant()}`}
          aria-label="开始"
        >
          <Play className="w-6 h-6 ml-1" fill="currentColor" />
        </Button>
      ) : (
        <Button
          onClick={onPause}
          className={`w-16 h-16 rounded-full shadow-lg ${getButtonVariant()}`}
          aria-label="暂停"
        >
          <Pause className="w-6 h-6" fill="currentColor" />
        </Button>
      )}

      <Button
        onClick={onReset}
        className="w-14 h-14 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 shadow-md"
        aria-label="重置"
      >
        <RotateCcw className="w-5 h-5" />
      </Button>
    </motion.div>
  );
};