/**
 * Complete Zhuyin syllable table based on Taiwan Ministry of Education Standard
 * This is the authoritative source for all valid Zhuyin combinations
 */

// Map of pinyin initials to Zhuyin symbols
const PINYIN_TO_ZHUYIN_INITIAL: Record<string, string> = {
  '': '', // no initial
  'b': 'ㄅ', 'p': 'ㄆ', 'm': 'ㄇ', 'f': 'ㄈ',
  'd': 'ㄉ', 't': 'ㄊ', 'n': 'ㄋ', 'l': 'ㄌ',
  'g': 'ㄍ', 'k': 'ㄎ', 'h': 'ㄏ',
  'j': 'ㄐ', 'q': 'ㄑ', 'x': 'ㄒ',
  'zh': 'ㄓ', 'ch': 'ㄔ', 'sh': 'ㄕ', 'r': 'ㄖ',
  'z': 'ㄗ', 'c': 'ㄘ', 's': 'ㄙ',
};

// Reverse mapping
const ZHUYIN_TO_PINYIN_INITIAL: Record<string, string> = Object.fromEntries(
  Object.entries(PINYIN_TO_ZHUYIN_INITIAL).map(([k, v]) => [v, k])
);

/**
 * Complete table of valid Zhuyin syllables
 * Source: Taiwan Ministry of Education Zhuyin Standard
 */
