/**
 * Spaced Repetition Algorithm
 * Simplified version with fixed intervals for reviewing characters
 *
 * Mastery Levels:
 * 0 - New (not reviewed yet)
 * 1 - Introduced (review after 1 day)
 * 2 - Learning (review after 3 days)
 * 3 - Known (review after 7 days)
 * 4 - Familiar (review after 14 days)
 * 5 - Mastered (review after 30 days)
 */

export interface ReviewSchedule {
  masteryLevel: number;
  nextReviewDate: Date;
  intervalDays: number;
}

/**
 * Calculate the interval in days based on mastery level
 */
export function getIntervalForMasteryLevel(masteryLevel: number): number {
  switch (masteryLevel) {
    case 0: // New
      return 0; // Review immediately
    case 1: // Introduced
      return 1; // Review after 1 day
    case 2: // Learning
      return 3; // Review after 3 days
    case 3: // Known
      return 7; // Review after 7 days
    case 4: // Familiar
      return 14; // Review after 14 days
    case 5: // Mastered
      return 30; // Review after 30 days
    default:
      return 1; // Default to 1 day
  }
}

/**
 * Calculate the next review date based on current mastery level
 */
export function calculateNextReviewDate(
  masteryLevel: number,
  lastReviewDate: Date = new Date()
): Date {
  const intervalDays = getIntervalForMasteryLevel(masteryLevel);
  const nextDate = new Date(lastReviewDate);
  nextDate.setDate(nextDate.getDate() + intervalDays);
  return nextDate;
}

/**
 * Determine if an item is due for review
 */
export function isDueForReview(
  nextReviewDate: Date | null,
  masteryLevel: number
): boolean {
  // New items (mastery level 0) are always due for review
  if (masteryLevel === 0) {
    return true;
  }

  // If no review date set, consider it due
  if (!nextReviewDate) {
    return true;
  }

  // Check if current date is past the review date
  const now = new Date();
  return now >= nextReviewDate;
}

/**
 * Update mastery level based on quiz performance
 * @param currentLevel Current mastery level (0-5)
 * @param correct Whether the answer was correct
 * @param streak Number of consecutive correct answers
 * @returns New mastery level
 */
export function updateMasteryLevel(
  currentLevel: number,
  correct: boolean,
  streak: number = 0
): number {
  if (correct) {
    // Increase mastery level if answer is correct
    // Bonus increase if on a streak
    const increase = streak >= 3 ? 2 : 1;
    return Math.min(5, currentLevel + increase);
  } else {
    // Decrease mastery level if answer is wrong
    // Don't go below 0
    return Math.max(0, currentLevel - 1);
  }
}

/**
 * Get a list of items due for review
 * @param items Map of items with their progress
 * @returns Array of item IDs that are due for review
 */
export function getItemsDueForReview<T extends {
  masteryLevel: number;
  nextReviewDate?: Date | null;
}>(
  items: Map<string, T>
): string[] {
  const dueItems: string[] = [];

  items.forEach((progress, itemId) => {
    if (isDueForReview(progress.nextReviewDate || null, progress.masteryLevel)) {
      dueItems.push(itemId);
    }
  });

  return dueItems;
}

/**
 * Calculate study statistics
 */
export function calculateStudyStats<T extends {
  masteryLevel: number;
  correctCount?: number;
  exposureCount?: number;
}>(
  items: Map<string, T>
): {
  total: number;
  new: number;
  learning: number;
  mastered: number;
  averageAccuracy: number;
} {
  let total = 0;
  let newCount = 0;
  let learningCount = 0;
  let masteredCount = 0;
  let totalCorrect = 0;
  let totalAttempts = 0;

  items.forEach((progress) => {
    total++;

    if (progress.masteryLevel === 0) {
      newCount++;
    } else if (progress.masteryLevel >= 4) {
      masteredCount++;
    } else {
      learningCount++;
    }

    if (progress.correctCount !== undefined && progress.exposureCount !== undefined) {
      totalCorrect += progress.correctCount;
      totalAttempts += progress.exposureCount;
    }
  });

  const averageAccuracy = totalAttempts > 0
    ? Math.round((totalCorrect / totalAttempts) * 100)
    : 0;

  return {
    total,
    new: newCount,
    learning: learningCount,
    mastered: masteredCount,
    averageAccuracy,
  };
}

/**
 * Get recommended daily review count
 * Based on mastery level distribution
 */
export function getRecommendedDailyReviewCount(totalItems: number): number {
  // Recommend reviewing 10% of total items per day, minimum 5, maximum 20
  const recommended = Math.ceil(totalItems * 0.1);
  return Math.min(Math.max(recommended, 5), 20);
}

/**
 * Prioritize items for review
 * Returns items in order of priority (most urgent first)
 */
export function prioritizeReviewItems<T extends {
  masteryLevel: number;
  nextReviewDate?: Date | null;
  exposureCount?: number;
}>(
  items: Map<string, T>
): string[] {
  const itemsArray = Array.from(items.entries());

  // Sort by priority:
  // 1. Items due for review (sorted by how overdue they are)
  // 2. New items (mastery level 0)
  // 3. Items with lower mastery levels
  // 4. Items with fewer exposures

  itemsArray.sort(([_idA, a], [_idB, b]) => {
    const aDue = isDueForReview(a.nextReviewDate || null, a.masteryLevel);
    const bDue = isDueForReview(b.nextReviewDate || null, b.masteryLevel);

    // Prioritize due items
    if (aDue && !bDue) return -1;
    if (!aDue && bDue) return 1;

    // If both due or both not due, prioritize by mastery level (lower first)
    if (a.masteryLevel !== b.masteryLevel) {
      return a.masteryLevel - b.masteryLevel;
    }

    // If same mastery level, prioritize by exposure count (fewer first)
    const aExposure = a.exposureCount || 0;
    const bExposure = b.exposureCount || 0;
    return aExposure - bExposure;
  });

  return itemsArray.map(([id]) => id);
}

/**
 * Get masterly level label
 */
export function getMasteryLevelLabel(level: number): string {
  switch (level) {
    case 0:
      return 'New';
    case 1:
      return 'Introduced';
    case 2:
      return 'Learning';
    case 3:
      return 'Known';
    case 4:
      return 'Familiar';
    case 5:
      return 'Mastered';
    default:
      return 'Unknown';
  }
}

/**
 * Get mastery level color
 */
export function getMasteryLevelColor(level: number): string {
  switch (level) {
    case 0:
      return '#9e9e9e'; // Grey
    case 1:
      return '#ff9800'; // Orange
    case 2:
      return '#ffc107'; // Amber
    case 3:
      return '#8bc34a'; // Light Green
    case 4:
      return '#4caf50'; // Green
    case 5:
      return '#2196f3'; // Blue
    default:
      return '#9e9e9e';
  }
}
