export interface GameLevel {
  id: number;
  name: string;
  speed: number;
  obstacleCount: number;
  coinCount: number;
  trackLength: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GameScore {
  id: string;
  playerName: string;
  score: number;
  level: number;
  timestamp: number;
  timeSurvived: number;
  coinsCollected: number;
}

export interface GameState {
  score: number;
  lives: number;
  level: number;
  coinsCollected: number;
  timeSurvived: number;
  gameOver: boolean;
  isPaused: boolean;
  hasWon: boolean;
}

export interface ObstacleProps {
  position: [number, number, number];
  scale?: [number, number, number];
  type?: 'cube' | 'sphere' | 'pyramid';
}

export interface CoinProps {
  position: [number, number, number];
  collected?: boolean;
}

export interface GameSceneProps {
  level: number;
  onCollectCoin: () => void;
  onHitObstacle: () => void;
  onLevelComplete: () => void;
}