export const VALID_ZHUYIN_SYLLABLES: Record<string, string[]> = {
  '': [ // No initial (∅)
    'ㄚ', 'ㄛ', 'ㄜ', 'ㄞ', 'ㄟ', 'ㄠ', 'ㄡ', 'ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ',
    'ㄧ', 'ㄧㄚ', 'ㄧㄛ', 'ㄧㄝ', 'ㄧㄞ', 'ㄧㄠ', 'ㄧㄡ', 'ㄧㄢ', 'ㄧㄣ', 'ㄧㄤ', 'ㄧㄥ',
    'ㄨ', 'ㄨㄚ', 'ㄨㄛ', 'ㄨㄞ', 'ㄨㄟ', 'ㄨㄢ', 'ㄨㄣ', 'ㄨㄤ', 'ㄨㄥ',
    'ㄩ', 'ㄩㄝ', 'ㄩㄢ', 'ㄩㄣ', 'ㄩㄥ'
  ],
  'ㄅ': [ // b
    'ㄅㄚ', 'ㄅㄛ', 'ㄅㄞ', 'ㄅㄟ', 'ㄅㄠ', 'ㄅㄢ', 'ㄅㄣ', 'ㄅㄤ', 'ㄅㄥ',
    'ㄅㄧ', 'ㄅㄧㄠ', 'ㄅㄧㄝ', 'ㄅㄧㄢ', 'ㄅㄧㄣ', 'ㄅㄧㄥ', 'ㄅㄨ'
  ],
  'ㄆ': [ // p
    'ㄆㄚ', 'ㄆㄛ', 'ㄆㄞ', 'ㄆㄟ', 'ㄆㄠ', 'ㄆㄡ', 'ㄆㄢ', 'ㄆㄣ', 'ㄆㄤ', 'ㄆㄥ',
    'ㄆㄧ', 'ㄆㄧㄠ', 'ㄆㄧㄝ', 'ㄆㄧㄢ', 'ㄆㄧㄣ', 'ㄆㄧㄥ', 'ㄆㄨ'
  ],
  'ㄇ': [ // m - NOTE: includes ㄇㄜ!
    'ㄇㄚ', 'ㄇㄛ', 'ㄇㄜ', 'ㄇㄞ', 'ㄇㄟ', 'ㄇㄠ', 'ㄇㄡ', 'ㄇㄢ', 'ㄇㄣ', 'ㄇㄤ', 'ㄇㄥ',
    'ㄇㄧ', 'ㄇㄧㄠ', 'ㄇㄧㄝ', 'ㄇㄧㄡ', 'ㄇㄧㄢ', 'ㄇㄧㄣ', 'ㄇㄧㄥ', 'ㄇㄨ'
  ],
  'ㄈ': [ // f
    'ㄈㄚ', 'ㄈㄛ', 'ㄈㄟ', 'ㄈㄡ', 'ㄈㄢ', 'ㄈㄣ', 'ㄈㄤ', 'ㄈㄥ', 'ㄈㄨ'
  ],
  'ㄉ': [ // d
    'ㄉㄚ', 'ㄉㄜ', 'ㄉㄞ', 'ㄉㄟ', 'ㄉㄠ', 'ㄉㄡ', 'ㄉㄢ', 'ㄉㄤ', 'ㄉㄥ',
    'ㄉㄧ', 'ㄉㄧㄠ', 'ㄉㄧㄝ', 'ㄉㄧㄡ', 'ㄉㄧㄢ', 'ㄉㄧㄥ',
    'ㄉㄨ', 'ㄉㄨㄛ', 'ㄉㄨㄟ', 'ㄉㄨㄢ', 'ㄉㄨㄣ', 'ㄉㄨㄥ'
  ],
  'ㄊ': [ // t
    'ㄊㄚ', 'ㄊㄜ', 'ㄊㄞ', 'ㄊㄠ', 'ㄊㄡ', 'ㄊㄢ', 'ㄊㄤ', 'ㄊㄥ',
    'ㄊㄧ', 'ㄊㄧㄠ', 'ㄊㄧㄝ', 'ㄊㄧㄢ', 'ㄊㄧㄥ',
    'ㄊㄨ', 'ㄊㄨㄛ', 'ㄊㄨㄟ', 'ㄊㄨㄢ', 'ㄊㄨㄣ', 'ㄊㄨㄥ'
  ],
  'ㄋ': [ // n
    'ㄋㄚ', 'ㄋㄜ', 'ㄋㄞ', 'ㄋㄟ', 'ㄋㄠ', 'ㄋㄡ', 'ㄋㄢ', 'ㄋㄣ', 'ㄋㄤ', 'ㄋㄥ',
    'ㄋㄧ', 'ㄋㄧㄠ', 'ㄋㄧㄝ', 'ㄋㄧㄡ', 'ㄋㄧㄢ', 'ㄋㄧㄣ', 'ㄋㄧㄤ', 'ㄋㄧㄥ',
    'ㄋㄨ', 'ㄋㄨㄛ', 'ㄋㄨㄢ', 'ㄋㄨㄥ', 'ㄋㄩ', 'ㄋㄩㄝ'
  ],
  'ㄌ': [ // l - NOTE: includes ㄌㄛ!
    'ㄌㄚ', 'ㄌㄛ', 'ㄌㄜ', 'ㄌㄞ', 'ㄌㄟ', 'ㄌㄠ', 'ㄌㄡ', 'ㄌㄢ', 'ㄌㄤ', 'ㄌㄥ',
    'ㄌㄧ', 'ㄌㄧㄚ', 'ㄌㄧㄠ', 'ㄌㄧㄝ', 'ㄌㄧㄡ', 'ㄌㄧㄢ', 'ㄌㄧㄣ', 'ㄌㄧㄤ', 'ㄌㄧㄥ',
    'ㄌㄨ', 'ㄌㄨㄛ', 'ㄌㄨㄢ', 'ㄌㄨㄣ', 'ㄌㄨㄥ', 'ㄌㄩ', 'ㄌㄩㄝ'
  ],
  'ㄍ': [ // g
    'ㄍㄚ', 'ㄍㄜ', 'ㄍㄞ', 'ㄍㄟ', 'ㄍㄠ', 'ㄍㄡ', 'ㄍㄢ', 'ㄍㄣ', 'ㄍㄤ', 'ㄍㄥ',
    'ㄍㄨ', 'ㄍㄨㄚ', 'ㄍㄨㄛ', 'ㄍㄨㄞ', 'ㄍㄨㄟ', 'ㄍㄨㄢ', 'ㄍㄨㄣ', 'ㄍㄨㄤ', 'ㄍㄨㄥ'
  ],
  'ㄎ': [ // k
    'ㄎㄚ', 'ㄎㄜ', 'ㄎㄞ', 'ㄎㄟ', 'ㄎㄠ', 'ㄎㄡ', 'ㄎㄢ', 'ㄎㄣ', 'ㄎㄤ', 'ㄎㄥ',
    'ㄎㄨ', 'ㄎㄨㄚ', 'ㄎㄨㄛ', 'ㄎㄨㄞ', 'ㄎㄨㄟ', 'ㄎㄨㄢ', 'ㄎㄨㄣ', 'ㄎㄨㄤ', 'ㄎㄨㄥ'
  ],
  'ㄏ': [ // h
    'ㄏㄚ', 'ㄏㄜ', 'ㄏㄞ', 'ㄏㄟ', 'ㄏㄠ', 'ㄏㄡ', 'ㄏㄢ', 'ㄏㄣ', 'ㄏㄤ', 'ㄏㄥ',
    'ㄏㄨ', 'ㄏㄨㄚ', 'ㄏㄨㄛ', 'ㄏㄨㄞ', 'ㄏㄨㄟ', 'ㄏㄨㄢ', 'ㄏㄨㄣ', 'ㄏㄨㄤ', 'ㄏㄨㄥ'
  ],
  'ㄐ': [ // j - only with ㄧ and ㄩ medials!
    'ㄐㄧ', 'ㄐㄧㄚ', 'ㄐㄧㄠ', 'ㄐㄧㄝ', 'ㄐㄧㄡ', 'ㄐㄧㄢ', 'ㄐㄧㄣ', 'ㄐㄧㄤ', 'ㄐㄧㄥ',
    'ㄐㄩ', 'ㄐㄩㄝ', 'ㄐㄩㄢ', 'ㄐㄩㄣ', 'ㄐㄩㄥ'
  ],
  'ㄑ': [ // q - only with ㄧ and ㄩ medials!
    'ㄑㄧ', 'ㄑㄧㄚ', 'ㄑㄧㄠ', 'ㄑㄧㄝ', 'ㄑㄧㄡ', 'ㄑㄧㄢ', 'ㄑㄧㄣ', 'ㄑㄧㄤ', 'ㄑㄧㄥ',
    'ㄑㄩ', 'ㄑㄩㄝ', 'ㄑㄩㄢ', 'ㄑㄩㄣ', 'ㄑㄩㄥ'
  ],
  'ㄒ': [ // x - only with ㄧ and ㄩ medials!
    'ㄒㄧ', 'ㄒㄧㄚ', 'ㄒㄧㄠ', 'ㄒㄧㄝ', 'ㄒㄧㄡ', 'ㄒㄧㄢ', 'ㄒㄧㄣ', 'ㄒㄧㄤ', 'ㄒㄧㄥ',
    'ㄒㄩ', 'ㄒㄩㄝ', 'ㄒㄩㄢ', 'ㄒㄩㄣ', 'ㄒㄩㄥ'
  ],
  'ㄓ': [ // zh - can be standalone or with ㄨ medial!
    'ㄓ', 'ㄓㄚ', 'ㄓㄠ', 'ㄓㄜ', 'ㄓㄟ', 'ㄓㄡ', 'ㄓㄢ', 'ㄓㄣ', 'ㄓㄤ', 'ㄓㄥ',
    'ㄓㄨ', 'ㄓㄨㄚ', 'ㄓㄨㄛ', 'ㄓㄨㄞ', 'ㄓㄨㄟ', 'ㄓㄨㄢ', 'ㄓㄨㄣ', 'ㄓㄨㄤ', 'ㄓㄨㄥ'
  ],
  'ㄔ': [ // ch - can be standalone or with ㄨ medial!
    'ㄔ', 'ㄔㄚ', 'ㄔㄠ', 'ㄔㄜ', 'ㄔㄡ', 'ㄔㄢ', 'ㄔㄣ', 'ㄔㄤ', 'ㄔㄥ',
    'ㄔㄨ', 'ㄔㄨㄚ', 'ㄔㄨㄛ', 'ㄔㄨㄞ', 'ㄔㄨㄟ', 'ㄔㄨㄢ', 'ㄔㄨㄣ', 'ㄔㄨㄤ', 'ㄔㄨㄥ'
  ],
  'ㄕ': [ // sh - can be standalone or with ㄨ medial! (no ㄕㄨㄥ)
    'ㄕ', 'ㄕㄚ', 'ㄕㄠ', 'ㄕㄜ', 'ㄕㄟ', 'ㄕㄡ', 'ㄕㄢ', 'ㄕㄣ', 'ㄕㄤ', 'ㄕㄥ',
    'ㄕㄨ', 'ㄕㄨㄚ', 'ㄕㄨㄛ', 'ㄕㄨㄞ', 'ㄕㄨㄟ', 'ㄕㄨㄢ', 'ㄕㄨㄣ', 'ㄕㄨㄤ'
  ],
  'ㄖ': [ // r - can be standalone or with ㄨ medial!
    'ㄖ', 'ㄖㄜ', 'ㄖㄠ', 'ㄖㄡ', 'ㄖㄢ', 'ㄖㄣ', 'ㄖㄤ', 'ㄖㄥ',
    'ㄖㄨ', 'ㄖㄨㄛ', 'ㄖㄨㄟ', 'ㄖㄨㄢ', 'ㄖㄨㄣ', 'ㄖㄨㄥ'
  ],
  'ㄗ': [ // z - can be standalone or with ㄨ medial!
    'ㄗ', 'ㄗㄚ', 'ㄗㄠ', 'ㄗㄜ', 'ㄗㄟ', 'ㄗㄡ', 'ㄗㄢ', 'ㄗㄣ', 'ㄗㄤ', 'ㄗㄥ',
    'ㄗㄨ', 'ㄗㄨㄛ', 'ㄗㄨㄟ', 'ㄗㄨㄢ', 'ㄗㄨㄣ', 'ㄗㄨㄥ'
  ],
  'ㄘ': [ // c - can be standalone or with ㄨ medial!
    'ㄘ', 'ㄘㄚ', 'ㄘㄠ', 'ㄘㄜ', 'ㄘㄡ', 'ㄘㄢ', 'ㄘㄣ', 'ㄘㄤ', 'ㄘㄥ',
    'ㄘㄨ', 'ㄘㄨㄛ', 'ㄘㄨㄟ', 'ㄘㄨㄢ', 'ㄘㄨㄣ', 'ㄘㄨㄥ'
  ],
  'ㄙ': [ // s - can be standalone or with ㄨ medial!
    'ㄙ', 'ㄙㄚ', 'ㄙㄠ', 'ㄙㄜ', 'ㄙㄡ', 'ㄙㄢ', 'ㄙㄣ', 'ㄙㄤ', 'ㄙㄥ',
    'ㄙㄨ', 'ㄙㄨㄛ', 'ㄙㄨㄟ', 'ㄙㄨㄢ', 'ㄙㄨㄣ', 'ㄙㄨㄥ'
  ],
};

/**
 * Check if a complete syllable (initial + medial + final) is valid
 * This uses the authoritative Taiwan MOE Zhuyin table
 */
export function isValidSyllableByTable(syllable: string): boolean {
  if (!syllable) return false;

  // Check all possible initials (including no initial)
  for (const [initial, validSyllables] of Object.entries(VALID_ZHUYIN_SYLLABLES)) {
    if (validSyllables.includes(syllable)) {
      return true;
    }
  }

  return false;
}

/**
 * Get all valid syllables for a given initial
 */
export function getValidSyllablesForInitial(initial: string): string[] {
  return VALID_ZHUYIN_SYLLABLES[initial] || [];
}

/**
 * Get all valid finals (without initial) for a given medial
 */
export function getValidFinalsForMedial(medial?: string): string[] {
  const noInitialSyllables = VALID_ZHUYIN_SYLLABLES[''] || [];

  if (!medial) {
    // Return standalone finals (no medial)
    return noInitialSyllables.filter(s => !s.match(/[ㄧㄨㄩ]/));
  }

  // Return finals that start with this medial
  return noInitialSyllables.filter(s => s.startsWith(medial));
}
