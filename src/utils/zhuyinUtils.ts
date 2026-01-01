/**
 * Utilities for validating and working with Zhuyin combinations
 * Based on Taiwan Ministry of Education Zhuyin Standard
 */

import type { ZhuyinTone } from '@/types/zhuyin';
import { VALID_ZHUYIN_SYLLABLES, isValidSyllableByTable } from './zhuyinValidSyllables';

/**
 * Validates if a combination of Zhuyin symbols is valid
 * Uses the authoritative Taiwan MOE Zhuyin syllable table
 *
 * Syllable structure: (Initial) + (Medial + Final) + Tone
 * Note: Medial and Final are combined in the table (e.g., ㄧㄠ, ㄨㄛ, etc.)
 */
export function isValidCombination(
  initial?: string,
  medial?: string,
  final?: string
): boolean {
  // Build the complete syllable
  const syllable = `${initial || ''}${medial || ''}${final || ''}`;

  // Empty syllable is invalid
  if (!syllable) {
    return false;
  }

  // Check against the authoritative table
  const validSyllables = VALID_ZHUYIN_SYLLABLES[initial || ''] || [];
  return validSyllables.includes(syllable);
}

/**
 * Legacy rule-based validation (kept for reference)
 * The table-based validation above is the authoritative source
 */
export function isValidCombinationRuleBased(
  initial?: string,
  medial?: string,
  final?: string
): boolean {
  // Define initial groups
  const palatalInitials = ['ㄐ', 'ㄑ', 'ㄒ'];
  const retroflexInitials = ['ㄓ', 'ㄔ', 'ㄕ', 'ㄖ'];
  const dentalInitials = ['ㄗ', 'ㄘ', 'ㄙ'];
  const specialInitialsNoFinal = ['ㄓ', 'ㄔ', 'ㄕ', 'ㄖ', 'ㄗ', 'ㄘ', 'ㄙ'];
  const allowedWithYu = ['ㄐ', 'ㄑ', 'ㄒ', 'ㄋ', 'ㄌ'];

  // Rule 1 / BL-2: ㄐ ㄑ ㄒ must have medial ㄧ or ㄩ
  if (initial && palatalInitials.includes(initial)) {
    if (medial !== 'ㄧ' && medial !== 'ㄩ') {
      return false;
    }
  }

  // Rule 2: ㄩ medial only with specific initials or no initial
  if (medial === 'ㄩ') {
    if (initial && !allowedWithYu.includes(initial)) {
      return false;
    }
  }

  // BL-3: Retroflex initials (ㄓ ㄔ ㄕ ㄖ) cannot take medial ㄧ
  // (but ㄨ is allowed: ㄓㄨ, ㄔㄨ, ㄕㄨ, ㄖㄨ are valid)
  if (initial && retroflexInitials.includes(initial)) {
    if (medial === 'ㄧ' || medial === 'ㄩ') {
      return false;
    }
  }

  // BL-4: Dental initials (ㄗ ㄘ ㄙ) cannot take medial ㄧ
  // (but ㄨ is allowed: ㄗㄨ, ㄘㄨ, ㄙㄨ are valid)
  if (initial && dentalInitials.includes(initial)) {
    if (medial === 'ㄧ' || medial === 'ㄩ') {
      return false;
    }
  }

  // Structural Rule: Finals required unless initial is special (can be standalone)
  if (!final) {
    // Allow special initials to be standalone
    if (initial && specialInitialsNoFinal.includes(initial)) {
      return true;
    }
    // Otherwise, medial can act as final if present
    if (medial) {
      return true;
    }
    return false;
  }

  // BL-5: ㄦ is standalone - cannot have an initial or medial
  if (final === 'ㄦ') {
    if (initial || medial) {
      return false;
    }
  }

  // Structural Rule: ㄝ only appears after medials ㄧ or ㄩ
  if (final === 'ㄝ') {
    if (medial !== 'ㄧ' && medial !== 'ㄩ') {
      return false;
    }
  }

  // BL-1 (CORRECTED per official Zhuyin table): ㄜ cannot combine with ㄅ, ㄆ, ㄈ
  // Note: ㄇㄜ IS valid! (me5 - 么)
  const invalidWithE = ['ㄅ', 'ㄆ', 'ㄈ'];
  if (final === 'ㄜ' && initial && invalidWithE.includes(initial)) {
    return false;
  }

  // BL-7 (CORRECTED per official Zhuyin table): ㄛ final distribution rule
  // Bare ㄛ (without medial) can ONLY appear with: ∅, ㄅ, ㄆ, ㄇ, ㄈ, ㄌ
  // Note: ㄨㄛ combinations (with medial) are NOT restricted by this rule
  const allowedWithBareO = ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄌ'];
  if (final === 'ㄛ' && !medial) {
    // If there's an initial, it must be in the allowed list
    if (initial && !allowedWithBareO.includes(initial)) {
      return false;
    }
  }

  // BL-6: Single medial constraint (enforced by design - only one medial can be selected)
  // No code needed - UI only allows selecting one medial at a time

  return true;
}

