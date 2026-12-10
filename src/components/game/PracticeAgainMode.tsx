import React, { useMemo, useState } from 'react';
import { ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';
import { VOCABULARY } from '../../data/curriculum';
import { GameSaveState } from '../../types/game';
import { MemoryRound } from './MemoryRound';

interface PracticeAgainModeProps {
  saveState: GameSaveState;
  onWordAttempt: (wordId: string, isCorrect: boolean, isRecognition?: boolean) => void;
  onReward: (xp: number, coins: number) => void;
  onBack: () => void;
}

export const PracticeAgainMode: React.FC<PracticeAgainModeProps> = ({
  saveState,
  onWordAttempt,
  onReward,
  onBack,
}) => {
  const [sessionDone, setSessionDone] = useState(false);
  const [lastEarned, setLastEarned] = useState<{ xp: number; coins: number; accuracy: number } | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const reviewItems = useMemo(() => {
    // Prioritize words with errors or needs_practice status, then learning, then fallback starter words
    const ranked = [...VOCABULARY].sort((a, b) => {
      const pa = saveState.wordProgress[a.id];
      const pb = saveState.wordProgress[b.id];
      const scoreA =
        (pa?.status === 'needs_practice' ? 100 : 0) + (pa?.errorCount || 0) * 10 - (pa?.correctCount || 0);
      const scoreB =
        (pb?.status === 'needs_practice' ? 100 : 0) + (pb?.errorCount || 0) * 10 - (pb?.correctCount || 0);
      return scoreB - scoreA;
    });
    return ranked.slice(0, 6);
  }, [saveState.wordProgress, sessionKey]);

  const needsPracticeCount = VOCABULARY.filter(
    (v) => saveState.wordProgress[v.id]?.status === 'needs_practice' || (saveState.wordProgress[v.id]?.errorCount || 0) > 0
  ).length;

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white text-sm font-semibold text-[#28334A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            World Map
          </button>

          <p className="text-xs font-semibold text-[#28334A]/65">
            {needsPracticeCount > 0
              ? `Targeted Review · ${needsPracticeCount} words flagged from your mistakes`
              : 'Smart Warm-Up · Refreshing core vocabulary'}
          </p>
        </div>

        {sessionDone && lastEarned ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border-2 border-[#A8E6CF] p-8 text-center shadow-sm mt-8">
            <Sparkles className="w-10 h-10 text-[#0F766E] mx-auto mb-3" />
            <h2 className="text-2xl font-display font-extrabold text-[#28334A]">
              Review Session Complete!
            </h2>
            <p className="text-sm text-[#28334A]/70 mt-2">
              Accuracy: <span className="font-mono-num font-bold">{lastEarned.accuracy}%</span> · Earned{' '}
              <span className="font-mono-num font-bold">+{lastEarned.xp} XP</span> and{' '}
              <span className="font-mono-num font-bold">+{lastEarned.coins} Coins</span>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSessionDone(false);
                  setSessionKey((k) => k + 1);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#28334A] text-white text-sm font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Practice 6 More Words
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-5 py-2.5 rounded-xl border border-[#28334A]/20 bg-white text-sm font-semibold text-[#28334A] cursor-pointer"
              >
                Return to Map
              </button>
            </div>
          </div>
        ) : (
          <MemoryRound
            key={sessionKey}
            worldId={1}
            roundTitle="Practice Again · Personalized Review"
            roundSubtitle="Adaptive practice focused on your most challenging words"
            mode="image_word"
            items={reviewItems}
            settings={saveState.settings}
            onWordAttempt={onWordAttempt}
            onRoundComplete={(stats) => {
              onReward(stats.earnedXp, stats.earnedCoins);
              setLastEarned({ xp: stats.earnedXp, coins: stats.earnedCoins, accuracy: stats.accuracy });
              setSessionDone(true);
            }}
          />
        )}
      </div>
    </div>
  );
};
