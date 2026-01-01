/**
 * Audio Service using Text-to-Speech (TTS)
 * Provides pronunciation for Zhuyin characters, combinations, and words
 */

import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { COMMON_COMBINATIONS } from '@/data/zhuyin/combinations';

// Mapping of Zhuyin symbols to example Chinese characters for TTS
const ZHUYIN_TO_CHINESE: Record<string, string> = {
  // Initials
  'ㄅ': '波', // bō
  'ㄆ': '坡', // pō
  'ㄇ': '摸', // mō
  'ㄈ': '佛', // fó
  'ㄉ': '得', // dé
  'ㄊ': '特', // tè
  'ㄋ': '呢', // ne
  'ㄌ': '了', // le
  'ㄍ': '哥', // gē
  'ㄎ': '科', // kē
  'ㄏ': '喝', // hē
  'ㄐ': '雞', // jī
  'ㄑ': '七', // qī
  'ㄒ': '西', // xī
  'ㄓ': '知', // zhī
  'ㄔ': '吃', // chī
  'ㄕ': '詩', // shī
  'ㄖ': '日', // rì
  'ㄗ': '資', // zī
  'ㄘ': '次', // cì
  'ㄙ': '思', // sī

  // Medials & Finals
  'ㄧ': '一', // yī
  'ㄨ': '烏', // wū
  'ㄩ': '於', // yú
  'ㄚ': '啊', // ā
  'ㄛ': '喔', // ō
  'ㄜ': '呃', // e
  'ㄝ': '耶', // yē
  'ㄞ': '哀', // āi
  'ㄟ': '欸', // ēi
  'ㄠ': '熬', // áo
  'ㄡ': '歐', // ōu
  'ㄢ': '安', // ān
  'ㄣ': '恩', // ēn
  'ㄤ': '昂', // áng
  'ㄥ': '亨', // hēng
  'ㄦ': '兒', // ér
};

class AudioService {
  private currentSpeech: string | null = null;
  private speed: number = 1.0; // Default normal speed
  private audioConfigured: boolean = false;

