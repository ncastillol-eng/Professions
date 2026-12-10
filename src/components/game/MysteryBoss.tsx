import React, { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Printer, Search, Sparkles, Volume2 } from 'lucide-react';
import { WORLD8_CLUE_STEPS, WORLD8_SUSPECTS } from '../../data/worlds';
import { GameSaveState } from '../../types/game';
import { soundFX, speakEnglish } from '../../utils/audio';
import { CharacterAvatar } from '../art/CharacterAvatar';

interface MysteryBossProps {
  saveState: GameSaveState;
  onAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onSolveMystery: (earnedXp: number, earnedCoins: number) => void;
  onFinishToSpeaking: () => void;
}

const FINAL_SENTENCE_POOL = [
  'Her name is Emma.',
  'She is a nurse.',
  'She works at a hospital.',
  'She has long brown hair.',
  'She lives with her sister.',
  'There is a sofa in her living room.',
];

export const MysteryBoss: React.FC<MysteryBossProps> = ({
  saveState,
  onAttempt,
  onSolveMystery,
  onFinishToSpeaking,
}) => {
  const [phase, setPhase] = useState<'clues' | 'suspect' | 'production' | 'celebration'>('clues');
  const [clueIdx, setClueIdx] = useState(0);
  const [clueFeedback, setClueFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [collectedClues, setCollectedClues] = useState<string[]>([]);
  const [suspectFeedback, setSuspectFeedback] = useState<string | null>(null);
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);

  // Phase 3: Assemble the final report in logical order (or verify key sentences)
  const [selectedReportLines, setSelectedReportLines] = useState<string[]>([]);
  const [shuffledLines] = useState<string[]>(() =>
    [...FINAL_SENTENCE_POOL].sort(() => Math.random() - 0.5)
  );
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const currentClue = WORLD8_CLUE_STEPS[clueIdx];

  const handleClueOption = (opt: (typeof currentClue.options)[number]) => {
    if (clueFeedback?.ok) return;
    onAttempt('Mystery Detective Reading', opt.isCorrect);
    if (opt.isCorrect) {
      soundFX.playMatch(2);
      setClueFeedback({ ok: true, text: opt.feedback });
      if (!collectedClues.includes(currentClue.unlockedClueLine)) {
        setCollectedClues((prev) => [...prev, currentClue.unlockedClueLine]);
      }
      if (saveState.settings.speechEnabled) {
        speakEnglish(currentClue.unlockedClueLine, true, saveState.settings.speechRate);
      }
    } else {
      soundFX.playMismatch();
      setClueFeedback({ ok: false, text: opt.feedback });
    }
  };

  const handleNextClue = () => {
    if (clueIdx + 1 < WORLD8_CLUE_STEPS.length) {
      setClueIdx(clueIdx + 1);
      setClueFeedback(null);
    } else {
      setPhase('suspect');
    }
  };

  const handleSelectSuspect = (sus: (typeof WORLD8_SUSPECTS)[number]) => {
    setSelectedSuspectId(sus.id);
    onAttempt('Character Identification', sus.isTarget);
    if (sus.isTarget) {
      soundFX.playMatch(3);
      setSuspectFeedback('Case match! Emma is the missing nurse who works at the hospital!');
      if (saveState.settings.speechEnabled) {
        speakEnglish('Her name is Emma. She is a nurse.', true, saveState.settings.speechRate);
      }
    } else {
      soundFX.playMismatch();
      setSuspectFeedback(`Look at your Clue Notebook — ${sus.name} does not match every clue!`);
    }
  };

  const toggleReportLine = (line: string) => {
    soundFX.playFlip();
    setReportFeedback(null);
    if (selectedReportLines.includes(line)) {
      setSelectedReportLines((prev) => prev.filter((l) => l !== line));
    } else {
      setSelectedReportLines((prev) => [...prev, line]);
      if (saveState.settings.speechEnabled) {
        speakEnglish(line, true, saveState.settings.speechRate);
      }
    }
  };

  const handleVerifyFinalReport = () => {
    if (selectedReportLines.length < FINAL_SENTENCE_POOL.length) {
      setReportFeedback('Select all 6 clue sentences to complete your official case report.');
      return;
    }
    const startsWithName = selectedReportLines[0] === 'Her name is Emma.';
    if (!startsWithName) {
      onAttempt('Narrative Coherence', false);
      soundFX.playMismatch();
      setReportFeedback('Start your case report by introducing who she is: "Her name is Emma."');
      return;
    }
    onAttempt('Narrative Coherence', true);
    soundFX.playVictory();
    onSolveMystery(120, 60);
    setPhase('celebration');
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Detective Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-[#28334A]/15 mb-6 bg-[#FFFBEB]">
        <img
          src="/src/assets/images/mystery_scene_modern_1796871054175.jpg"
          alt="Downtown mystery clue board"
          referrerPolicy="no-referrer"
          className="w-full h-48 sm:h-56 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28334A]/85 via-[#28334A]/35 to-transparent flex flex-col justify-end p-5 text-white">
          <p className="text-xs font-semibold text-[#FFE18A]">World 8 · Final Boss Quest</p>
          <h2 className="text-2xl sm:text-3xl font-bold">The Missing Person Mystery</h2>
        </div>
      </div>

      {/* Collected Clues Strip */}
      {collectedClues.length > 0 && phase !== 'celebration' && (
        <div className="mb-5 bg-white rounded-2xl border border-[#28334A]/12 p-4">
          <p className="text-xs font-bold text-[#28334A]/65 mb-2 flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5" /> Clue Notebook ({collectedClues.length}/5)
          </p>
          <div className="flex flex-wrap gap-2">
            {collectedClues.map((c) => (
              <span key={c} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#F5CD5D] text-[#28334A]">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Phase 1: 5 Clue Investigations */}
      {phase === 'clues' && (
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#854D0E]">{currentClue.title}</span>
            <span className="font-mono-num text-xs text-[#28334A]/60">Mission {clueIdx + 1} / 7</span>
          </div>

          <p className="text-base sm:text-lg font-medium text-[#28334A] bg-[#FFF9F0] p-4 rounded-xl border border-[#28334A]/10 mb-4">
            {currentClue.clueText}
          </p>

          <h3 className="text-xl font-bold text-[#28334A] mb-4">{currentClue.question}</h3>

          <div className="space-y-2.5">
            {currentClue.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleClueOption(opt)}
                disabled={!!clueFeedback?.ok}
                className="w-full text-left px-4 py-3.5 rounded-xl border-2 border-[#28334A]/12 hover:border-[#F5CD5D] hover:bg-[#FFFBEB] font-semibold text-[#28334A] transition-colors cursor-pointer"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {clueFeedback && (
            <div
              className={`mt-5 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 ${
                clueFeedback.ok ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]' : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
              }`}
            >
              <span>{clueFeedback.text}</span>
              {clueFeedback.ok && (
                <button
                  type="button"
                  onClick={handleNextClue}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#28334A] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  {clueIdx + 1 < WORLD8_CLUE_STEPS.length ? 'Next Clue' : 'Open Suspect Lineup'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Phase 2: Mission 6 — Choose the right person among suspects */}
      {phase === 'suspect' && (
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
          <p className="text-xs font-bold text-[#854D0E] mb-1">Mission 6 / 7 · Identify the Citizen</p>
          <h3 className="text-2xl font-bold text-[#28334A] mb-4">
            Who is the missing person from your Clue Notebook?
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORLD8_SUSPECTS.map((sus) => {
              const chosen = selectedSuspectId === sus.id;
              return (
                <button
                  key={sus.id}
                  type="button"
                  onClick={() => handleSelectSuspect(sus)}
                  className={`p-4 rounded-2xl border-2 text-center flex flex-col items-center gap-3 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    chosen && sus.isTarget
                      ? 'bg-[#E9F9F2] border-[#6FD4AC]'
                      : chosen && !sus.isTarget
                      ? 'bg-[#FFF1F2] border-[#FDA4AF]'
                      : 'bg-[#FFF9F0] border-[#28334A]/12 hover:border-[#F5CD5D]'
                  }`}
                >
                  <CharacterAvatar
                    size={96}
                    config={{
                      hairStyle: sus.hairStyle,
                      hairColor: sus.hairColor,
                      skinTone: sus.skinTone,
                      glassesId: sus.glasses ? 'round' : 'none',
                      beard: sus.beard,
                      outfitColor: sus.outfitColor,
                    }}
                  />
                  <div>
                    <p className="font-display font-bold text-lg text-[#28334A]">{sus.name}</p>
                    <p className="text-xs font-semibold text-[#28334A]/65 mb-1">{sus.job}</p>
                    <p className="text-xs text-[#28334A]/75 leading-relaxed">{sus.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {suspectFeedback && (
            <div
              className={`mt-5 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 ${
                selectedSuspectId === 'sus_emma'
                  ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]'
                  : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
              }`}
            >
              <span>{suspectFeedback}</span>
              {selectedSuspectId === 'sus_emma' && (
                <button
                  type="button"
                  onClick={() => setPhase('production')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#28334A] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  Write Final Report
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Phase 3: Mission 7 — Build full narrative paragraph */}
      {phase === 'production' && (
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
          <p className="text-xs font-bold text-[#854D0E] mb-1">Mission 7 / 7 · Final Case Production</p>
          <h3 className="text-2xl font-bold text-[#28334A] mb-2">
            Assemble Emma’s Complete Story
          </h3>
          <p className="text-sm text-[#28334A]/70 mb-4">
            Click the sentences in order, starting with her name, to publish the full English report.
          </p>

          {/* Story output box */}
          <div className="min-h-[100px] p-4 rounded-2xl bg-[#FFF9F0] border-2 border-dashed border-[#F5CD5D] mb-5 flex flex-wrap gap-2 items-center">
            {selectedReportLines.length === 0 ? (
              <span className="text-sm text-[#28334A]/50">Your case story will appear here...</span>
            ) : (
              selectedReportLines.map((line) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => toggleReportLine(line)}
                  className="px-3.5 py-2 rounded-xl bg-[#E9F9F2] border border-[#6FD4AC] text-sm font-semibold text-[#14533C] cursor-pointer"
                >
                  {line}
                </button>
              ))
            )}
          </div>

          {/* Available sentence cards */}
          <div className="flex flex-wrap gap-2.5 mb-5">
            {shuffledLines
              .filter((l) => !selectedReportLines.includes(l))
              .map((line) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => toggleReportLine(line)}
                  className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#28334A]/15 hover:border-[#28334A]/40 text-sm font-semibold text-[#28334A] cursor-pointer"
                >
                  {line}
                </button>
              ))}
          </div>

          {reportFeedback && (
            <p className="mb-4 text-sm font-semibold text-[#881337] bg-[#FFF1F2] border border-[#FDA4AF] px-4 py-2.5 rounded-xl">
              {reportFeedback}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                speakEnglish(
                  selectedReportLines.join(' ') || FINAL_SENTENCE_POOL.join(' '),
                  true,
                  saveState.settings.speechRate
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#28334A]/15 text-sm font-semibold text-[#28334A] cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Listen to Story
            </button>

            <button
              type="button"
              onClick={handleVerifyFinalReport}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Solve Mystery & Unlock Certificate
            </button>
          </div>
        </div>
      )}

      {/* Phase 4: Victory Celebration & Printable Digital Certificate */}
      {phase === 'celebration' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border-4 border-[#FFE18A] p-8 sm:p-10 shadow-md text-center">
            <img
              src="/src/assets/images/certificate_crest_modern_1796871052036.jpg"
              alt="English World Champion Crest"
              referrerPolicy="no-referrer"
              className="w-28 h-28 mx-auto rounded-2xl object-cover border border-[#28334A]/10 mb-4"
            />
            <p className="text-xs font-bold tracking-wider uppercase text-[#854D0E]">
              English Learning Lab · Official Certificate of Mastery
            </p>
            <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-[#28334A] mt-2">
              {saveState.playerName}
            </h3>
            <p className="text-base text-[#28334A]/75 max-w-xl mx-auto mt-3">
              Has completed all 8 worlds of <strong>Memory Quest — Unlock Your English</strong>, mastering Pre-A1 & A1 vocabulary, everyday grammar connections, and autonomous English sentence building.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mt-6 text-left">
              <div className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10">
                <p className="text-xs text-[#28334A]/60">Level Reached</p>
                <p className="font-mono-num text-lg font-bold text-[#28334A]">Lv. {saveState.level}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10">
                <p className="text-xs text-[#28334A]/60">Total XP</p>
                <p className="font-mono-num text-lg font-bold text-[#28334A]">{saveState.xp}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10">
                <p className="text-xs text-[#28334A]/60">Sentences Built</p>
                <p className="font-mono-num text-lg font-bold text-[#28334A]">{saveState.analytics.sentencesBuilt}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10">
                <p className="text-xs text-[#28334A]/60">Badge Earned</p>
                <p className="text-sm font-bold text-[#0F766E] flex items-center gap-1">
                  <Award className="w-4 h-4" /> Champion
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#28334A]/20 text-[#28334A] text-sm font-semibold hover:bg-[#FFF9F0] cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Certificate
              </button>
              <button
                type="button"
                onClick={onFinishToSpeaking}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#28334A] text-white text-sm font-semibold cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Final Speaking Challenge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
