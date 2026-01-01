// Core Zhuyin types for the learning app

export type ZhuyinType = 'initial' | 'medial' | 'final';
export type ZhuyinTone = 1 | 2 | 3 | 4 | 5; // 5 = neutral tone

/**
 * Represents a single Zhuyin character (BoPoMoFo symbol)
 */
export interface ZhuyinCharacter {
  id: string;
  symbol: string;              // e.g., "ㄅ"
  type: ZhuyinType;
  romanization: string;        // Pinyin equivalent: "b"
  description: string;         // "Like 'b' in 'boy'"
  category: string;            // "Labial", "Dental", etc.
}

/**
 * Represents a combination of Zhuyin symbols forming a syllable
 */
export interface ZhuyinCombination {
  id: string;
  initial?: string;            // Character symbol (e.g., "ㄅ")
  medial?: string;             // Character symbol (e.g., "ㄧ")
  final?: string;              // Character symbol (e.g., "ㄚ")
  tone: ZhuyinTone;
  syllable: string;            // Combined representation: "ㄅㄚ"
  pinyin: string;              // "ba"
  exampleWords: string[];      // Word IDs that use this combination
}

/**
 * Represents a Chinese word with its Zhuyin annotation
 */
export interface ChineseWord {
  id: string;
  traditional: string;         // "爸爸"
  simplified: string;          // "爸爸" (same for many words)
  zhuyin: string;             // "ㄅㄚˋ ㄅㄚ˙"
  pinyin: string;              // "bà ba"
  english: string;             // "father, dad"
  difficulty: 1 | 2 | 3 | 4 | 5;
  hskLevel?: number;           // HSK level (1-6)
  tocflLevel?: number;         // TOCFL level (1-5)
  category: string[];          // ["family", "basic"]
}

/**
 * Represents a structured lesson
 */
export interface Lesson {
  id: string;
  title: string;
  description: string;
  order: number;
  characters: string[];        // Character IDs to learn
  combinations?: string[];     // Combination IDs
  words?: string[];           // Word IDs
  estimatedMinutes: number;
  prerequisiteLessons?: string[];
}
