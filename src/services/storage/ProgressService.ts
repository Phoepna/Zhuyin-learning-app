import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import type { CharacterProgress } from '@/types/progress';

/**
 * Service for managing user progress and spaced repetition
 */
class ProgressService {
  /**
   * Calculate next review date based on mastery level
   * Simple spaced repetition intervals:
   * - Level 0-1: 1 day
   * - Level 2-3: 3 days
   * - Level 4: 7 days
   * - Level 5: 14 days
   */
  calculateNextReview(masteryLevel: number, lastReviewed: Date): Date {
    const now = new Date();
    const daysSinceReview = Math.floor(
      (now.getTime() - lastReviewed.getTime()) / (1000 * 60 * 60 * 24)
    );

    let intervalDays: number;
    if (masteryLevel <= 1) {
      intervalDays = 1;
    } else if (masteryLevel <= 3) {
      intervalDays = 3;
    } else if (masteryLevel === 4) {
      intervalDays = 7;
    } else {
      intervalDays = 14;
    }

    const nextReview = new Date(lastReviewed);
    nextReview.setDate(nextReview.getDate() + intervalDays);

    return nextReview;
  }

  /**
   * Get characters that are due for review
   */
  getCharactersDueForReview(progressData: Record<string, CharacterProgress>): string[] {
    const now = new Date();
    const dueCharacters: string[] = [];

    Object.entries(progressData).forEach(([characterId, progress]) => {
      if (!progress.lastReviewedAt) {
        // Never reviewed, include if exposed before
        if (progress.exposureCount > 0) {
          dueCharacters.push(characterId);
        }
        return;
      }

      const lastReviewed = new Date(progress.lastReviewedAt);
      const nextReview = this.calculateNextReview(progress.masteryLevel, lastReviewed);

      if (now >= nextReview) {
        dueCharacters.push(characterId);
      }
    });

    return dueCharacters;
  }

  /**
   * Get characters that need more practice (low mastery or low accuracy)
   */
  getWeakCharacters(progressData: Record<string, CharacterProgress>, limit: number = 10): string[] {
    const allCharacters = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS];

    const characterScores = allCharacters.map((char) => {
      const progress = progressData[char.id];
      if (!progress || progress.totalAttempts === 0) {
        return { id: char.id, score: 0 };
      }

      const accuracy = progress.correctCount / progress.totalAttempts;
      const masteryScore = progress.masteryLevel / 5;

      // Combined score (lower is weaker)
      const score = (accuracy + masteryScore) / 2;

      return { id: char.id, score };
    });

    return characterScores
      .sort((a, b) => a.score - b.score)
      .slice(0, limit)
      .map((item) => item.id);
  }

  /**
   * Get overall statistics
   */
  getStatistics(progressData: Record<string, CharacterProgress>) {
    const allCharacters = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS];
    const totalCharacters = allCharacters.length;

    let masteredCount = 0;
    let learningCount = 0;
    let startedCount = 0;
    let newCount = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    allCharacters.forEach((char) => {
      const progress = progressData[char.id];
      if (!progress) {
        newCount++;
        return;
      }

      const level = progress.masteryLevel;
      if (level >= 5) masteredCount++;
      else if (level >= 3) learningCount++;
      else if (level >= 1) startedCount++;
      else newCount++;

      totalAttempts += progress.totalAttempts;
      totalCorrect += progress.correctCount;
    });

    const overallAccuracy = totalAttempts > 0 ? totalCorrect / totalAttempts : 0;

    return {
      totalCharacters,
      masteredCount,
      learningCount,
      startedCount,
      newCount,
      totalAttempts,
      totalCorrect,
      overallAccuracy: Math.round(overallAccuracy * 100),
      progress: Math.round((masteredCount / totalCharacters) * 100),
    };
  }

  /**
   * Get recommended characters for next study session
   * Prioritizes: due for review > weak characters > new characters
   */
  getRecommendedCharacters(
    progressData: Record<string, CharacterProgress>,
    count: number = 10
  ): string[] {
    const dueForReview = this.getCharactersDueForReview(progressData);
    const weakCharacters = this.getWeakCharacters(progressData, count);
    const allCharacters = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS];

    // New characters (not yet practiced)
    const newCharacters = allCharacters
      .filter((char) => !progressData[char.id] || progressData[char.id].totalAttempts === 0)
      .map((char) => char.id);

    const recommended: string[] = [];

    // Add due for review first
    recommended.push(...dueForReview);

    // Add weak characters if we need more
    if (recommended.length < count) {
      const toAdd = weakCharacters.filter((id) => !recommended.includes(id));
      recommended.push(...toAdd);
    }

    // Add new characters if we still need more
    if (recommended.length < count) {
      const toAdd = newCharacters.filter((id) => !recommended.includes(id));
      recommended.push(...toAdd.slice(0, count - recommended.length));
    }

    return recommended.slice(0, count);
  }

  /**
   * Calculate streak (consecutive days studied)
   */
  calculateStreak(quizHistory: Array<{ completedAt: string }>): number {
    if (quizHistory.length === 0) return 0;

    const sortedHistory = [...quizHistory].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const quiz of sortedHistory) {
      const quizDate = new Date(quiz.completedAt);
      quizDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor(
        (currentDate.getTime() - quizDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysDiff === 0 || daysDiff === 1) {
        if (daysDiff === 1) streak++;
        currentDate = quizDate;
      } else {
        break;
      }
    }

    // Add today if there's activity
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastQuizDate = new Date(sortedHistory[0].completedAt);
    lastQuizDate.setHours(0, 0, 0, 0);

    if (today.getTime() === lastQuizDate.getTime()) {
      streak++;
    }

    return streak;
  }
}

export const progressService = new ProgressService();
