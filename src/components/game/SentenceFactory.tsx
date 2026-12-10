import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { SentenceChallenge, SentenceTile } from '../../data/worlds';
import { GrammarRole, PlayerSettings } from '../../types/game';
import { soundFX, speakEnglish } from '../../utils/audio';

interface SentenceFactoryProps {
  challenges: SentenceChallenge[];
  settings: PlayerSettings;
  onSentenceAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onCompleteAll: (summary: { correctFirstTry: number; total: number; earnedXp: number; earnedCoins: number }) => void;
}

function shuffleTiles(tiles: SentenceTile[]): SentenceTile[] {
  const arr = [...tiles];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getTileStyle(role: GrammarRole): string {
  switch (role) {
    case 'subject':
      return 'bg-[#E6F4FD] border-[#83C9F4] text-[#174A6E]';
    case 'verb':
      return 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]';
    case 'complement':
      return 'bg-[#FFF1E6] border-[#FFB380] text-[#7A340B]';
    case 'adjective':
      return 'bg-[#F3EEFE] border-[#C7B9F5] text-[#432B7A]';
    default:
      return 'bg-white border-[#28334A]/20 text-[#28334A]';
  }
}

export const SentenceFactory: React.FC<SentenceFactoryProps> = ({
  challenges,
  settings,
  onSentenceAttempt,
  onCompleteAll,
}) => {
  const [index, setIndex] = useState(0);
  const current = challenges[index];

  const [bankTiles, setBankTiles] = useState<SentenceTile[]>(() => shuffleTiles(current.tiles));
  const [builtTiles, setBuiltTiles] = useState<SentenceTile[]>([]);
  const [draggedTile, setDraggedTile] = useState<{ tile: SentenceTile; from: 'bank' | 'built' } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'hint'; message: string } | null>(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [hadErrorOnCurrent, setHadErrorOnCurrent] = useState(false);
  const [firstTryCount, setFirstTryCount] = useState(0);

  const loadChallenge = (nextIdx: number) => {
    const nextItem = challenges[nextIdx];
    setIndex(nextIdx);
    setBankTiles(shuffleTiles(nextItem.tiles));
    setBuiltTiles([]);
    setFeedback(null);
    setSolvedCurrent(false);
    setHadErrorOnCurrent(false);
  };

  const moveTileToBuilt = (tile: SentenceTile) => {
    if (solvedCurrent) return;
    soundFX.playFlip();
    setBankTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setBuiltTiles((prev) => [...prev, tile]);
    setFeedback(null);
    if (settings.speechEnabled) {
      speakEnglish(tile.text, true, settings.speechRate);
    }
  };

  const moveTileToBank = (tile: SentenceTile) => {
    if (solvedCurrent) return;
    soundFX.playFlip();
    setBuiltTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setBankTiles((prev) => [...prev, tile]);
    setFeedback(null);
  };

  const handleDropOnBuilt = (e: React.DragEvent, targetIndex?: number) => {
    e.preventDefault();
    if (!draggedTile || solvedCurrent) return;

    if (draggedTile.from === 'bank') {
      setBankTiles((prev) => prev.filter((t) => t.id !== draggedTile.tile.id));
      setBuiltTiles((prev) => {
        const next = [...prev];
        if (typeof targetIndex === 'number') {
          next.splice(targetIndex, 0, draggedTile.tile);
        } else {
          next.push(draggedTile.tile);
        }
        return next;
      });
    } else {
      // Reorder inside built tray
      setBuiltTiles((prev) => {
        const filtered = prev.filter((t) => t.id !== draggedTile.tile.id);
        if (typeof targetIndex === 'number') {
          filtered.splice(targetIndex, 0, draggedTile.tile);
        } else {
          filtered.push(draggedTile.tile);
        }
        return filtered;
      });
    }
    setDraggedTile(null);
    soundFX.playFlip();
  };

  const handleDropOnBank = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedTile || solvedCurrent) return;
    if (draggedTile.from === 'built') {
      moveTileToBank(draggedTile.tile);
    }
    setDraggedTile(null);
  };

  const assembledText = useMemo(
    () => builtTiles.map((t) => t.text).join(' ').trim(),
    [builtTiles]
  );

  const diagnoseError = (normalized: string): string => {
    const usedDistractor = builtTiles.find((t) => t.isDistractor);
    if (usedDistractor) {
      return `Check the word "${usedDistractor.text}" — that is a distractor! Look carefully at singular/plural or verb agreement.`;
    }
    const words = normalized.split(/\s+/);
    if (
      current.keyStructureCheck.expectedStart &&
      words[0] &&
      !current.keyStructureCheck.expectedStart.includes(words[0])
    ) {
      return `Look at the beginning of your sentence ("${words[0]}"). ${current.keyStructureCheck.tip}`;
    }
    if (current.keyStructureCheck.mustContain) {
      const missing = current.keyStructureCheck.mustContain.find((part) => !normalized.includes(part));
      if (missing) {
        return `Your sentence is missing "${missing}". ${current.keyStructureCheck.tip}`;
      }
    }
    return `Almost there! Check word order (Subject + Verb + Complement). ${current.keyStructureCheck.tip}`;
  };

  const handleCheckSentence = () => {
    if (builtTiles.length === 0 || solvedCurrent) return;
    const normalized = assembledText.toLowerCase().replace(/[.!?]+$/, '').trim();
    const isCorrect = current.acceptedSentences.includes(normalized);

    if (isCorrect) {
      soundFX.playMatch(2);
      setSolvedCurrent(true);
      onSentenceAttempt(current.grammarCategory, true);
      if (!hadErrorOnCurrent) {
        setFirstTryCount((c) => c + 1);
      }
      const displaySentence = `${assembledText}.`;
      setFeedback({
        type: 'success',
        message: `Excellent! "${displaySentence}"`,
      });
      if (settings.speechEnabled) {
        speakEnglish(displaySentence, true, settings.speechRate);
      }
    } else {
      soundFX.playMismatch();
      setHadErrorOnCurrent(true);
      onSentenceAttempt(current.grammarCategory, false);
      setFeedback({
        type: 'error',
        message: diagnoseError(normalized),
      });
    }
  };

  const handleNext = () => {
    if (index + 1 < challenges.length) {
      loadChallenge(index + 1);
    } else {
      soundFX.playVictory();
      onCompleteAll({
        correctFirstTry: firstTryCount,
        total: challenges.length,
        earnedXp: challenges.length * 18 + firstTryCount * 6,
        earnedCoins: challenges.length * 6 + firstTryCount * 3,
      });
    }
  };

  const handleClear = () => {
    if (solvedCurrent) return;
    setBankTiles(shuffleTiles(current.tiles));
    setBuiltTiles([]);
    setFeedback(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Modern Studio Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-[#28334A]/15 mb-5 bg-[#FFF5EE]">
        <img
          src="/src/assets/images/sentence_studio_banner_1796871054051.jpg"
          alt="Sentence Factory creative study loft"
          referrerPolicy="no-referrer"
          className="w-full h-36 sm:h-44 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28334A]/85 via-[#28334A]/30 to-transparent flex flex-col justify-end p-4 sm:p-5 text-white">
          <p className="text-xs font-semibold text-[#FFE18A]">{current.tierLabel}</p>
          <h2 className="text-xl sm:text-2xl font-bold">
            Sentence Factory · {index + 1} / {challenges.length}
          </h2>
        </div>
      </div>

      {/* Role Legend Header */}
      <div className="flex flex-wrap items-center justify-end gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium bg-white px-3.5 py-2 rounded-xl border border-[#28334A]/10">
          <span className="inline-flex items-center gap-1.5 text-[#174A6E]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#83C9F4]" /> Subject
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#14533C]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#6FD4AC]" /> Verb
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#7A340B]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#FFB380]" /> Complement
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#432B7A]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#C7B9F5]" /> Adjective
          </span>
        </div>
      </div>

      {/* Mission Card */}
      <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5 sm:p-6 shadow-sm mb-5">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold text-[#28334A]/60 mb-1">Goal</p>
            <p className="text-lg sm:text-xl font-bold text-[#28334A]">{current.promptHint}</p>
            {settings.showSpanishHints && (
              <p className="text-sm text-[#28334A]/65 mt-1">Meaning: {current.spanishMeaning}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setFeedback({ type: 'hint', message: current.keyStructureCheck.tip });
              soundFX.playHint();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFE18A] hover:bg-[#FAD66B] text-[#28334A] text-sm font-semibold cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            Grammar Tip
          </button>
        </div>

        {/* Sentence Drop Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDropOnBuilt(e)}
          aria-label="Sentence construction area"
          className={`min-h-[96px] rounded-2xl border-2 border-dashed p-4 flex flex-wrap items-center gap-2.5 transition-colors ${
            solvedCurrent
              ? 'bg-[#E9F9F2] border-[#6FD4AC]'
              : 'bg-[#FFF9F0] border-[#28334A]/20'
          }`}
        >
          {builtTiles.length === 0 ? (
            <p className="text-sm text-[#28334A]/50 mx-auto">
              Drag words here or click/tap them below in the right order
            </p>
          ) : (
            builtTiles.map((tile, idx) => (
              <button
                key={tile.id}
                type="button"
                draggable={!solvedCurrent}
                onDragStart={() => setDraggedTile({ tile, from: 'built' })}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.stopPropagation();
                  handleDropOnBuilt(e, idx);
                }}
                onClick={() => moveTileToBank(tile)}
                disabled={solvedCurrent}
                className={`px-4 py-2.5 rounded-xl border-2 font-semibold text-base shadow-xs transition-transform active:scale-95 cursor-pointer ${getTileStyle(
                  tile.role
                )}`}
              >
                {tile.text}
              </button>
            ))
          )}
        </div>

        {/* Word Bank */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropOnBank}
          className="mt-5 pt-5 border-t border-[#28334A]/10"
        >
          <p className="text-xs font-semibold text-[#28334A]/60 mb-3">
            Available Word Tiles (click or drag to build):
          </p>
          <div className="flex flex-wrap gap-2.5 min-h-[52px]">
            {bankTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                draggable={!solvedCurrent}
                onDragStart={() => setDraggedTile({ tile, from: 'bank' })}
                onClick={() => moveTileToBuilt(tile)}
                disabled={solvedCurrent}
                className={`px-4 py-2.5 rounded-xl border-2 font-semibold text-base shadow-xs hover:-translate-y-0.5 transition-transform cursor-pointer ${getTileStyle(
                  tile.role
                )}`}
              >
                {tile.text}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mt-5 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 ${
              feedback.type === 'success'
                ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]'
                : feedback.type === 'hint'
                ? 'bg-[#FFF9E6] border-[#FFE18A] text-[#5C4308]'
                : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
            }`}
          >
            <span className="flex items-center gap-2">
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 shrink-0" />
              ) : (
                <Sparkles className="w-5 h-5 shrink-0" />
              )}
              {feedback.message}
            </span>
            {feedback.type === 'success' && (
              <button
                type="button"
                onClick={() => speakEnglish(assembledText, true, settings.speechRate)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white text-xs font-semibold cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
            )}
          </div>
        )}

        {/* Action Row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleClear}
            disabled={solvedCurrent || builtTiles.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#28334A]/15 text-[#28334A] text-sm font-semibold hover:bg-[#FFF9F0] disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Tiles
          </button>

          {!solvedCurrent ? (
            <button
              type="button"
              onClick={handleCheckSentence}
              disabled={builtTiles.length === 0}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#28334A] hover:bg-[#1E2738] text-white text-sm font-semibold shadow-sm disabled:opacity-40 cursor-pointer"
            >
              Check Sentence
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              {index + 1 < challenges.length ? 'Next Sentence' : 'Finish Factory'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
