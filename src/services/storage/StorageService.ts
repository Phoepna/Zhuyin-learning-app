/**
 * Storage Service using AsyncStorage
 * Async key-value storage for React Native that works with Expo Go
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  /**
   * Sets a value in storage
   */
  async set(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error saving ${key} to storage:`, error);
      throw error;
    }
  }

  /**
   * Gets a value from storage
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error getting ${key} from storage:`, error);
      return null;
    }
  }

  /**
   * Gets a value with a default fallback
   */
  async getWithDefault<T>(key: string, defaultValue: T): Promise<T> {
    const value = await this.get<T>(key);
    return value !== null ? value : defaultValue;
  }

  /**
   * Checks if a key exists
   */
  async has(key: string): Promise<boolean> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.error(`Error checking ${key} in storage:`, error);
      return false;
    }
  }

  /**
   * Deletes a value from storage
   */
  async delete(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error deleting ${key} from storage:`, error);
    }
  }

  /**
   * Clears all storage (use with caution!)
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  /**
   * Gets all keys in storage
   */
  async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  /**
   * Sets a boolean value
   */
  async setBoolean(key: string, value: boolean): Promise<void> {
    await this.set(key, value);
  }

  /**
   * Gets a boolean value
   */
  async getBoolean(key: string, defaultValue: boolean = false): Promise<boolean> {
    const value = await this.get<boolean>(key);
    return value !== null ? value : defaultValue;
  }

  /**
   * Sets a number value
   */
  async setNumber(key: string, value: number): Promise<void> {
    await this.set(key, value);
  }

  /**
   * Gets a number value
   */
  async getNumber(key: string, defaultValue: number = 0): Promise<number> {
    const value = await this.get<number>(key);
    return value !== null ? value : defaultValue;
  }

  /**
   * Sets a string value
   */
  async setString(key: string, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  }

  /**
   * Gets a string value
   */
  async getString(key: string, defaultValue: string = ''): Promise<string> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null ? value : defaultValue;
    } catch (error) {
      console.error(`Error getting string ${key}:`, error);
      return defaultValue;
    }
  }

  /**
   * Gets the number of items in storage
   */
  async getSize(): Promise<number> {
    const keys = await this.getAllKeys();
    return keys.length;
  }
}

// Export singleton instance
export default new StorageService();

// Storage keys constants
export const StorageKeys = {
  USER_PROGRESS: 'user_progress',
  CHARACTER_PROGRESS: 'character_progress',
  LESSON_PROGRESS: 'lesson_progress',
  QUIZ_HISTORY: 'quiz_history',
  SETTINGS: 'settings',
  LAST_ACTIVE: 'last_active',
  TOTAL_STUDY_TIME: 'total_study_time',
  CURRENT_STREAK: 'current_streak',
  LONGEST_STREAK: 'longest_streak',
} as const;
