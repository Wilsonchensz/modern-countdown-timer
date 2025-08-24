import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Preset } from '../types';
import { presets } from '../utils/presets';

interface PresetSelectorProps {
  currentPresetId?: string;
  onPresetSelect: (preset: Preset) => void;
  scene?: string;
  className?: string;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  currentPresetId,
  onPresetSelect,
  scene,
  className,
}) => {
  const filteredPresets = scene 
    ? presets.filter(p => p.scene === scene)
    : presets;

  return (
    <div className={className}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <AnimatePresence>
          {filteredPresets.map((preset) => {
            const isActive = currentPresetId === preset.id;
            
            return (
              <motion.button
                key={preset.id}
                onClick={() => onPresetSelect(preset)}
                className={`
                  p-4 rounded-xl text-center transition-all duration-200 border-2
                  ${isActive 
                    ? 'border-white bg-white/20 text-white' 
                    : 'border-transparent bg-white/10 hover:bg-white/20 text-white/80 hover:text-white'
                  }
                  ${preset.color === 'work' && 'hover:border-work-400'}
                  ${preset.color === 'study' && 'hover:border-study-400'}
                  ${preset.color === 'exercise' && 'hover:border-exercise-400'}
                  ${preset.color === 'meditation' && 'hover:border-meditation-400'}
                  ${preset.color === 'cooking' && 'hover:border-cooking-400'}
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-2xl mb-1">{preset.icon}</div>
                <div className="text-sm font-medium">{preset.name}</div>
                <div className="text-xs opacity-70">
                  {Math.floor(preset.duration / 60)}分钟
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};