import { VOCABULARY } from '../data/curriculum';
import { GameSaveState, MasteryStatus, WordProgress, WorldId } from '../types/game';

const STORAGE_KEY = 'memory_quest_english_lab_v1';

export function createInitialSaveState(): GameSaveState {
  const wordProgress: Record<string, WordProgress> = {};
  VOCABULARY.forEach((v) => {
    wordProgress[v.id] = {
      wordId: v.id,
      status: 'new',
      attempts: 0,
      correctCount: 0,
      errorCount: 0,
    };
  });

  return {
    playerName: 'Alex',
    hasOnboarded: false,
    avatar: {
      skinTone: '#F1C6A7',
      hairStyle: 'short',
      hairColor: '#3B2F2F',
      outfitColor: '#83C9F4',
      glassesId: 'none',
      hatId: 'none',
      scarfId: 'none',
      petId: 'none',
    },
    unlockedShopItems: [],
    xp: 0,
    coins: 30,
    level: 1,
    badges: [],
    worlds: {
      1: { unlocked: true, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      2: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      3: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      4: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      5: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      6: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      7: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
      8: { unlocked: false, completed: false, stars: 0, completedSteps: 0, bestAccuracy: 0, speakingCompleted: false },
    },
    wordProgress,
    settings: {
      soundEnabled: true,
      speechEnabled: true,
      speechRate: 0.92,
      reducedMotion: false,
      showSpanishHints: true,
      highContrast: false,
    },
    analytics: {
      totalAttempts: 0,
      totalCorrect: 0,
      recognitionAttempts: 0,
      recognitionCorrect: 0,
      productionAttempts: 0,
      productionCorrect: 0,
      sentencesBuilt: 0,
      grammarErrors: {},
      timeSpentSeconds: 0,
    },
    lastWorldId: 1,
  };
}

export function loadSaveState(): GameSaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSaveState();
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;
    const base = createInitialSaveState();
    return {
      ...base,
      ...parsed,
      avatar: { ...base.avatar, ...(parsed.avatar || {}) },
      worlds: { ...base.worlds, ...(parsed.worlds || {}) },
      wordProgress: { ...base.wordProgress, ...(parsed.wordProgress || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      analytics: {
        ...base.analytics,
        ...(parsed.analytics || {}),
        grammarErrors: { ...(parsed.analytics?.grammarErrors || {}) },
      },
    };
  } catch {
    return createInitialSaveState();
  }
}

export function persistSaveState(state: GameSaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSaveState(): GameSaveState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return createInitialSaveState();
}

export function calculateLevelFromXp(xp: number): { level: number; currentXpInLevel: number; xpForNextLevel: number } {
  const xpPerLevel = 120;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const currentXpInLevel = xp % xpPerLevel;
  return { level, currentXpInLevel, xpForNextLevel: xpPerLevel };
}

export function computeWordStatus(attempts: number, correctCount: number, errorCount: number): MasteryStatus {
  if (attempts === 0) return 'new';
  if (errorCount > 0 && correctCount <= errorCount) return 'needs_practice';
  if (correctCount >= 3 && correctCount / attempts >= 0.75) return 'mastered';
  return 'learning';
}

export function countCompletedWorlds(state: GameSaveState): number {
  return (Object.keys(state.worlds) as unknown as WorldId[]).filter((id) => state.worlds[id]?.completed).length;
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function exportAnalyticsCsv(state: GameSaveState): string {
  const lines: string[] = [
    'Section,Item,Category,Status,Attempts,Correct,Errors,Accuracy%',
  ];

  VOCABULARY.forEach((word) => {
    const wp = state.wordProgress[word.id];
    const attempts = wp?.attempts ?? 0;
    const correct = wp?.correctCount ?? 0;
    const errors = wp?.errorCount ?? 0;
    const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    lines.push(
      `Vocabulary,"${word.word}","${word.category}",${wp?.status ?? 'new'},${attempts},${correct},${errors},${acc}%`
    );
  });

  lines.push('');
  lines.push('Summary Metric,Value');
  lines.push(`Player Name,"${state.playerName}"`);
  lines.push(`Level,${state.level}`);
  lines.push(`XP,${state.xp}`);
  lines.push(`Worlds Completed,${countCompletedWorlds(state)}/8`);
  lines.push(`Recognition Attempts,${state.analytics.recognitionAttempts}`);
  lines.push(`Recognition Correct,${state.analytics.recognitionCorrect}`);
  lines.push(`Production Attempts,${state.analytics.productionAttempts}`);
  lines.push(`Production Correct,${state.analytics.productionCorrect}`);
  lines.push(`Sentences Built,${state.analytics.sentencesBuilt}`);
  lines.push(`Time Spent,${formatDuration(state.analytics.timeSpentSeconds)}`);

  return lines.join('\n');
}
