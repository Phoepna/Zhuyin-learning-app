// Progress tracking and user data types

export type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5; // 0=new, 5=mastered

/**
 * Progress data for a single character
 */
export interface CharacterProgress {
  characterId: string;
  exposureCount: number;       // How many times seen
  correctCount: number;         // Correct answers
  incorrectCount: number;       // Incorrect answers
  lastPracticed: Date;
  masteryLevel: MasteryLevel;
  nextReviewDate: Date;        // For spaced repetition
}

/**
 * Progress data for a lesson
 */
export interface LessonProgress {
  lessonId: string;
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  startedAt?: Date;
  completedAt?: Date;
  score?: number;              // 0-100
}

/**
 * Result from a quiz session
 */
export interface QuizResult {
  id: string;
  quizType: 'character' | 'combination' | 'word-matching';
  timestamp: Date;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;           // seconds
  itemsReviewed: string[];     // IDs of items (characters/words)
}

/**
 * User's overall progress and settings
 */
export interface UserProgress {
  userId: string;              // Device ID for local storage
  createdAt: Date;
  lastActiveDate: Date;
  totalStudyTime: number;      // minutes
  currentStreak: number;       // consecutive days
  longestStreak: number;

  // Progress maps
  characters: Record<string, CharacterProgress>;
  lessons: Record<string, LessonProgress>;
  quizHistory: QuizResult[];

  // User settings
  settings: UserSettings;
}

/**
 * User preferences and settings
 */
export interface UserSettings {
  showPinyin: boolean;
  autoPlayAudio: boolean;
  ttsSpeed: number;            // 0.5, 1.0, or 1.5
  dailyGoal: number;           // minutes per day
  notificationsEnabled: boolean;
}

/**
 * Summary statistics for display
 */
export interface ProgressSummary {
  totalCharacters: number;     // 37
  masteredCharacters: number;
  inProgressCharacters: number;
  newCharacters: number;
  totalWords: number;
  masteredWords: number;
  quizzesToday: number;
  studyTimeToday: number;      // minutes
  studyTimeWeek: number;       // minutes
}