  /**
   * Configures audio to play even when device is in silent mode
   */
  private async configureAudio(): Promise<void> {
    if (this.audioConfigured) return;

    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true, // Play even when silent switch is on
        staysActiveInBackground: false,
        shouldDuckAndroid: false,
      });
      this.audioConfigured = true;
      console.log('AudioService: Configured to play in silent mode');
    } catch (error) {
      console.error('AudioService: Failed to configure audio mode:', error);
    }
  }

  /**
   * Converts Zhuyin symbols to Chinese characters for TTS
   * For combinations, uses actual Chinese words from our data
   */
  private convertZhuyinToChinese(text: string): string {
    // If it's already Chinese (contains Chinese characters), return as-is
    if (/[\u4e00-\u9fa5]/.test(text)) {
      return text;
    }

    const originalText = text;
    const cleanText = text.replace(/[ˉˊˇˋ˙]/g, '');

    // If it's a single Zhuyin character, use the teaching pronunciation
    if (cleanText.length === 1 && ZHUYIN_TO_CHINESE[cleanText]) {
      return ZHUYIN_TO_CHINESE[cleanText];
    }

    // For combinations (multiple Zhuyin characters), look up in our combinations data
    if (cleanText.length > 1) {
      // Try to find matching combination in our data
      const match = COMMON_COMBINATIONS.find(combo => {
        // Remove tone marks from the combination syllable for comparison
        const comboSyllable = combo.syllable.replace(/[ˉˊˇˋ˙]/g, '');
        return comboSyllable === cleanText || combo.syllable === originalText;
      });

      if (match && match.exampleWords && match.exampleWords.length > 0) {
        // Extract the Chinese character from the first example word
        // Format is like "八 (eight)" or "冷 (cold)"
        const firstExample = match.exampleWords[0];
        const chineseChar = firstExample.split(' ')[0]; // Get "八" from "八 (eight)"

        console.log(`AudioService: Found combination ${originalText} → ${chineseChar} (${match.pinyin})`);
        return chineseChar;
      }

      // If not found in combinations, try character-by-character (fallback)
      console.warn(`AudioService: Combination ${originalText} not found in data, using fallback`);
      let result = '';
      for (const char of cleanText) {
        if (ZHUYIN_TO_CHINESE[char]) {
          result += ZHUYIN_TO_CHINESE[char];
        } else {
          result += char;
        }
      }
      return result || text;
    }

    return text; // Fallback to original
  }

  /**
   * Tests if TTS is working
   */
  async testTTS(): Promise<boolean> {
    try {
      // Configure audio first
      await this.configureAudio();

      console.log('Testing TTS with simple phrase...');

      // Check if speech is available
      const available = await Speech.isSpeakingAsync();
      console.log('Speech engine available:', !available);

      // Try speaking a simple Chinese phrase
      await new Promise<void>((resolve, reject) => {
        Speech.speak('你好', {
          language: 'zh-TW',
          pitch: 1.0,
          rate: 1.0,
          onDone: () => {
            console.log('TTS test successful!');
            resolve();
          },
          onError: (error) => {
            console.error('TTS test failed:', error);
            reject(error);
          },
        });
      });

      return true;
    } catch (error) {
      console.error('TTS not working:', error);
      return false;
    }
  }

  /**
   * Speaks text using TTS
   * @param text - Chinese text or Zhuyin to speak
   * @param speed - Playback speed (0.5 = slow, 1.0 = normal, 1.5 = fast)
   */
  async speak(text: string, speed?: number): Promise<void> {
    if (!text || text.trim().length === 0) {
      console.warn('AudioService: Empty text provided');
      return;
    }

    // Configure audio to play in silent mode (iOS)
    await this.configureAudio();

    // Stop any currently playing speech
    await this.stop();

    const playbackSpeed = speed || this.speed;

    // Convert Zhuyin to Chinese if needed
    const speakableText = this.convertZhuyinToChinese(text);

    console.log('AudioService: Converting', text, '→', speakableText);
    console.log('AudioService: Speaking with speed', playbackSpeed, 'language: zh-TW');

    return new Promise((resolve, reject) => {
      this.currentSpeech = text;

      try {
        Speech.speak(speakableText, {
          language: 'zh-TW', // Taiwan Mandarin
          pitch: 1.0,
          rate: playbackSpeed,
          onDone: () => {
            console.log('AudioService: Speech completed');
            this.currentSpeech = null;
            resolve();
          },
          onError: (error) => {
            console.error('AudioService: TTS Error:', error);
            this.currentSpeech = null;
            reject(error);
          },
          onStopped: () => {
            console.log('AudioService: Speech stopped');
            this.currentSpeech = null;
          },
          onStarted: () => {
            console.log('AudioService: Speech started');
          },
        });
      } catch (error) {
        console.error('AudioService: Failed to initiate speech:', error);
        this.currentSpeech = null;
        reject(error);
      }
    });
  }

  /**
   * Speaks a Zhuyin character
   */
  async speakCharacter(symbol: string, speed?: number): Promise<void> {
    return this.speak(symbol, speed);
  }

  /**
   * Speaks a Zhuyin syllable/combination
   */
  async speakSyllable(syllable: string, speed?: number): Promise<void> {
    // Remove tone marks for TTS (TTS will handle tones from context)
    const cleanSyllable = syllable.replace(/[ˊˇˋ˙]/g, '');
    return this.speak(cleanSyllable, speed);
  }

  /**
   * Speaks a Chinese word or phrase
   */
  async speakWord(chineseText: string, speed?: number): Promise<void> {
    return this.speak(chineseText, speed);
  }

  /**
   * Speaks multiple items in sequence
   * Useful for speaking word components one by one
   */
  async speakSequence(texts: string[], delayMs: number = 300, speed?: number): Promise<void> {
    for (const text of texts) {
      await this.speak(text, speed);
      // Add small delay between items
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  /**
   * Stops any currently playing speech
   */
  async stop(): Promise<void> {
    if (this.currentSpeech !== null) {
      await Speech.stop();
      this.currentSpeech = null;
    }
  }

  /**
   * Pauses the current speech (if supported)
   */
  async pause(): Promise<void> {
    await Speech.pause();
  }

  /**
   * Resumes paused speech (if supported)
   */
  async resume(): Promise<void> {
    await Speech.resume();
  }

  /**
   * Sets the default playback speed
   * @param speed - 0.5 (slow), 1.0 (normal), or 1.5 (fast)
   */
  setSpeed(speed: number): void {
    // Clamp speed between 0.5 and 1.5
    this.speed = Math.max(0.5, Math.min(1.5, speed));
  }

  /**
   * Gets the current speed setting
   */
  getSpeed(): number {
    return this.speed;
  }

  /**
   * Checks if TTS is currently speaking
   */
  isSpeaking(): boolean {
    return this.currentSpeech !== null;
  }

  /**
   * Gets available voices (for future enhancement)
   */
  async getAvailableVoices(): Promise<Speech.Voice[]> {
    return Speech.getAvailableVoicesAsync();
  }
}

// Create singleton instance
const audioServiceInstance = new AudioService();

// Export as both default and named export for compatibility
export default audioServiceInstance;
export { audioServiceInstance as audioService };
