import { GameLevel } from '../types';

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    name: 'Beginner',
    speed: 0.1,
    obstacleCount: 5,
    coinCount: 8,
    trackLength: 100,
    difficulty: 'easy',
  },
  {
    id: 2,
    name: 'Intermediate',
    speed: 0.15,
    obstacleCount: 10,
    coinCount: 12,
    trackLength: 150,
    difficulty: 'medium',
  },
  {
    id: 3,
    name: 'Advanced',
    speed: 0.2,
    obstacleCount: 15,
    coinCount: 15,
    trackLength: 200,
    difficulty: 'hard',
  },
];

export const GAME_CONFIG = {
  START_LIVES: 3,
  COIN_POINTS: 100,
  TIME_BONUS_MULTIPLIER: 1,
  MAX_SCORE: 999999,
  CAR_START_POSITION: [0, 0.5, 0] as [number, number, number],
  CAMERA_OFFSET: [0, 3, 5] as [number, number, number],
  TRACK_WIDTH: 5,
};

export const COLORS = {
  primary: '#1890ff',
  success: '#52c41a',
  error: '#ff4d4f',
  warning: '#faad14',
  background: '#f5f5f5',
  surface: '#ffffff',
  text: '#000000',
  textSecondary: '#666666',
  car: '#ff6b6b',
  obstacle: '#ff7875',
  coin: '#ffd666',
  track: '#595959',
};

export const STORAGE_KEYS = {
  HIGH_SCORES: 'game_high_scores',
  LAST_LEVEL: 'game_last_level',
  BEST_SCORE: 'game_best_score',
};

