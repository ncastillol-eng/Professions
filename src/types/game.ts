export type ScreenId =
  | 'TITLE'
  | 'AVATAR_SETUP'
  | 'HUB'
  | 'WORLD_PLAY'
  | 'SPEAKING'
  | 'COLLECTION'
  | 'PRACTICE_AGAIN'
  | 'AVATAR_SHOP'
  | 'TEACHER';

export type WorldId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type MasteryStatus = 'new' | 'learning' | 'needs_practice' | 'mastered';

export type GrammarRole = 'subject' | 'verb' | 'complement' | 'adjective' | 'neutral';

export interface AvatarConfig {
  skinTone: string;
  hairStyle: 'short' | 'curly' | 'long' | 'bun' | 'spiky' | 'bob';
  hairColor: string;
  outfitColor: string;
  glassesId: 'none' | 'round' | 'square';
  hatId: 'none' | 'cap' | 'beret' | 'explorer' | 'crown';
  scarfId: 'none' | 'lavender' | 'mint' | 'sunshine';
  petId: 'none' | 'owl' | 'cat' | 'fox';
}

export interface ShopItem {
  id: string;
  category: 'glasses' | 'hat' | 'scarf' | 'pet';
  value: string;
  name: string;
  description: string;
  cost: number;
}

export interface VocabItem {
  id: string;
  word: string;
  spanish: string;
  worldId: WorldId;
  category: string;
  exampleSentence: string;
  iconKey: string;
  toolWord?: string;
  toolSpanish?: string;
  activityPhrase?: string;
  relatedPlace?: string;
  room?: 'bedroom' | 'kitchen' | 'bathroom' | 'living_room';
  functionPhrase?: string;
  grammarHint?: string;
}

export interface WordProgress {
  wordId: string;
  status: MasteryStatus;
  attempts: number;
  correctCount: number;
  errorCount: number;
  lastPracticedAt?: number;
}

export interface WorldProgress {
  unlocked: boolean;
  completed: boolean;
  stars: number; // 0..3
  completedSteps: number;
  bestAccuracy: number;
  speakingCompleted: boolean;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  worldId: WorldId;
  color: string;
}

export interface PlayerSettings {
  soundEnabled: boolean;
  speechEnabled: boolean;
  speechRate: number; // 0.75 (slow) | 0.95 (normal)
  reducedMotion: boolean;
  showSpanishHints: boolean;
  highContrast: boolean;
}

export interface AnalyticsStats {
  totalAttempts: number;
  totalCorrect: number;
  recognitionAttempts: number;
  recognitionCorrect: number;
  productionAttempts: number;
  productionCorrect: number;
  sentencesBuilt: number;
  grammarErrors: Record<string, number>;
  timeSpentSeconds: number;
}

export interface GameSaveState {
  playerName: string;
  hasOnboarded: boolean;
  avatar: AvatarConfig;
  unlockedShopItems: string[];
  xp: number;
  coins: number;
  level: number;
  badges: string[];
  worlds: Record<WorldId, WorldProgress>;
  wordProgress: Record<string, WordProgress>;
  settings: PlayerSettings;
  analytics: AnalyticsStats;
  lastWorldId: WorldId;
}

export interface MemoryCardData {
  uid: string;
  pairId: string;
  wordId: string;
  cardType: 'image' | 'word' | 'tool' | 'activity' | 'sentence' | 'role_part';
  primaryText: string;
  secondaryText?: string;
  iconKey?: string;
  speechText: string;
  grammarRole?: GrammarRole;
  isMatched: boolean;
  isFlipped: boolean;
}
