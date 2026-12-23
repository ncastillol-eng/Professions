import { useCallback, useEffect, useState } from 'react';
import { AvatarShop } from './components/avatar/AvatarShop';
import { VocabularyCollection } from './components/collection/VocabularyCollection';
import { PracticeAgainMode } from './components/game/PracticeAgainMode';
import { SpeakingChallenge } from './components/game/SpeakingChallenge';
import { WorldPlayView } from './components/game/WorldPlayView';
import { AvatarSetupScreen } from './components/hub/AvatarSetupScreen';
import { GameHub } from './components/hub/GameHub';
import { SettingsModal } from './components/hub/SettingsModal';
import { TitleScreen } from './components/hub/TitleScreen';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { BADGES, VOCABULARY } from './data/curriculum';
import { AvatarConfig, GameSaveState, PlayerSettings, ScreenId, ShopItem, WorldId } from './types/game';
import { soundFX } from './utils/audio';
import {
  calculateLevelFromXp,
  clearSaveState,
  computeWordStatus,
  loadSaveState,
  persistSaveState,
} from './utils/storage';

export default function App() {
  const [saveState, setSaveState] = useState<GameSaveState>(() => loadSaveState());
  const [screen, setScreen] = useState<ScreenId>('TITLE');
  const [activeWorldId, setActiveWorldId] = useState<WorldId>(saveState.lastWorldId || 1);
  const [speakingWorldId, setSpeakingWorldId] = useState<WorldId>(1);
  const [showSettings, setShowSettings] = useState(false);

  // Sync audio & accessibility flags
  useEffect(() => {
    soundFX.enabled = saveState.settings.soundEnabled;
    persistSaveState(saveState);

    const root = document.documentElement;
    if (saveState.settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }

    if (saveState.settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [saveState]);

  // Track study time spent while inside gameplay/practice/speaking screens
  useEffect(() => {
    const isActiveStudy =
      screen === 'WORLD_PLAY' || screen === 'PRACTICE_AGAIN' || screen === 'SPEAKING';
    if (!isActiveStudy) return;

    const timer = window.setInterval(() => {
      setSaveState((prev) => ({
        ...prev,
        analytics: {
          ...prev.analytics,
          timeSpentSeconds: prev.analytics.timeSpentSeconds + 1,
        },
      }));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen]);

  // Global Esc shortcut for Settings / Hub return
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showSettings) {
          setShowSettings(false);
        } else if (screen === 'WORLD_PLAY' || screen === 'PRACTICE_AGAIN' || screen === 'SPEAKING') {
          setScreen('HUB');
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showSettings, screen]);

  const handleReward = useCallback((xpEarned: number, coinsEarned: number) => {
    setSaveState((prev) => {
      const nextXp = prev.xp + xpEarned;
      const { level } = calculateLevelFromXp(nextXp);
      return {
        ...prev,
        xp: nextXp,
        coins: prev.coins + coinsEarned,
        level,
      };
    });
  }, []);

  const handleWordAttempt = useCallback(
    (wordId: string, isCorrect: boolean, isRecognition = true) => {
      setSaveState((prev) => {
        const existing = prev.wordProgress[wordId] || {
          wordId,
          status: 'new',
          attempts: 0,
          correctCount: 0,
          errorCount: 0,
        };
        const attempts = existing.attempts + 1;
        const correctCount = existing.correctCount + (isCorrect ? 1 : 0);
        const errorCount = existing.errorCount + (isCorrect ? 0 : 1);
        const status = computeWordStatus(attempts, correctCount, errorCount);

        const nextWordProgress = {
          ...prev.wordProgress,
          [wordId]: {
            ...existing,
            attempts,
            correctCount,
            errorCount,
            status,
            lastPracticedAt: Date.now(),
          },
        };

        // Check Vocabulary Hunter badge (20+ words practiced)
        const practicedCount = VOCABULARY.filter(
          (v) => (nextWordProgress[v.id]?.attempts || 0) > 0
        ).length;
        const nextBadges = [...prev.badges];
        if (practicedCount >= 20 && !nextBadges.includes('badge_hunter')) {
          nextBadges.push('badge_hunter');
        }

        return {
          ...prev,
          badges: nextBadges,
          wordProgress: nextWordProgress,
          analytics: {
            ...prev.analytics,
            totalAttempts: prev.analytics.totalAttempts + 1,
            totalCorrect: prev.analytics.totalCorrect + (isCorrect ? 1 : 0),
            recognitionAttempts:
              prev.analytics.recognitionAttempts + (isRecognition ? 1 : 0),
            recognitionCorrect:
              prev.analytics.recognitionCorrect + (isRecognition && isCorrect ? 1 : 0),
          },
        };
      });
    },
    []
  );

  const handleGrammarAttempt = useCallback((grammarCategory: string, isCorrect: boolean) => {
    setSaveState((prev) => {
      const nextGrammarErrors = { ...prev.analytics.grammarErrors };
      if (!isCorrect) {
        nextGrammarErrors[grammarCategory] = (nextGrammarErrors[grammarCategory] || 0) + 1;
      }
      return {
        ...prev,
        analytics: {
          ...prev.analytics,
          totalAttempts: prev.analytics.totalAttempts + 1,
          totalCorrect: prev.analytics.totalCorrect + (isCorrect ? 1 : 0),
          productionAttempts: prev.analytics.productionAttempts + 1,
          productionCorrect: prev.analytics.productionCorrect + (isCorrect ? 1 : 0),
          sentencesBuilt: prev.analytics.sentencesBuilt + (isCorrect ? 1 : 0),
          grammarErrors: nextGrammarErrors,
        },
      };
    });
  }, []);

  const handleCompleteWorld = useCallback(
    (worldId: WorldId, stars: number, accuracy: number) => {
      setSaveState((prev) => {
        const nextWorlds = { ...prev.worlds };
        const cur = nextWorlds[worldId];
        nextWorlds[worldId] = {
          ...cur,
          unlocked: true,
          completed: true,
          stars: Math.max(cur.stars, stars),
          bestAccuracy: Math.max(cur.bestAccuracy, accuracy),
        };

        // Unlock next world sequentially
        if (worldId < 8) {
          const nextId = (worldId + 1) as WorldId;
          nextWorlds[nextId] = {
            ...nextWorlds[nextId],
            unlocked: true,
          };
        }

        const nextBadges = [...prev.badges];
        const worldBadge = BADGES.find((b) => b.worldId === worldId && b.id !== 'badge_hunter');
        if (worldBadge && !nextBadges.includes(worldBadge.id)) {
          nextBadges.push(worldBadge.id);
        }

        return {
          ...prev,
          worlds: nextWorlds,
          badges: nextBadges,
          lastWorldId: worldId < 8 ? ((worldId + 1) as WorldId) : 8,
        };
      });
    },
    []
  );

  const handleCompleteSpeaking = useCallback((worldId: WorldId) => {
    setSaveState((prev) => {
      const alreadyDone = prev.worlds[worldId]?.speakingCompleted;
      const nextXp = prev.xp + (alreadyDone ? 10 : 25);
      const nextCoins = prev.coins + (alreadyDone ? 5 : 15);
      const { level } = calculateLevelFromXp(nextXp);
      return {
        ...prev,
        xp: nextXp,
        coins: nextCoins,
        level,
        worlds: {
          ...prev.worlds,
          [worldId]: {
            ...prev.worlds[worldId],
            speakingCompleted: true,
          },
        },
      };
    });
  }, []);

  const handleContinueAdventure = () => {
    // Pick highest unlocked incomplete world, else World 8
    const target = ([1, 2, 3, 4, 5, 6, 7, 8] as WorldId[]).find(
      (id) => saveState.worlds[id].unlocked && !saveState.worlds[id].completed
    ) || saveState.lastWorldId || 1;
    setActiveWorldId(target);
    setScreen('WORLD_PLAY');
  };

  const handleBuyShopItem = (item: ShopItem) => {
    setSaveState((prev) => {
      if (prev.unlockedShopItems.includes(item.id) || prev.coins < item.cost) return prev;
      const nextAvatar = { ...prev.avatar };
      if (item.category === 'glasses') nextAvatar.glassesId = item.value as AvatarConfig['glassesId'];
      if (item.category === 'hat') nextAvatar.hatId = item.value as AvatarConfig['hatId'];
      if (item.category === 'scarf') nextAvatar.scarfId = item.value as AvatarConfig['scarfId'];
      if (item.category === 'pet') nextAvatar.petId = item.value as AvatarConfig['petId'];

      return {
        ...prev,
        coins: prev.coins - item.cost,
        unlockedShopItems: [...prev.unlockedShopItems, item.id],
        avatar: nextAvatar,
      };
    });
  };

  const handleUpdateSettings = (next: PlayerSettings) => {
    setSaveState((prev) => ({ ...prev, settings: next }));
  };

  const handleResetProgress = () => {
    const fresh = clearSaveState();
    setSaveState(fresh);
    setScreen('TITLE');
  };

  return (
    <>
      {screen === 'TITLE' && (
        <TitleScreen
          onQuickPlay={() => {
            setActiveWorldId(1);
            setScreen('WORLD_PLAY');
          }}
          saveState={saveState}
          onStart={() => {
            if (!saveState.hasOnboarded) {
              setScreen('AVATAR_SETUP');
            } else {
              setScreen('HUB');
            }
          }}
        />
      )}

      {screen === 'AVATAR_SETUP' && (
        <AvatarSetupScreen
          initialName={saveState.playerName}
          initialAvatar={saveState.avatar}
          onConfirm={(name, avatar) => {
            setSaveState((prev) => ({
              ...prev,
              playerName: name,
              avatar,
              hasOnboarded: true,
            }));
            setScreen('HUB');
          }}
        />
      )}

      {screen === 'HUB' && (
        <GameHub
          saveState={saveState}
          onSelectWorld={(id) => {
            setActiveWorldId(id);
            setScreen('WORLD_PLAY');
          }}
          onContinueAdventure={handleContinueAdventure}
          onOpenCollection={() => setScreen('COLLECTION')}
          onOpenPracticeAgain={() => setScreen('PRACTICE_AGAIN')}
          onOpenAvatarShop={() => setScreen('AVATAR_SHOP')}
          onOpenTeacher={() => setScreen('TEACHER')}
          onOpenSpeaking={(id) => {
            setSpeakingWorldId(id);
            setScreen('SPEAKING');
          }}
          onOpenSettings={() => setShowSettings(true)}
          onToggleSound={() =>
            handleUpdateSettings({
              ...saveState.settings,
              soundEnabled: !saveState.settings.soundEnabled,
            })
          }
        />
      )}

      {screen === 'WORLD_PLAY' && (
        <WorldPlayView
          worldId={activeWorldId}
          saveState={saveState}
          onWordAttempt={handleWordAttempt}
          onGrammarAttempt={handleGrammarAttempt}
          onReward={handleReward}
          onCompleteWorld={handleCompleteWorld}
          onExitToHub={() => setScreen('HUB')}
          onGoToSpeaking={(id) => {
            setSpeakingWorldId(id);
            setScreen('SPEAKING');
          }}
        />
      )}

      {screen === 'SPEAKING' && (
        <SpeakingChallenge
          worldId={speakingWorldId}
          settings={saveState.settings}
          onCompleteSpeaking={handleCompleteSpeaking}
          onBack={() => setScreen('HUB')}
        />
      )}

      {screen === 'COLLECTION' && (
        <VocabularyCollection
          saveState={saveState}
          onBack={() => setScreen('HUB')}
          onStartPracticeAgain={() => setScreen('PRACTICE_AGAIN')}
        />
      )}

      {screen === 'PRACTICE_AGAIN' && (
        <PracticeAgainMode
          saveState={saveState}
          onWordAttempt={handleWordAttempt}
          onReward={handleReward}
          onBack={() => setScreen('HUB')}
        />
      )}

      {screen === 'AVATAR_SHOP' && (
        <AvatarShop
          saveState={saveState}
          onUpdateProfile={(name, avatar) =>
            setSaveState((prev) => ({ ...prev, playerName: name || prev.playerName, avatar }))
          }
          onBuyItem={handleBuyShopItem}
          onBack={() => setScreen('HUB')}
        />
      )}

      {screen === 'TEACHER' && (
        <TeacherDashboard saveState={saveState} onBack={() => setScreen('HUB')} />
      )}

      {showSettings && (
        <SettingsModal
          settings={saveState.settings}
          onUpdate={handleUpdateSettings}
          onResetProgress={handleResetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}
    </>
  );
}
