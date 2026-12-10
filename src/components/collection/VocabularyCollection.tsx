import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, RefreshCw, Search, Volume2 } from 'lucide-react';
import { VOCABULARY } from '../../data/curriculum';
import { WORLDS } from '../../data/worlds';
import { GameSaveState, MasteryStatus } from '../../types/game';
import { speakEnglish } from '../../utils/audio';
import { VocabIllustration } from '../art/VocabIllustration';

interface VocabularyCollectionProps {
  saveState: GameSaveState;
  onBack: () => void;
  onStartPracticeAgain: () => void;
}

const STATUS_LABELS: Record<MasteryStatus, { label: string; color: string }> = {
  new: { label: 'New', color: 'text-[#28334A]/65' },
  learning: { label: 'Learning', color: 'text-[#174A6E]' },
  needs_practice: { label: 'Needs Practice', color: 'text-[#9A3412]' },
  mastered: { label: 'Mastered', color: 'text-[#0F766E]' },
};

export const VocabularyCollection: React.FC<VocabularyCollectionProps> = ({
  saveState,
  onBack,
  onStartPracticeAgain,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | MasteryStatus>('all');
  const [worldFilter, setWorldFilter] = useState<number>(0);
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const res = { all: VOCABULARY.length, new: 0, learning: 0, needs_practice: 0, mastered: 0 };
    VOCABULARY.forEach((v) => {
      const st = saveState.wordProgress[v.id]?.status || 'new';
      res[st] += 1;
    });
    return res;
  }, [saveState.wordProgress]);

  const filtered = useMemo(() => {
    return VOCABULARY.filter((item) => {
      const st = saveState.wordProgress[item.id]?.status || 'new';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (worldFilter !== 0 && item.worldId !== worldFilter) return false;
      if (
        query.trim() &&
        !item.word.toLowerCase().includes(query.toLowerCase()) &&
        !item.spanish.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [saveState.wordProgress, statusFilter, worldFilter, query]);

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white text-sm font-semibold text-[#28334A] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              World Map
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#28334A]">
                Vocabulary Collection
              </h1>
              <p className="text-xs sm:text-sm text-[#28334A]/65">
                {counts.mastered} mastered · {counts.learning} learning · {counts.needs_practice} needs practice
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartPracticeAgain}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#28334A] hover:bg-[#1E2738] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            Practice Difficult Words
          </button>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4 mb-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FFF9F0] p-1 rounded-xl border border-[#28334A]/10">
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'mastered', label: `Mastered (${counts.mastered})` },
                { id: 'learning', label: `Learning (${counts.learning})` },
                { id: 'needs_practice', label: `Needs Practice (${counts.needs_practice})` },
                { id: 'new', label: `New (${counts.new})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === tab.id
                    ? 'bg-[#28334A] text-white'
                    : 'text-[#28334A]/70 hover:text-[#28334A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={worldFilter}
              onChange={(e) => setWorldFilter(Number(e.target.value))}
              aria-label="Filter by world"
              className="px-3 py-2 rounded-xl border border-[#28334A]/15 bg-[#FFF9F0] text-xs font-semibold text-[#28334A]"
            >
              <option value={0}>All Worlds</option>
              {WORLDS.slice(0, 5).map((w) => (
                <option key={w.id} value={w.id}>
                  World {w.id}: {w.name}
                </option>
              ))}
            </select>

            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#28334A]/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search English or Spanish..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#28334A]/15 bg-[#FFF9F0] text-sm text-[#28334A] focus:outline-2 focus:outline-[#83C9F4]"
              />
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#28334A]/10 p-10 text-center">
            <BookOpen className="w-10 h-10 text-[#28334A]/35 mx-auto mb-3" />
            <p className="font-display font-bold text-lg text-[#28334A]">No words match this filter yet</p>
            <p className="text-sm text-[#28334A]/65 mt-1">
              Play memory rounds in English World to unlock and master more vocabulary.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const wp = saveState.wordProgress[item.id];
              const status: MasteryStatus = wp?.status || 'new';
              const statusMeta = STATUS_LABELS[status];
              const accuracy =
                wp && wp.attempts > 0 ? Math.round((wp.correctCount / wp.attempts) * 100) : 0;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#28334A]/12 p-4 flex flex-col justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10 shrink-0">
                      <VocabIllustration iconKey={item.iconKey} size={60} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-lg text-[#28334A] truncate">
                          {item.word}
                        </h3>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.word, true, saveState.settings.speechRate)}
                          aria-label={`Pronounce ${item.word}`}
                          className="p-1.5 rounded-lg bg-[#EEF7FE] hover:bg-[#D9EEFC] text-[#174A6E] cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      {saveState.settings.showSpanishHints && (
                        <p className="text-xs font-medium text-[#28334A]/65">{item.spanish}</p>
                      )}

                      <p className="text-[11px] font-semibold mt-1 text-[#28334A]/55">
                        {item.category} · <span className={statusMeta.color}>{statusMeta.label}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#28334A]/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.exampleSentence, true, saveState.settings.speechRate)}
                      className="text-left text-xs font-medium text-[#28334A]/80 hover:text-[#28334A] cursor-pointer line-clamp-2"
                      title="Click to hear example sentence"
                    >
                      “{item.exampleSentence}”
                    </button>
                    {wp && wp.attempts > 0 && (
                      <span className="font-mono-num text-xs font-bold text-[#28334A]/60 shrink-0">
                        {accuracy}%
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
