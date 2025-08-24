import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SceneType } from '../types';
import { getSceneConfig } from '../utils/presets';

interface SceneSelectorProps {
  currentScene: SceneType;
  onSceneChange: (scene: SceneType) => void;
  className?: string;
}

const scenes: SceneType[] = ['work', 'study', 'exercise', 'meditation', 'cooking'];

export const SceneSelector: React.FC<SceneSelectorProps> = ({
  currentScene,
  onSceneChange,
  className,
}) => {
  return (
    <div className={className}>
      <div className="flex space-x-2 overflow-x-auto pb-2">
        <AnimatePresence>
          {scenes.map((scene) => {
            const config = getSceneConfig(scene);
            const isActive = currentScene === scene;

            return (
              <motion.button
                key={scene}
                onClick={() => onSceneChange(scene)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-white shadow-md text-gray-900'
                    : 'bg-white/20 hover:bg-white/30 text-white/70 hover:text-white'
                  }
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{config.icon}</span>
                  <span>{config.name}</span>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};