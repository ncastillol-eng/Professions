import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Mic, Sparkles, Star } from 'lucide-react';
import { BADGES, getWordsByWorld } from '../../data/curriculum';
import {
  WORLDS,
  WORLD1_SENTENCES,
  WORLD2_ALBUM_TASKS,
  WORLD6_CONNECTIONS,
  WORLD7_SENTENCES,
} from '../../data/worlds';
import { GameSaveState, WorldId } from '../../types/game';
import { CustomConnectionItem, MemoryRound } from './MemoryRound';
import { MysteryBoss } from './MysteryBoss';
import { SentenceFactory } from './SentenceFactory';
import {
  CharacterCreatorMission,
  CityGuideMission,
  FillSentenceMission,
  HomeDecoratorMission,
} from './WorldMiniMissions';

interface WorldPlayViewProps {
  worldId: WorldId;
  saveState: GameSaveState;
  onWordAttempt: (wordId: string, isCorrect: boolean, isRecognition?: boolean) => void;
  onGrammarAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onReward: (xp: number, coins: number) => void;
  onCompleteWorld: (worldId: WorldId, stars: number, accuracy: number) => void;
  onExitToHub: () => void;
  onGoToSpeaking: (worldId: WorldId) => void;
}

export const WorldPlayView: React.FC<WorldPlayViewProps> = ({
  worldId,
  saveState,
  onWordAttempt,
  onGrammarAttempt,
  onReward,
  onCompleteWorld,
  onExitToHub,
  onGoToSpeaking,
}) => {
  const world = WORLDS.find((w) => w.id === worldId)!;
  const words = useMemo(() => getWordsByWorld(worldId), [worldId]);

  const [step, setStep] = useState(0);
  const [roundAccuracies, setRoundAccuracies] = useState<number[]>([]);
  const [worldFinished, setWorldFinished] = useState(false);

  const totalSteps =
    worldId === 1
      ? 5 // Round A, B, C, D + Mini Mission
      : worldId >= 2 && worldId <= 5
      ? 3 // Round A, B + Mini Mission
      : worldId === 6
      ? 2 // Scaffolded + Faded Connection rounds
      : 1; // World 7 Sentence Factory / World 8 Mystery Boss

  const handleRoundFinish = (stats: {
    accuracy: number;
    earnedXp: number;
    earnedCoins: number;
  }) => {
    onReward(stats.earnedXp, stats.earnedCoins);
    const nextAccuracies = [...roundAccuracies, stats.accuracy];
    setRoundAccuracies(nextAccuracies);

    if (step + 1 < totalSteps) {
      setStep(step + 1);
    } else {
      finishWorld(nextAccuracies);
    }
  };

  const finishWorld = (accuracies: number[]) => {
    const avgAcc =
      accuracies.length > 0
        ? Math.round(accuracies.reduce((a, b) => a + b, 0) / accuracies.length)
        : 90;
    const stars = avgAcc >= 85 ? 3 : avgAcc >= 65 ? 2 : 1;
    onCompleteWorld(worldId, stars, avgAcc);
    setWorldFinished(true);
  };

  const earnedBadge = BADGES.find((b) => b.worldId === worldId);

  // World 6 connections formatted for MemoryRound
  const world6Part1: CustomConnectionItem[] = WORLD6_CONNECTIONS.slice(0, 4).map((c) => ({
    id: c.id,
    leftText: c.subject,
    rightText: `${c.verb} ${c.complement}`,
    fullSentence: c.fullSentence,
    leftRole: 'subject',
    rightRole: 'verb',
  }));
  const world6Part2: CustomConnectionItem[] = WORLD6_CONNECTIONS.slice(4, 8).map((c) => ({
    id: c.id,
    leftText: c.subject,
    rightText: `${c.verb} ${c.complement}`,
    fullSentence: c.fullSentence,
    leftRole: 'subject',
    rightRole: 'verb',
  }));

  const avgSoFar =
    roundAccuracies.length > 0
      ? roundAccuracies.reduce((a, b) => a + b, 0) / roundAccuracies.length
      : 0;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: world.softHex }}>
      {/* Clean Perimeter Game HUD */}
      <header className="px-4 sm:px-8 py-3.5 bg-white/90 border-b border-[#28334A]/10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExitToHub}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white hover:bg-[#FFF9F0] text-sm font-semibold text-[#28334A] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          World Map
        </button>

        <div className="text-center min-w-0">
          <p className="text-[11px] font-bold text-[#28334A]/60 truncate">
            World {world.id} · {world.cognitiveLevel}
          </p>
          <h1 className="text-base sm:text-lg font-display font-bold text-[#28334A] truncate">
            {world.name}
          </h1>
        </div>

        {/* Step Progress Dots */}
        <div className="flex items-center gap-1.5 shrink-0" aria-label={`Stage ${step + 1} of ${totalSteps}`}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full transition-all ${
                i < step || worldFinished
                  ? 'w-5 bg-[#0F766E]'
                  : i === step
                  ? 'w-6 bg-[#28334A]'
                  : 'w-2.5 bg-[#28334A]/20'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Main Playfield */}
      <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8">
        {worldFinished ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border-2 border-[#6FD4AC] p-7 sm:p-9 text-center shadow-sm mt-6">
            <div className="w-16 h-16 rounded-2xl bg-[#FFE18A] border border-[#28334A]/15 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-[#28334A]" />
            </div>
            <p className="text-xs font-bold text-[#0F766E] uppercase tracking-wide">
              World {world.id} Complete
            </p>
            <h2 className="text-3xl font-display font-extrabold text-[#28334A] mt-1">
              {world.name} Restored!
            </h2>
            <p className="text-sm text-[#28334A]/70 mt-2">{world.description}</p>

            {/* Stars Earned */}
            <div className="flex items-center justify-center gap-2 my-5">
              {[1, 2, 3].map((s) => {
                const earned = (saveState.worlds[worldId]?.stars || 3) >= s;
                return (
                  <Star
                    key={s}
                    className={`w-9 h-9 ${
                      earned ? 'text-[#F59E0B] fill-[#FFE18A]' : 'text-[#28334A]/20'
                    }`}
                  />
                );
              })}
            </div>

            {earnedBadge && (
              <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 flex items-center gap-3 text-left mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-[#28334A]/15"
                  style={{ backgroundColor: earnedBadge.color }}
                >
                  <Award className="w-6 h-6 text-[#28334A]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#28334A]/60">Badge Unlocked</p>
                  <p className="font-display font-bold text-[#28334A]">{earnedBadge.title}</p>
                  <p className="text-xs text-[#28334A]/70">{earnedBadge.description}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onGoToSpeaking(worldId)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#28334A] hover:bg-[#1E2738] text-white text-sm font-semibold cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                Try Speaking Challenge
              </button>
              <button
                type="button"
                onClick={onExitToHub}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#28334A]/20 bg-white hover:bg-[#FFF9F0] text-[#28334A] text-sm font-semibold cursor-pointer"
              >
                Continue to World Map
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* WORLD 1: Career City */}
            {worldId === 1 && step === 0 && (
              <MemoryRound
                worldId={1}
                roundTitle="Round A · Meet the Workers"
                roundSubtitle="4 Pairs · Match each picture with its English job"
                mode="image_word"
                items={words.slice(0, 4)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 1 && step === 1 && (
              <MemoryRound
                worldId={1}
                roundTitle="Round B · Growing City"
                roundSubtitle="6 Pairs · More jobs in Career City"
                mode="image_word"
                items={words.slice(4, 10)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 1 && step === 2 && (
              <MemoryRound
                worldId={1}
                roundTitle="Round C · Tools of the Trade"
                roundSubtitle="8 Pairs · Match each profession with its work tool"
                mode="word_tool"
                items={words.slice(0, 8)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 1 && step === 3 && (
              <MemoryRound
                worldId={1}
                roundTitle="Round D · Who Does What?"
                roundSubtitle="6 Pairs · Match each profession with what they do"
                mode="word_activity"
                items={[words[0], words[2], words[5], words[3], words[7], words[11]]}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 1 && step === 4 && (
              <FillSentenceMission
                title="Career City Mini-Mission"
                subtitle="Complete the English sentences"
                items={WORLD1_SENTENCES}
                settings={saveState.settings}
                onAttempt={onGrammarAttempt}
                onComplete={(xp, coins) => {
                  onReward(xp, coins);
                  finishWorld([...roundAccuracies, 95]);
                }}
              />
            )}

            {/* WORLD 2: Family House */}
            {worldId === 2 && step === 0 && (
              <MemoryRound
                worldId={2}
                roundTitle="Round A · Close Family"
                roundSubtitle="5 Pairs · Match each family member"
                mode="image_word"
                items={words.slice(0, 5)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 2 && step === 1 && (
              <MemoryRound
                worldId={2}
                roundTitle="Round B · Extended Family"
                roundSubtitle="5 Pairs · Grandparents, aunt, uncle, cousin & parents"
                mode="image_word"
                items={words.slice(5, 10)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 2 && step === 2 && (
              <FillSentenceMission
                title="Rebuild the Family Album"
                subtitle="Family House Mini-Mission · Pronouns & Possessives"
                items={WORLD2_ALBUM_TASKS}
                showFamilyTree
                settings={saveState.settings}
                onAttempt={onGrammarAttempt}
                onComplete={(xp, coins) => {
                  onReward(xp, coins);
                  finishWorld([...roundAccuracies, 95]);
                }}
              />
            )}

            {/* WORLD 3: Downtown Adventure */}
            {worldId === 3 && step === 0 && (
              <MemoryRound
                worldId={3}
                roundTitle="Round A · City Buildings"
                roundSubtitle="5 Pairs · Match places in the city"
                mode="image_word"
                items={words.slice(0, 5)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 3 && step === 1 && (
              <MemoryRound
                worldId={3}
                roundTitle="Round B · Places & Activities"
                roundSubtitle="5 Pairs · Match each building with who works or what you do there"
                mode="place_profession"
                items={words.slice(5, 10)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 3 && step === 2 && (
              <CityGuideMission
                settings={saveState.settings}
                onAttempt={onGrammarAttempt}
                onComplete={(xp, coins) => {
                  onReward(xp, coins);
                  finishWorld([...roundAccuracies, 95]);
                }}
              />
            )}

            {/* WORLD 4: Home Explorer */}
            {worldId === 4 && step === 0 && (
              <MemoryRound
                worldId={4}
                roundTitle="Round A · Objects Around the House"
                roundSubtitle="6 Pairs · Match household objects"
                mode="image_word"
                items={words.slice(0, 6)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 4 && step === 1 && (
              <MemoryRound
                worldId={4}
                roundTitle="Round B · Which Room?"
                roundSubtitle="6 Pairs · Match objects with their rooms & functions"
                mode="object_room"
                items={words.slice(6, 12)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 4 && step === 2 && (
              <HomeDecoratorMission
                settings={saveState.settings}
                onAttempt={onGrammarAttempt}
                onComplete={(xp, coins) => {
                  onReward(xp, coins);
                  finishWorld([...roundAccuracies, 95]);
                }}
              />
            )}

            {/* WORLD 5: Character Lab */}
            {worldId === 5 && step === 0 && (
              <MemoryRound
                worldId={5}
                roundTitle="Round A · Describing People"
                roundSubtitle="6 Pairs · Physical appearance words"
                mode="image_word"
                items={words.slice(0, 6)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 5 && step === 1 && (
              <MemoryRound
                worldId={5}
                roundTitle="Round B · is, has, or wears?"
                roundSubtitle="6 Pairs · Match traits with real English sentences"
                mode="trait_example"
                items={words.slice(6, 12)}
                settings={saveState.settings}
                onWordAttempt={onWordAttempt}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 5 && step === 2 && (
              <CharacterCreatorMission
                settings={saveState.settings}
                onAttempt={onGrammarAttempt}
                onComplete={(xp, coins) => {
                  onReward(xp, coins);
                  finishWorld([...roundAccuracies, 95]);
                }}
              />
            )}

            {/* WORLD 6: Connection Master */}
            {worldId === 6 && step === 0 && (
              <MemoryRound
                worldId={6}
                roundTitle="Round A · Color-Coded Connections"
                roundSubtitle="Connect Subjects (Blue) with Verbs & Complements"
                mode="grammar_connect"
                connectionItems={world6Part1}
                hideGrammarColors={false}
                settings={saveState.settings}
                onWordAttempt={(id, ok) => onGrammarAttempt('Subject + Verb + Complement', ok)}
                onRoundComplete={handleRoundFinish}
              />
            )}
            {worldId === 6 && step === 1 && (
              <MemoryRound
                worldId={6}
                roundTitle="Round B · Independent Connections"
                roundSubtitle={
                  avgSoFar >= 75
                    ? 'You showed mastery — color guides are now faded!'
                    : 'Connect more everyday English sentences'
                }
                mode="grammar_connect"
                connectionItems={world6Part2}
                hideGrammarColors={avgSoFar >= 75}
                settings={saveState.settings}
                onWordAttempt={(id, ok) => onGrammarAttempt('Subject + Verb + Complement', ok)}
                onRoundComplete={handleRoundFinish}
              />
            )}

            {/* WORLD 7: Sentence Factory */}
            {worldId === 7 && (
              <SentenceFactory
                challenges={WORLD7_SENTENCES}
                settings={saveState.settings}
                onSentenceAttempt={onGrammarAttempt}
                onCompleteAll={(summary) => {
                  const acc = Math.round((summary.correctFirstTry / summary.total) * 100);
                  onReward(summary.earnedXp, summary.earnedCoins);
                  finishWorld([Math.max(70, acc)]);
                }}
              />
            )}

            {/* WORLD 8: Final Boss — The Missing Person Mystery */}
            {worldId === 8 && (
              <MysteryBoss
                saveState={saveState}
                onAttempt={onGrammarAttempt}
                onSolveMystery={(xp, coins) => {
                  onReward(xp, coins);
                  onCompleteWorld(8, 3, 100);
                }}
                onFinishToSpeaking={() => onGoToSpeaking(8)}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
};
