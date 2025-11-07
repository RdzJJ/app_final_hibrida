import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameScore } from '../types';
import { STORAGE_KEYS } from '../constants/gameConfig';

export const StorageService = {
  // High Scores
  async getHighScores(): Promise<GameScore[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading high scores:', error);
      return [];
    }
  },

  async saveScore(score: GameScore): Promise<void> {
    try {
      const scores = await this.getHighScores();
      scores.push(score);
      scores.sort((a, b) => b.score - a.score);
      const topScores = scores.slice(0, 10); // Keep top 10
      await AsyncStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(topScores));
    } catch (error) {
      console.error('Error saving score:', error);
    }
  },

  async getBestScore(): Promise<number> {
    try {
      const scores = await this.getHighScores();
      return scores.length > 0 ? scores[0].score : 0;
    } catch (error) {
      console.error('Error getting best score:', error);
      return 0;
    }
  },

  async clearAllScores(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.HIGH_SCORES);
    } catch (error) {
      console.error('Error clearing scores:', error);
    }
  },

  // Last Level
  async getLastLevel(): Promise<number> {
    try {
      const level = await AsyncStorage.getItem(STORAGE_KEYS.LAST_LEVEL);
      return level ? parseInt(level) : 1;
    } catch (error) {
      console.error('Error reading last level:', error);
      return 1;
    }
  },

  async saveLastLevel(level: number): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_LEVEL, level.toString());
    } catch (error) {
      console.error('Error saving last level:', error);
    }
  },
};

