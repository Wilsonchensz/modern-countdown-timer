import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface ProgressCircleProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  scene: string;
  className?: string;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  progress,
  size = 200,
  strokeWidth = 8,
  scene,
  className,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  const sceneColors = {
    work: '#3b82f6',
    study: '#f59e0b',
    exercise: '#ef4444',
    meditation: '#22c55e',
    cooking: '#f97316',
  };

  const color = sceneColors[scene as keyof typeof sceneColors] || sceneColors.work;

  return (
    <div className={cn('relative', className)} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-gray-200"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </svg>
      
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-700">
            {Math.round(progress)}%
          </div>
        </div>
      </motion.div>
    </div>
  );
};