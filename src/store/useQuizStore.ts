import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface QuizResult {
  id: string;
  quizType: 'character' | 'combination' | 'word-matching';
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  difficulty?: string;
  timestamp: number;
  timeTaken?: number; // in seconds
}

interface QuizStats {
  totalQuizzesTaken: number;
  averageScore: number;
  bestScore: number;
  totalCorrectAnswers: number;
  totalQuestions: number;
}

interface QuizState {
  // Quiz results history
  quizResults: QuizResult[];

  // Current quiz level/difficulty
  currentLevel: {
    character: number;
    combination: number;
    wordMatching: string; // 'easy' | 'medium' | 'hard'
  };

  // Best scores per quiz type
  bestScores: {
    character: number;
    combination: number;
    wordMatching: number;
  };

  // Actions
  addQuizResult: (result: Omit<QuizResult, 'id' | 'timestamp'>) => void;
  getQuizStats: (quizType?: 'character' | 'combination' | 'word-matching') => QuizStats;
  getRecentResults: (limit: number) => QuizResult[];
  setCurrentLevel: (quizType: keyof QuizState['currentLevel'], level: number | string) => void;
  clearHistory: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      quizResults: [],
      currentLevel: {
        character: 1,
        combination: 1,
        wordMatching: 'easy',
      },
      bestScores: {
        character: 0,
        combination: 0,
        wordMatching: 0,
      },

      addQuizResult: (result) => {
        const newResult: QuizResult = {
          ...result,
          id: `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: Date.now(),
        };

        set((state) => {
          const updatedResults = [...state.quizResults, newResult];

          // Update best score for this quiz type
          const quizTypeKey = result.quizType === 'word-matching'
            ? 'wordMatching'
            : result.quizType;

          const currentBest = state.bestScores[quizTypeKey];
          const newBest = Math.max(currentBest, result.score);

          return {
            quizResults: updatedResults,
            bestScores: {
              ...state.bestScores,
              [quizTypeKey]: newBest,
            },
          };
        });
      },

      getQuizStats: (quizType) => {
        const results = quizType
          ? get().quizResults.filter((r) => r.quizType === quizType)
          : get().quizResults;

        if (results.length === 0) {
          return {
            totalQuizzesTaken: 0,
            averageScore: 0,
            bestScore: 0,
            totalCorrectAnswers: 0,
            totalQuestions: 0,
          };
        }

        const totalQuizzesTaken = results.length;
        const totalScore = results.reduce((sum, r) => sum + r.score, 0);
        const averageScore = Math.round(totalScore / totalQuizzesTaken);
        const bestScore = Math.max(...results.map((r) => r.score));
        const totalCorrectAnswers = results.reduce((sum, r) => sum + r.correctAnswers, 0);
        const totalQuestions = results.reduce((sum, r) => sum + r.totalQuestions, 0);

        return {
          totalQuizzesTaken,
          averageScore,
          bestScore,
          totalCorrectAnswers,
          totalQuestions,
        };
      },

      getRecentResults: (limit = 10) => {
        const results = get().quizResults;
        return results
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, limit);
      },

      setCurrentLevel: (quizType, level) => {
        set((state) => ({
          currentLevel: {
            ...state.currentLevel,
            [quizType]: level,
          },
        }));
      },

      clearHistory: () => {
        set({
          quizResults: [],
          bestScores: {
            character: 0,
            combination: 0,
            wordMatching: 0,
          },
        });
      },
    }),
    {
      name: 'quiz-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
