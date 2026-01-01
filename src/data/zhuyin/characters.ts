import type { ZhuyinCharacter } from '@/types/zhuyin';

/**
 * Complete set of Zhuyin (BoPoMoFo) characters
 * Total: 37 characters (21 initials + 16 finals)
 */

// INITIALS (聲母) - 21 consonants
export const ZHUYIN_INITIALS: ZhuyinCharacter[] = [
  {
    id: 'init_b',
    symbol: 'ㄅ',
    type: 'initial',
    romanization: 'b',
    description: 'Like "b" in "boy"',
    category: 'Labial',
  },
  {
    id: 'init_p',
    symbol: 'ㄆ',
    type: 'initial',
    romanization: 'p',
    description: 'Like "p" in "park" (aspirated)',
    category: 'Labial',
  },
  {
    id: 'init_m',
    symbol: 'ㄇ',
    type: 'initial',
    romanization: 'm',
    description: 'Like "m" in "mom"',
    category: 'Labial',
  },
  {
    id: 'init_f',
    symbol: 'ㄈ',
    type: 'initial',
    romanization: 'f',
    description: 'Like "f" in "fan"',
    category: 'Labial',
  },
  {
    id: 'init_d',
    symbol: 'ㄉ',
    type: 'initial',
    romanization: 'd',
    description: 'Like "d" in "day"',
    category: 'Alveolar',
  },
  {
    id: 'init_t',
    symbol: 'ㄊ',
    type: 'initial',
    romanization: 't',
    description: 'Like "t" in "tea" (aspirated)',
    category: 'Alveolar',
  },
  {
    id: 'init_n',
    symbol: 'ㄋ',
    type: 'initial',
    romanization: 'n',
    description: 'Like "n" in "no"',
    category: 'Alveolar',
  },
  {
    id: 'init_l',
    symbol: 'ㄌ',
    type: 'initial',
    romanization: 'l',
    description: 'Like "l" in "love"',
    category: 'Alveolar',
  },
  {
    id: 'init_g',
    symbol: 'ㄍ',
    type: 'initial',
    romanization: 'g',
    description: 'Like "g" in "go"',
    category: 'Velar',
  },
  {
    id: 'init_k',
    symbol: 'ㄎ',
    type: 'initial',
    romanization: 'k',
    description: 'Like "k" in "kite" (aspirated)',
    category: 'Velar',
  },
  {
    id: 'init_h',
    symbol: 'ㄏ',
    type: 'initial',
    romanization: 'h',
    description: 'Like "h" in "hello"',
    category: 'Velar',
  },
  {
    id: 'init_j',
    symbol: 'ㄐ',
    type: 'initial',
    romanization: 'j',
    description: 'Like "j" in "jeep" (palatalized)',
    category: 'Palatal',
  },
  {
    id: 'init_q',
    symbol: 'ㄑ',
    type: 'initial',
    romanization: 'q',
    description: 'Like "ch" in "cheese" (aspirated, palatalized)',
    category: 'Palatal',
  },
  {
    id: 'init_x',
    symbol: 'ㄒ',
    type: 'initial',
    romanization: 'x',
    description: 'Like "sh" in "sheep" (palatalized)',
    category: 'Palatal',
  },
  {
    id: 'init_zh',
    symbol: 'ㄓ',
    type: 'initial',
    romanization: 'zh',
    description: 'Like "j" in "jump" (retroflex)',
    category: 'Retroflex',
  },
  {
    id: 'init_ch',
    symbol: 'ㄔ',
    type: 'initial',
    romanization: 'ch',
    description: 'Like "ch" in "church" (aspirated, retroflex)',
    category: 'Retroflex',
  },
  {
    id: 'init_sh',
    symbol: 'ㄕ',
    type: 'initial',
    romanization: 'sh',
    description: 'Like "sh" in "ship" (retroflex)',
    category: 'Retroflex',
  },
  {
    id: 'init_r',
    symbol: 'ㄖ',
    type: 'initial',
    romanization: 'r',
    description: 'Like "r" in "run" but softer',
    category: 'Retroflex',
  },
  {
    id: 'init_z',
    symbol: 'ㄗ',
    type: 'initial',
    romanization: 'z',
    description: 'Like "ds" in "suds"',
    category: 'Sibilant',
  },
  {
    id: 'init_c',
    symbol: 'ㄘ',
    type: 'initial',
    romanization: 'c',
    description: 'Like "ts" in "cats" (aspirated)',
    category: 'Sibilant',
  },
  {
    id: 'init_s',
    symbol: 'ㄙ',
    type: 'initial',
    romanization: 's',
    description: 'Like "s" in "sun"',
    category: 'Sibilant',
  },
];

