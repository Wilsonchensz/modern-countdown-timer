import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface TimerDisplayProps {
  timeLeft: number;
  scene: string;
  className?: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, scene, className }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      minutes: mins.toString().padStart(2, '0'),
      seconds: secs.toString().padStart(2, '0'),
    };
  };

  const { minutes, seconds } = formatTime(timeLeft);

  return (
    <div className={cn('text-center', className)}>
      <motion.div
        className="flex items-baseline justify-center space-x-2"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.span
          className={cn(
            'text-6xl md:text-8xl font-bold tabular-nums',
            scene === 'work' && 'text-work-600',
            scene === 'study' && 'text-study-600',
            scene === 'exercise' && 'text-exercise-600',
            scene === 'meditation' && 'text-meditation-600',
            scene === 'cooking' && 'text-cooking-600'
          )}
          key={minutes}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {minutes}
        </motion.span>
        <motion.span
          className={cn(
            'text-4xl md:text-6xl font-light',
            scene === 'work' && 'text-work-400',
            scene === 'study' && 'text-study-400',
            scene === 'exercise' && 'text-exercise-400',
            scene === 'meditation' && 'text-meditation-400',
            scene === 'cooking' && 'text-cooking-400'
          )}
        >
          :
        </motion.span>
        <motion.span
          className={cn(
            'text-6xl md:text-8xl font-bold tabular-nums',
            scene === 'work' && 'text-work-600',
            scene === 'study' && 'text-study-600',
            scene === 'exercise' && 'text-exercise-600',
            scene === 'meditation' && 'text-meditation-600',
            scene === 'cooking' && 'text-cooking-600'
          )}
          key={seconds}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {seconds}
        </motion.span>
      </motion.div>
    </div>
  );
};