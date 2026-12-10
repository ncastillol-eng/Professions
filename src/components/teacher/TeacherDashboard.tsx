import React from 'react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { VOCABULARY } from '../../data/curriculum';
import { WORLDS } from '../../data/worlds';
import { GameSaveState } from '../../types/game';
import { countCompletedWorlds, exportAnalyticsCsv, formatDuration } from '../../utils/storage';

interface TeacherDashboardProps {
  saveState: GameSaveState;
  onBack: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ saveState, onBack }) => {
  const { analytics, wordProgress, worlds } = saveState;

  const worldsCompleted = countCompletedWorlds(saveState);
  const wordsPracticed = VOCABULARY.filter((v) => (wordProgress[v.id]?.attempts || 0) > 0).length;
  const wordsMastered = VOCABULARY.filter((v) => wordProgress[v.id]?.status === 'mastered').length;

  const overallAccuracy =
    analytics.totalAttempts > 0
      ? Math.round((analytics.totalCorrect / analytics.totalAttempts) * 100)
      : 0;

  const recognitionAccuracy =
    analytics.recognitionAttempts > 0
      ? Math.round((analytics.recognitionCorrect / analytics.recognitionAttempts) * 100)
      : 0;

  const productionAccuracy =
    analytics.productionAttempts > 0
      ? Math.round((analytics.productionCorrect / analytics.productionAttempts) * 100)
      : 0;

  const mostMissedWords = VOCABULARY.filter((v) => (wordProgress[v.id]?.errorCount || 0) > 0)
    .sort((a, b) => (wordProgress[b.id]?.errorCount || 0) - (wordProgress[a.id]?.errorCount || 0))
    .slice(0, 8);

  const grammarEntries = Object.entries(analytics.grammarErrors)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);

  const recommendations: string[] = [];
  if (mostMissedWords.length > 0) {
    recommendations.push(
      `Review high-error vocabulary (${mostMissedWords
        .slice(0, 3)
        .map((w) => w.word)
        .join(', ')}) using Practice Again mode with audio pronunciation.`
    );
  }
  if (grammarEntries.length > 0) {
    recommendations.push(
      `Reinforce "${grammarEntries[0][0]}" in guided speaking or Sentence Factory rounds.`
    );
  }
  if (analytics.recognitionAttempts > 0 && analytics.productionAttempts === 0) {
    recommendations.push(
      'Student has practiced vocabulary recognition; encourage advancing to World 6–7 or Speaking Challenges for autonomous production.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Great steady progress! Continue advancing through the interactive worlds and end-of-world speaking missions.'
    );
  }

  const handleDownloadCsv = () => {
    const csv = exportAnalyticsCsv(saveState);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `memory-quest-report-${saveState.playerName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white text-sm font-semibold text-[#28334A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              World Map
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#28334A]">
                Teacher Progress Report
              </h1>
              <p className="text-xs sm:text-sm text-[#28334A]/65">
                Student: {saveState.playerName} · Level {saveState.level} · Local Classroom Telemetry
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#28334A] text-white text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#28334A]/20 bg-white text-[#28334A] text-sm font-semibold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print Summary
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4">
            <p className="text-xs font-semibold text-[#28334A]/60">Worlds Completed</p>
            <p className="font-mono-num text-2xl font-bold text-[#28334A] mt-1">{worldsCompleted} / 8</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4">
            <p className="text-xs font-semibold text-[#28334A]/60">Words Practiced / Mastered</p>
            <p className="font-mono-num text-2xl font-bold text-[#0F766E] mt-1">
              {wordsPracticed} / {wordsMastered}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4">
            <p className="text-xs font-semibold text-[#28334A]/60">Overall Accuracy</p>
            <p className="font-mono-num text-2xl font-bold text-[#28334A] mt-1">
              {overallAccuracy}% <span className="text-xs font-normal text-[#28334A]/60">({analytics.totalAttempts} tries)</span>
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4">
            <p className="text-xs font-semibold text-[#28334A]/60">Sentences Built</p>
            <p className="font-mono-num text-2xl font-bold text-[#28334A] mt-1">{analytics.sentencesBuilt}</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4">
            <p className="text-xs font-semibold text-[#28334A]/60">Time Dedicated</p>
            <p className="font-mono-num text-2xl font-bold text-[#28334A] mt-1">
              {formatDuration(analytics.timeSpentSeconds)}
            </p>
          </div>
        </div>

        {/* Recognition vs Autonomous Production Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5">
            <h2 className="font-display font-bold text-lg text-[#28334A] mb-1">
              Recognition vs. Autonomous Production
            </h2>
            <p className="text-xs text-[#28334A]/65 mb-4">
              Distinguishes receptive word matching from active sentence construction
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1.5">
                  <span>Vocabulary Recognition (Memory Cards)</span>
                  <span className="font-mono-num">
                    {recognitionAccuracy}% ({analytics.recognitionCorrect}/{analytics.recognitionAttempts})
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#FFF9F0] border border-[#28334A]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#83C9F4] rounded-full"
                    style={{ width: `${recognitionAccuracy}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1.5">
                  <span>Autonomous Production (Sentences & Missions)</span>
                  <span className="font-mono-num">
                    {productionAccuracy}% ({analytics.productionCorrect}/{analytics.productionAttempts})
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#FFF9F0] border border-[#28334A]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#A8E6CF] rounded-full"
                    style={{ width: `${productionAccuracy}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5">
            <h2 className="font-display font-bold text-lg text-[#28334A] mb-3">
              Pedagogical Recommendations
            </h2>
            <ul className="space-y-2.5 text-sm text-[#28334A]/85">
              {recommendations.map((rec) => (
                <li key={rec} className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10">
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Most-Missed Words & Grammar Reinforcement */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5">
            <h2 className="font-display font-bold text-lg text-[#28334A] mb-3">
              Words With Most Errors
            </h2>
            {mostMissedWords.length === 0 ? (
              <p className="text-sm text-[#28334A]/60">No word errors recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-[#28334A]/10 text-xs text-[#28334A]/60">
                      <th className="py-2">Word</th>
                      <th className="py-2">World</th>
                      <th className="py-2 text-right">Errors</th>
                      <th className="py-2 text-right">Correct</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mostMissedWords.map((w) => {
                      const wp = wordProgress[w.id];
                      return (
                        <tr key={w.id} className="border-b border-[#28334A]/5">
                          <td className="py-2 font-semibold text-[#28334A]">{w.word}</td>
                          <td className="py-2 text-xs text-[#28334A]/65">{w.category}</td>
                          <td className="py-2 text-right font-mono-num text-[#9A3412] font-bold">
                            {wp?.errorCount || 0}
                          </td>
                          <td className="py-2 text-right font-mono-num text-[#0F766E]">
                            {wp?.correctCount || 0}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5">
            <h2 className="font-display font-bold text-lg text-[#28334A] mb-3">
              Grammar Structures Needing Reinforcement
            </h2>
            {grammarEntries.length === 0 ? (
              <p className="text-sm text-[#28334A]/60">
                No grammar structure errors recorded yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {grammarEntries.map(([structure, count]) => (
                  <li
                    key={structure}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10 text-sm"
                  >
                    <span className="font-medium text-[#28334A]">{structure}</span>
                    <span className="font-mono-num font-bold text-[#9A3412]">{count} mistakes</span>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="font-display font-bold text-sm text-[#28334A] mt-5 mb-2">
              World-by-World Status
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {WORLDS.map((w) => {
                const prog = worlds[w.id];
                return (
                  <div key={w.id} className="px-3 py-2 rounded-lg bg-[#FFF9F0] border border-[#28334A]/10 flex justify-between">
                    <span className="font-semibold truncate">{w.id}. {w.name}</span>
                    <span className="font-mono-num text-[#28334A]/70 shrink-0">
                      {prog.completed ? `${prog.bestAccuracy}%` : prog.unlocked ? 'Open' : 'Locked'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
