/**
 * Settings Store - Manages app settings and user preferences
 * Uses Zustand with AsyncStorage persistence
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserSettings } from '@/types/progress';
import AudioService from '@/services/audio/AudioService';

interface SettingsState extends UserSettings {
  // Actions
  setShowPinyin: (show: boolean) => void;
  setAutoPlayAudio: (autoPlay: boolean) => void;
  setTTSSpeed: (speed: number) => void;
  setDailyGoal: (minutes: number) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  resetSettings: () => void;
}

// Default settings
const DEFAULT_SETTINGS: UserSettings = {
  showPinyin: true,
  autoPlayAudio: false,
  ttsSpeed: 1.0,
  dailyGoal: 15, // 15 minutes per day
  notificationsEnabled: false,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // Initial state (defaults)
      ...DEFAULT_SETTINGS,

      // Toggle Pinyin display
      setShowPinyin: (show) => {
        set({ showPinyin: show });
      },

      // Toggle auto-play audio
      setAutoPlayAudio: (autoPlay) => {
        set({ autoPlayAudio: autoPlay });
      },

      // Set TTS playback speed
      setTTSSpeed: (speed) => {
        // Clamp between 0.5 and 1.5
        const clampedSpeed = Math.max(0.5, Math.min(1.5, speed));
        set({ ttsSpeed: clampedSpeed });

        // Update AudioService
        AudioService.setSpeed(clampedSpeed);
      },

      // Set daily goal (in minutes)
      setDailyGoal: (minutes) => {
        // Clamp between 5 and 120 minutes
        const clampedGoal = Math.max(5, Math.min(120, minutes));
        set({ dailyGoal: clampedGoal });
      },

      // Toggle notifications
      setNotificationsEnabled: (enabled) => {
        set({ notificationsEnabled: enabled });
      },

      // Reset to default settings
      resetSettings: () => {
        set(DEFAULT_SETTINGS);
        AudioService.setSpeed(DEFAULT_SETTINGS.ttsSpeed);
      },
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
