// Quiz and game-related types

/**
 * Types of questions in quizzes
 */
export type QuestionType =
  | 'multiple-choice-romanization'  // Show romanization, select character
  | 'multiple-choice-audio'         // Play audio, select character
  | 'multiple-choice-character'     // Show character, select romanization
  | 'combination-to-components'     // Show combination, identify parts
  | 'audio-to-combination'          // Hear audio, build combination
  | 'pinyin-to-combination'         // Show pinyin, build combination
  | 'word-matching';                // Match Chinese words to Zhuyin

/**
 * A single quiz question
 */
export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;              // Question text or prompt
  correctAnswer: string;         // Correct answer ID or value
  options: QuizOption[];         // Answer choices (for MC questions)
  audioUri?: string;             // For audio-based questions
  hint?: string;                 // Optional hint
  difficulty: 1 | 2 | 3;
}

/**
 * An option in a multiple-choice question
 */
export interface QuizOption {
  id: string;
  value: string;                 // Display value (character, romanization, etc.)
  isCorrect: boolean;
}

/**
 * State of an active quiz session
 */
export interface QuizSession {
  id: string;
  quizType: 'character' | 'combination' | 'word-matching';
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  answers: QuizAnswer[];
  startTime: Date;
  endTime?: Date;
  score: number;                 // Current score (0-100)
}

/**
 * User's answer to a quiz question
 */
export interface QuizAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  timeSpent: number;             // seconds
  attempts: number;              // For retry logic (if implemented)
}

/**
 * Settings for quiz generation
 */
export interface QuizConfig {
  questionCount: number;         // Number of questions to generate
  difficulty?: 1 | 2 | 3;        // Filter by difficulty
  includeTypes?: QuestionType[]; // Types of questions to include
  itemIds?: string[];            // Specific items to quiz on
}

/**
 * Word matching game state
 */
export interface WordMatchingGame {
  level: number;
  pairCount: number;             // Number of word pairs
  pairs: WordPair[];
  matchedPairs: string[];        // IDs of matched pairs
  selectedCard: string | null;   // Currently selected card ID
  score: number;
  timeRemaining?: number;        // Optional timer (seconds)
  attempts: number;
}

/**
 * A pair in the word matching game
 */
export interface WordPair {
  id: string;
  wordId: string;                // Reference to ChineseWord
  chineseCard: GameCard;
  zhuyinCard: GameCard;
}

/**
 * A card in the matching game
 */
export interface GameCard {
  id: string;
  displayValue: string;          // Chinese characters or Zhuyin
  pairId: string;                // Reference to parent pair
  position: number;              // Position in grid (for shuffling)
  isMatched: boolean;
  isSelected: boolean;
}
