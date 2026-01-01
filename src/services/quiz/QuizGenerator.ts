/**
 * Service for generating quiz questions from Zhuyin data
 */

import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import { COMMON_COMBINATIONS } from '@/data/zhuyin/combinations';
import type { ZhuyinCharacter, ZhuyinCombination } from '@/types/zhuyin';

export interface QuizOptions {
  questionCount?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  includeAudio?: boolean;
}

/**
 * Generates random character quiz questions
 */
export function generateCharacterQuizQuestions(
  characters: ZhuyinCharacter[],
  count: number = 10
): Array<{
  character: ZhuyinCharacter;
  options: string[];
  correctAnswer: string;
}> {
  const questions = [];
  const allCharacters = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS];

  for (let i = 0; i < count; i++) {
    const character = characters[Math.floor(Math.random() * characters.length)];
    const wrongOptions = allCharacters
      .filter((c) => c.id !== character.id && c.type === character.type)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    questions.push({
      character,
      options: shuffleArray([
        character.symbol,
        ...wrongOptions.map((c) => c.symbol),
      ]),
      correctAnswer: character.symbol,
    });
  }

  return questions;
}

/**
 * Generates random combination quiz questions
 */
export function generateCombinationQuizQuestions(
  combinations: ZhuyinCombination[],
  count: number = 10
): Array<{
  combination: ZhuyinCombination;
  options: string[];
  correctAnswer: string;
  questionType: 'pinyin' | 'audio' | 'tone';
}> {
  const questions = [];
  const questionTypes: Array<'pinyin' | 'audio' | 'tone'> = ['pinyin', 'audio', 'tone'];

  for (let i = 0; i < count; i++) {
    const combination = combinations[Math.floor(Math.random() * combinations.length)];
    const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];

    const wrongOptions = combinations
      .filter((c) => c.id !== combination.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    let options: string[];
    let correctAnswer: string;

    if (questionType === 'tone') {
      // For tone questions, use tone numbers
      const allTones = ['1', '2', '3', '4', '5'];
      const otherTones = allTones.filter((t) => t !== combination.tone.toString());
      options = shuffleArray([
        combination.tone.toString(),
        ...shuffleArray(otherTones).slice(0, 3),
      ]);
      correctAnswer = combination.tone.toString();
    } else {
      // For pinyin/audio questions, use syllables
      options = shuffleArray([
        combination.syllable,
        ...wrongOptions.map((c) => c.syllable),
      ]);
      correctAnswer = combination.syllable;
    }

    questions.push({
      combination,
      options,
      correctAnswer,
      questionType,
    });
  }

  return questions;
}

/**
 * Generates word matching pairs for matching games
 */
export function generateWordMatchingPairs(
  wordCount: number = 6,
  difficulty: 'easy' | 'medium' | 'hard' = 'easy'
): Array<{
  id: string;
  chinese: string;
  zhuyin: string;
  pinyin: string;
}> {
  // TODO: Implement when word data is available
  // For now, return empty array
  return [];
}

/**
 * Selects questions based on spaced repetition algorithm
 */
export function selectQuestionsForReview(
  allItems: Array<{ id: string; lastReviewed?: Date; correctCount: number; totalAttempts: number }>,
  count: number = 10
): string[] {
  // Simple implementation: prioritize items with lower success rate
  const sortedItems = [...allItems].sort((a, b) => {
    const aSuccessRate = a.totalAttempts > 0 ? a.correctCount / a.totalAttempts : 0;
    const bSuccessRate = b.totalAttempts > 0 ? b.correctCount / b.totalAttempts : 0;
    return aSuccessRate - bSuccessRate;
  });

  return sortedItems.slice(0, count).map((item) => item.id);
}

/**
 * Utility function to shuffle an array
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Calculates difficulty score for a combination
 */
export function calculateCombinationDifficulty(combination: ZhuyinCombination): number {
  let difficulty = 0;

  // More components = harder
  if (combination.initial) difficulty += 1;
  if (combination.medial) difficulty += 1;
  if (combination.final) difficulty += 1;

  // Certain tones are harder (3rd and neutral)
  if (combination.tone === 3 || combination.tone === 5) difficulty += 0.5;

  return difficulty;
}

/**
 * Filters combinations by difficulty level
 */
export function filterByDifficulty(
  combinations: ZhuyinCombination[],
  difficulty: 'easy' | 'medium' | 'hard'
): ZhuyinCombination[] {
  return combinations.filter((combo) => {
    const score = calculateCombinationDifficulty(combo);

    switch (difficulty) {
      case 'easy':
        return score <= 2;
      case 'medium':
        return score > 2 && score <= 3;
      case 'hard':
        return score > 3;
      default:
        return true;
    }
  });
}