/**
 * Combines Zhuyin symbols into a single syllable string
 */
export function combineSyllable(
  initial?: string,
  medial?: string,
  final?: string,
  tone?: ZhuyinTone
): string {
  let syllable = '';

  if (initial) syllable += initial;
  if (medial) syllable += medial;
  if (final) syllable += final;

  // Add tone mark
  if (tone) {
    const toneMarks = {
      1: 'ˉ',     // First tone (high level)
      2: 'ˊ',     // Second tone (rising)
      3: 'ˇ',     // Third tone (falling-rising)
      4: 'ˋ',     // Fourth tone (falling)
      5: '˙',     // Neutral tone (light)
    };
    syllable += toneMarks[tone];
  }

  return syllable;
}

/**
 * Parses a Zhuyin syllable into its components
 */
export function parseSyllable(syllable: string): {
  initial?: string;
  medial?: string;
  final?: string;
  tone?: ZhuyinTone;
} {
  // Remove tone marks first
  let cleanSyllable = syllable;
  let tone: ZhuyinTone | undefined;

  if (syllable.endsWith('ˉ')) {
    tone = 1;
    cleanSyllable = syllable.slice(0, -1);
  } else if (syllable.endsWith('ˊ')) {
    tone = 2;
    cleanSyllable = syllable.slice(0, -1);
  } else if (syllable.endsWith('ˇ')) {
    tone = 3;
    cleanSyllable = syllable.slice(0, -1);
  } else if (syllable.endsWith('ˋ')) {
    tone = 4;
    cleanSyllable = syllable.slice(0, -1);
  } else if (syllable.endsWith('˙')) {
    tone = 5;
    cleanSyllable = syllable.slice(0, -1);
  } else {
    tone = 1; // Default to first tone if no mark
  }

  // This is a simplified parser - full implementation would need
  // to check against the full list of valid combinations
  const initials = ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄉ', 'ㄊ', 'ㄋ', 'ㄌ', 'ㄍ', 'ㄎ', 'ㄏ', 'ㄐ', 'ㄑ', 'ㄒ', 'ㄓ', 'ㄔ', 'ㄕ', 'ㄖ', 'ㄗ', 'ㄘ', 'ㄙ'];
  const medials = ['ㄧ', 'ㄨ', 'ㄩ'];
  const finals = ['ㄚ', 'ㄛ', 'ㄜ', 'ㄝ', 'ㄞ', 'ㄟ', 'ㄠ', 'ㄡ', 'ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ'];

  let initial: string | undefined;
  let medial: string | undefined;
  let final: string | undefined;
  let remaining = cleanSyllable;

  // Check for initial
  if (initials.includes(remaining[0])) {
    initial = remaining[0];
    remaining = remaining.slice(1);
  }

  // Check for medial
  if (remaining && medials.includes(remaining[0])) {
    medial = remaining[0];
    remaining = remaining.slice(1);
  }

  // Check for final
  if (remaining && finals.includes(remaining[0])) {
    final = remaining[0];
    remaining = remaining.slice(1);
  }

  return { initial, medial, final, tone };
}