// FINALS (韻母) - 16 vowels and compound vowels
export const ZHUYIN_FINALS: ZhuyinCharacter[] = [
  // Medials first (ㄧ ㄨ ㄩ)
  {
    id: 'medial_i',
    symbol: 'ㄧ',
    type: 'medial',
    romanization: 'i/yi',
    description: 'Like "ee" in "see"',
    category: 'Medials',
  },
  {
    id: 'medial_u',
    symbol: 'ㄨ',
    type: 'medial',
    romanization: 'u/wu',
    description: 'Like "oo" in "food"',
    category: 'Medials',
  },
  {
    id: 'medial_v',
    symbol: 'ㄩ',
    type: 'medial',
    romanization: 'ü/yu',
    description: 'Like "u" in French "tu"',
    category: 'Medials',
  },
  // Simple Finals
  {
    id: 'final_a',
    symbol: 'ㄚ',
    type: 'final',
    romanization: 'a',
    description: 'Like "a" in "father"',
    category: 'Simple Finals',
  },
  {
    id: 'final_o',
    symbol: 'ㄛ',
    type: 'final',
    romanization: 'o',
    description: 'Like "o" in "go"',
    category: 'Simple Finals',
  },
  {
    id: 'final_e',
    symbol: 'ㄜ',
    type: 'final',
    romanization: 'e',
    description: 'Like "u" in "up"',
    category: 'Simple Finals',
  },
  {
    id: 'final_eh',
    symbol: 'ㄝ',
    type: 'final',
    romanization: 'ê',
    description: 'Like "e" in "net"',
    category: 'Simple Finals',
  },
  // Compound Finals
  {
    id: 'final_ai',
    symbol: 'ㄞ',
    type: 'final',
    romanization: 'ai',
    description: 'Like "ai" in "aisle"',
    category: 'Compound Finals',
  },
  {
    id: 'final_ei',
    symbol: 'ㄟ',
    type: 'final',
    romanization: 'ei',
    description: 'Like "ay" in "say"',
    category: 'Compound Finals',
  },
  {
    id: 'final_ao',
    symbol: 'ㄠ',
    type: 'final',
    romanization: 'ao',
    description: 'Like "ow" in "cow"',
    category: 'Compound Finals',
  },
  {
    id: 'final_ou',
    symbol: 'ㄡ',
    type: 'final',
    romanization: 'ou',
    description: 'Like "o" in "go"',
    category: 'Compound Finals',
  },
  // Nasal Finals
  {
    id: 'final_an',
    symbol: 'ㄢ',
    type: 'final',
    romanization: 'an',
    description: 'Like "an" in "can"',
    category: 'Nasal Finals',
  },
  {
    id: 'final_en',
    symbol: 'ㄣ',
    type: 'final',
    romanization: 'en',
    description: 'Like "en" in "open"',
    category: 'Nasal Finals',
  },
  {
    id: 'final_ang',
    symbol: 'ㄤ',
    type: 'final',
    romanization: 'ang',
    description: 'Like "ong" in "song"',
    category: 'Nasal Finals',
  },
  {
    id: 'final_eng',
    symbol: 'ㄥ',
    type: 'final',
    romanization: 'eng',
    description: 'Like "ung" in "sung"',
    category: 'Nasal Finals',
  },
  // Special
  {
    id: 'final_er',
    symbol: 'ㄦ',
    type: 'final',
    romanization: 'er',
    description: 'Like "er" in "her"',
    category: 'Special',
  },
];

// Combine all characters
export const ALL_ZHUYIN_CHARACTERS: ZhuyinCharacter[] = [
  ...ZHUYIN_INITIALS,
  ...ZHUYIN_FINALS,
];

// Helper to get character by ID
export function getCharacterById(id: string): ZhuyinCharacter | undefined {
  return ALL_ZHUYIN_CHARACTERS.find((char) => char.id === id);
}

// Helper to get character by symbol
export function getCharacterBySymbol(symbol: string): ZhuyinCharacter | undefined {
  return ALL_ZHUYIN_CHARACTERS.find((char) => char.symbol === symbol);
}

// Helper to get characters by type
export function getCharactersByType(type: 'initial' | 'medial' | 'final'): ZhuyinCharacter[] {
  return ALL_ZHUYIN_CHARACTERS.filter((char) => char.type === type);
}

// Helper to get characters by category
export function getCharactersByCategory(category: string): ZhuyinCharacter[] {
  return ALL_ZHUYIN_CHARACTERS.filter((char) => char.category === category);
}

// Export counts for validation
export const ZHUYIN_COUNTS = {
  initials: ZHUYIN_INITIALS.length,   // 21
  finals: ZHUYIN_FINALS.length,       // 16 (includes 3 medials)
  total: ALL_ZHUYIN_CHARACTERS.length, // 37
};
