import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Volume2, VolumeX, Moon, Sun } from 'lucide-react';
import { useTimer } from './hooks/useTimer';
import { useAudio } from './hooks/useAudio';
import { useStorage } from './hooks/useStorage';
import { TimerDisplay } from './components/TimerDisplay';
import { ProgressCircle } from './components/ProgressCircle';
import { TimerControls } from './components/TimerControls';
import { SceneSelector } from './components/SceneSelector';
import { PresetSelector } from './components/PresetSelector';
import { Card } from './components/ui/Card';
import type { SceneType, Preset, TimerHistory } from './types';
import { presets, getSceneConfig } from './utils/presets';

function App() {
  const { settings, history, lastPresetId, saveSettings, addHistory, saveLastPreset } = useStorage();
  
  const [selectedScene, setSelectedScene] = useState<SceneType>('work');
  const [selectedPreset, setSelectedPreset] = useState<Preset>(presets[0]);
  const [soundEnabled, setSoundEnabled] = useState(settings.soundEnabled);
  const [notificationEnabled, setNotificationEnabled] = useState(settings.notificationEnabled);
  const [darkMode, setDarkMode] = useState(settings.theme === 'dark');
  const [showHistory, setShowHistory] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);

  const { playNotification, requestNotificationPermission } = useAudio({
    enabled: soundEnabled,
    volume: 0.5,
  });

  const { timeLeft, state, progress, start, pause, reset, setDuration } = useTimer({
    config: { duration: selectedPreset.duration, scene: selectedPreset.scene },
    onComplete: () => {
      if (notificationEnabled) {
        playNotification();
      }
      
      // 记录完成历史
      if (startTime) {
        const historyEntry: TimerHistory = {
          id: Date.now().toString(),
          presetId: selectedPreset.id,
          startTime,
          endTime: new Date(),
          duration: selectedPreset.duration,
          scene: selectedPreset.scene,
          completed: true,
        };
        addHistory(historyEntry);
        setStartTime(null);
      }
    },
  });

  // 初始化时加载上次使用的预设
  useEffect(() => {
    if (lastPresetId) {
      const lastPreset = presets.find(p => p.id === lastPresetId);
      if (lastPreset) {
        setSelectedPreset(lastPreset);
        setSelectedScene(lastPreset.scene);
      }
    }
  }, [lastPresetId]);

  useEffect(() => {
    requestNotificationPermission();
  }, [requestNotificationPermission]);

  useEffect(() => {
    setDuration(selectedPreset.duration);
  }, [selectedPreset, setDuration]);

  useEffect(() => {
    saveSettings({
      ...settings,
      soundEnabled,
      notificationEnabled,
      theme: darkMode ? 'dark' : 'light',
    });
  }, [soundEnabled, notificationEnabled, darkMode, saveSettings]);

  const handleSceneChange = (scene: SceneType) => {
    setSelectedScene(scene);
    // 自动选择该场景的第一个预设
    const scenePreset = presets.find(p => p.scene === scene);
    if (scenePreset) {
      setSelectedPreset(scenePreset);
      saveLastPreset(scenePreset.id);
    }
  };

  const handlePresetSelect = (preset: Preset) => {
    setSelectedPreset(preset);
    setSelectedScene(preset.scene);
    saveLastPreset(preset.id);
    reset();
  };

  const handleStart = () => {
    if (state === 'idle') {
      setStartTime(new Date());
    }
    start();
  };

  const sceneConfig = getSceneConfig(selectedScene);

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'dark' : ''}`}>
      <div className={`min-h-screen ${sceneConfig.gradient} transition-all duration-500`}>
        <div className="min-h-screen backdrop-blur-sm bg-black/10">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            
            {/* 头部 */}
            <div className="flex justify-between items-center mb-8">
              <motion.h1
                className="text-3xl font-bold text-white"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                现代倒计时提醒器
              </motion.h1>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label={soundEnabled ? '静音' : '开启声音'}
                >
                  {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
                
                <button
                  onClick={() => setNotificationEnabled(!notificationEnabled)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label={notificationEnabled ? '关闭通知' : '开启通知'}
                >
                  <Bell size={20} className={notificationEnabled ? 'text-yellow-300' : ''} />
                </button>
                
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
                  aria-label={darkMode ? '浅色模式' : '深色模式'}
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* 主计时器区域 */}
              <div className="lg:col-span-2">
                <Card variant="glass" className="p-6 md:p-8">
                  <div className="text-center">
                    
                    <div className="mb-6">
                      <SceneSelector
                        currentScene={selectedScene}
                        onSceneChange={handleSceneChange}
                      />
                    </div>

                    
                    <div className="mb-8">
                      <div className="flex justify-center mb-4"
                        >
                          <ProgressCircle
                            progress={progress}
                            size={200}
                            scene={selectedScene}
                          />
                        </div>
                        
                        <TimerDisplay
                          timeLeft={timeLeft}
                          scene={selectedScene}
                          className="mb-6"
                        />
                    </div>

                    
                    <TimerControls
                      state={state}
                      onStart={handleStart}
                      onPause={pause}
                      onReset={reset}
                      scene={selectedScene}
                    />

                    
                    <div className="mt-8"
                      >
                        <div className="text-center mb-4"
                          >
                            <p className="text-white/80 text-sm"
                              >
                                当前场景: {sceneConfig.name}
                              </p>
                            <p className="text-white/60 text-xs mt-1"
                              >{sceneConfig.description}</p>
                        </div>
                    </div>
                  </div>
                </Card>
              </div>

              
              {/* 预设选择区域 */}
              <div className="lg:col-span-1"
                >
                <Card variant="glass" className="p-6"
                  >
                    <h3 className="text-lg font-semibold text-white mb-4"
                      >快速预设</h3
                    >
                    
                    <PresetSelector
                      currentPresetId={selectedPreset.id}
                      onPresetSelect={handlePresetSelect}
                      scene={selectedScene}
                    />
                </Card>

                
                <Card variant="glass" className="p-6 mt-6"
                  >
                    <div className="flex justify-between items-center mb-4"
                      >
                        <h3 className="text-lg font-semibold text-white"
                          >历史记录</h3
                        >
                        <button
                          onClick={() => setShowHistory(!showHistory)}
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          {showHistory ? '隐藏' : '显示'}
                        </button>
                    </div>
                    
                    {showHistory && (
                      <div className="text-white/80 text-sm space-y-2"
                        >
                        {history.length === 0 ? (
                          <p className="text-white/60">暂无历史记录</p>
                        ) : (
                          <div className="space-y-2"
                            >
                            {history.slice(0, 5).map((item) => {
                              const preset = presets.find(p => p.id === item.presetId);
                              return (
                                <div key={item.id} className="flex justify-between items-center"
                                  >
                                  <div className="flex items-center space-x-2"
                                    >
                                      <span>{preset?.icon}</span>
                                      <span>{preset?.name}</span>
                                  </div>
                                  <span className="text-xs text-white/60"
                                    >
                                    {new Date(item.startTime).toLocaleTimeString('zh-CN', {
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    })}
                                  </span>
                                </div>
                              );
                            })}
                            {history.length > 5 && (
                              <p className="text-xs text-white/60"
                                >
                                还有 {history.length - 5} 条记录...
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                </Card>

                
                <Card variant="glass" className="p-6 mt-6"
                  >
                    <h3 className="text-lg font-semibold text-white mb-4"
                      >使用提示</h3
                    >
                    <ul className="text-white/80 text-sm space-y-2"
                      >
                        <li>• 点击场景切换不同主题</li>
                        <li>• 选择预设开始倒计时</li>
                        <li>• 支持声音和桌面通知</li>
                        <li>• 深色/浅色模式切换</li>
                    </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;