/**
 * Converts Zhuyin to Pinyin romanization
 * This is a simplified version - full implementation would need tone conversion
 */
export function zhuyinToPinyin(
  initial?: string,
  medial?: string,
  final?: string,
  tone?: ZhuyinTone
): string {
  const initialMap: Record<string, string> = {
    'ㄅ': 'b', 'ㄆ': 'p', 'ㄇ': 'm', 'ㄈ': 'f',
    'ㄉ': 'd', 'ㄊ': 't', 'ㄋ': 'n', 'ㄌ': 'l',
    'ㄍ': 'g', 'ㄎ': 'k', 'ㄏ': 'h',
    'ㄐ': 'j', 'ㄑ': 'q', 'ㄒ': 'x',
    'ㄓ': 'zh', 'ㄔ': 'ch', 'ㄕ': 'sh', 'ㄖ': 'r',
    'ㄗ': 'z', 'ㄘ': 'c', 'ㄙ': 's',
  };

  const medialMap: Record<string, string> = {
    'ㄧ': 'i',
    'ㄨ': 'u',
    'ㄩ': 'ü',
  };

  const finalMap: Record<string, string> = {
    'ㄚ': 'a', 'ㄛ': 'o', 'ㄜ': 'e', 'ㄝ': 'ê',
    'ㄞ': 'ai', 'ㄟ': 'ei', 'ㄠ': 'ao', 'ㄡ': 'ou',
    'ㄢ': 'an', 'ㄣ': 'en', 'ㄤ': 'ang', 'ㄥ': 'eng',
    'ㄦ': 'er',
  };

  let pinyin = '';

  if (initial) pinyin += initialMap[initial] || '';
  if (medial) pinyin += medialMap[medial] || '';
  if (final) pinyin += finalMap[final] || '';

  // Add tone number
  if (tone) {
    pinyin += tone.toString();
  }

  return pinyin;
}

/**
 * Generates a random valid Zhuyin combination
 * Useful for quiz generation
 */
export function generateRandomCombination(): {
  initial?: string;
  medial?: string;
  final?: string;
  tone: ZhuyinTone;
} {
  const initials = ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄉ', 'ㄊ', 'ㄋ', 'ㄌ', 'ㄍ', 'ㄎ', 'ㄏ', 'ㄐ', 'ㄑ', 'ㄒ', 'ㄓ', 'ㄔ', 'ㄕ', 'ㄖ', 'ㄗ', 'ㄘ', 'ㄙ'];
  const medials = ['ㄧ', 'ㄨ', 'ㄩ', undefined]; // undefined means no medial
  const finals = ['ㄚ', 'ㄛ', 'ㄜ', 'ㄞ', 'ㄟ', 'ㄠ', 'ㄡ', 'ㄢ', 'ㄣ', 'ㄤ', 'ㄥ'];
  const tones: ZhuyinTone[] = [1, 2, 3, 4, 5];

  let attempts = 0;
  const maxAttempts = 100;

  while (attempts < maxAttempts) {
    const initial = Math.random() > 0.3 ? initials[Math.floor(Math.random() * initials.length)] : undefined;
    const medial = medials[Math.floor(Math.random() * medials.length)];
    const final = finals[Math.floor(Math.random() * finals.length)];
    const tone = tones[Math.floor(Math.random() * tones.length)];

    if (isValidCombination(initial, medial, final)) {
      return { initial, medial, final, tone };
    }

    attempts++;
  }

  // Fallback to a known valid combination
  return { initial: 'ㄅ', final: 'ㄚ', tone: 1 }; // 'ba'
}
