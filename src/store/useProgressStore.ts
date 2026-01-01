/**
 * Progress Store - Manages user learning progress
 * Uses Zustand for state management with AsyncStorage persistence
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CharacterProgress, QuizResult, UserProgress } from '@/types/progress';

interface ProgressState extends Partial<UserProgress> {
  // State
  characters: Record<string, CharacterProgress>;
  quizHistory: QuizResult[];
  totalStudyTime: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: Date | null;

  // Actions
  updateCharacterProgress: (characterId: string, progress: Partial<CharacterProgress>) => void;
  addQuizResult: (result: QuizResult) => void;
  incrementStudyTime: (minutes: number) => void;
  updateStreak: () => void;
  getCharacterProgress: (characterId: string) => CharacterProgress | undefined;
  resetProgress: () => void;
}

// Default character progress
const createDefaultCharacterProgress = (characterId: string): CharacterProgress => ({
  characterId,
  exposureCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  lastPracticed: new Date(),
  masteryLevel: 0,
  nextReviewDate: new Date(),
});

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      // Initial state
      characters: {},
      quizHistory: [],
      totalStudyTime: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,

      // Update progress for a specific character
      updateCharacterProgress: (characterId, progressUpdate) => {
        set((state) => {
          const existing = state.characters[characterId] || createDefaultCharacterProgress(characterId);
          const updated: CharacterProgress = {
            ...existing,
            ...progressUpdate,
            lastPracticed: new Date(),
          };

          // Calculate mastery level (0-5) based on correct/incorrect ratio
          const total = updated.correctCount + updated.incorrectCount;
          if (total > 0) {
            const accuracy = updated.correctCount / total;
            if (accuracy >= 0.95 && total >= 10) updated.masteryLevel = 5;
            else if (accuracy >= 0.85 && total >= 8) updated.masteryLevel = 4;
            else if (accuracy >= 0.75 && total >= 6) updated.masteryLevel = 3;
            else if (accuracy >= 0.60 && total >= 4) updated.masteryLevel = 2;
            else if (total >= 2) updated.masteryLevel = 1;
          }

          // Calculate next review date (simplified spaced repetition)
          const daysUntilReview = updated.masteryLevel === 0 ? 1 :
                                 updated.masteryLevel === 1 ? 1 :
                                 updated.masteryLevel === 2 ? 3 :
                                 updated.masteryLevel === 3 ? 7 :
                                 updated.masteryLevel === 4 ? 14 : 30;

          updated.nextReviewDate = new Date(Date.now() + daysUntilReview * 24 * 60 * 60 * 1000);

          const newCharacters = {
            ...state.characters,
            [characterId]: updated,
          };

          return { characters: newCharacters };
        });
      },

      // Get progress for a specific character
      getCharacterProgress: (characterId) => {
        return get().characters[characterId];
      },

      // Add a quiz result
      addQuizResult: (result) => {
        set((state) => {
          const newHistory = [...state.quizHistory, result];
          // Keep only last 100 quiz results to avoid storage bloat
          if (newHistory.length > 100) {
            newHistory.shift();
          }

          return { quizHistory: newHistory };
        });
      },

      // Increment total study time
      incrementStudyTime: (minutes) => {
        set((state) => ({
          totalStudyTime: state.totalStudyTime + minutes,
        }));
      },

      // Update streak
      updateStreak: () => {
        set((state) => {
          const now = new Date();
          const lastActive = state.lastActiveDate ? new Date(state.lastActiveDate) : null;

          if (!lastActive) {
            // First time using app
            return {
              currentStreak: 1,
              longestStreak: 1,
              lastActiveDate: now,
            };
          }

          const daysSinceLastActive = Math.floor(
            (now.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24)
          );

          let newCurrentStreak = state.currentStreak;
          let newLongestStreak = state.longestStreak;

          if (daysSinceLastActive === 0) {
            // Same day, no change
            return {};
          } else if (daysSinceLastActive === 1) {
            // Consecutive day, increment streak
            newCurrentStreak = state.currentStreak + 1;
            if (newCurrentStreak > newLongestStreak) {
              newLongestStreak = newCurrentStreak;
            }
          } else {
            // Streak broken, reset to 1
            newCurrentStreak = 1;
          }

          return {
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            lastActiveDate: now,
          };
        });
      },

      // Reset all progress (for testing or user request)
      resetProgress: () => {
        set({
          characters: {},
          quizHistory: [],
          totalStudyTime: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: null,
        });
      },
    }),
    {
      name: 'progress-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
