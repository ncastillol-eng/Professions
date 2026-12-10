import React from 'react';
import {
  Award,
  BookOpen,
  Coins,
  GraduationCap,
  Lock,
  Mic,
  Play,
  RefreshCw,
  Settings,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BADGES } from '../../data/curriculum';
import { WORLDS } from '../../data/worlds';
import { GameSaveState, WorldId } from '../../types/game';
import { calculateLevelFromXp, countCompletedWorlds } from '../../utils/storage';
import { CharacterAvatar } from '../art/CharacterAvatar';

interface GameHubProps {
  saveState: GameSaveState;
  onSelectWorld: (worldId: WorldId) => void;
  onContinueAdventure: () => void;
  onOpenCollection: () => void;
  onOpenPracticeAgain: () => void;
  onOpenAvatarShop: () => void;
  onOpenTeacher: () => void;
  onOpenSpeaking: (worldId: WorldId) => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
}

export const GameHub: React.FC<GameHubProps> = ({
  saveState,
  onSelectWorld,
  onContinueAdventure,
  onOpenCollection,
  onOpenPracticeAgain,
  onOpenAvatarShop,
  onOpenTeacher,
  onOpenSpeaking,
  onOpenSettings,
  onToggleSound,
}) => {
  const { currentXpInLevel, xpForNextLevel } = calculateLevelFromXp(saveState.xp);
  const completedWorlds = countCompletedWorlds(saveState);
  const overallPercent = Math.round((completedWorlds / 8) * 100);

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex flex-col">
      {/* Game Menu Top HUD */}
      <header className="bg-white border-b border-[#28334A]/10 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Player Identity & XP */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenAvatarShop}
              title="Customize Avatar"
              className="rounded-2xl hover:scale-105 transition-transform cursor-pointer"
            >
              <CharacterAvatar config={saveState.avatar} size={54} />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-extrabold text-lg text-[#28334A]">
                  {saveState.playerName}
                </h1>
                <span className="text-xs font-bold text-[#0F766E] font-mono-num">
                  Lv. {saveState.level}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <div className="w-32 sm:w-44 h-2.5 rounded-full bg-[#FFF9F0] border border-[#28334A]/12 overflow-hidden">
                  <div
                    className="h-full bg-[#83C9F4] rounded-full transition-all"
                    style={{ width: `${Math.round((currentXpInLevel / xpForNextLevel) * 100)}%` }}
                  />
                </div>
                <span className="font-mono-num text-[11px] font-semibold text-[#28334A]/65">
                  {saveState.xp} XP
                </span>
              </div>
            </div>
          </div>

          {/* Right HUD Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFE18A] border border-[#28334A]/15 font-mono-num text-sm font-bold text-[#28334A]">
              <Coins className="w-4 h-4" />
              {saveState.coins}
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={saveState.settings.soundEnabled ? 'Mute sound' : 'Unmute sound'}
              className="p-2.5 rounded-xl border border-[#28334A]/15 bg-white hover:bg-[#FFF9F0] text-[#28334A] cursor-pointer"
            >
              {saveState.settings.soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open sound and accessibility settings"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white hover:bg-[#FFF9F0] text-xs font-semibold text-[#28334A] cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 space-y-8">
        {/* Adventure Command Strip + Overall Progress */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#28334A]/12 p-6 shadow-sm flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-bold text-[#0F766E] mb-1">
                English World Campaign · {completedWorlds}/8 Worlds Restored
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#28334A]">
                Memory Quest — Unlock Your English
              </h2>
              <p className="text-sm text-[#28334A]/70 mt-1.5">
                Pick a world on the map below or jump straight into your next mission.
              </p>
            </div>

            {/* Overall Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#28334A]/70 mb-1.5">
                <span>Adventure Mastery Progress</span>
                <span className="font-mono-num">{overallPercent}%</span>
              </div>
              <div className="h-3.5 rounded-full bg-[#FFF9F0] border border-[#28334A]/12 overflow-hidden">
                <div
                  className="h-full bg-[#A8E6CF] rounded-full transition-all"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onContinueAdventure}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#28334A] hover:bg-[#1E2738] text-white font-display font-bold text-sm shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Continue Adventure
              </button>

              <button
                type="button"
                onClick={onOpenCollection}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#EEF7FE] hover:bg-[#DCEFFE] border border-[#83C9F4] text-[#174A6E] font-semibold text-sm cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                Vocabulary Collection
              </button>

              <button
                type="button"
                onClick={onOpenPracticeAgain}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#FFF3EC] hover:bg-[#FFE6D6] border border-[#FFD0B5] text-[#7A340B] font-semibold text-sm cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                Practice Again
              </button>
            </div>
          </div>

          {/* Right Quick Actions: Avatar Studio & Teacher Report */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <button
              type="button"
              onClick={onOpenAvatarShop}
              className="bg-white hover:bg-[#F4F1FE]/50 rounded-3xl border border-[#28334A]/12 p-5 text-left flex items-center gap-4 shadow-sm transition-colors cursor-pointer"
            >
              <CharacterAvatar config={saveState.avatar} size={68} className="shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#432B7A]">Avatar & Wardrobe</p>
                <p className="font-display font-bold text-lg text-[#28334A]">Customize Explorer</p>
                <p className="text-xs text-[#28334A]/65 mt-0.5">
                  Spend {saveState.coins} coins on glasses, hats & pets
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenTeacher}
              className="bg-white hover:bg-[#ECFBF5]/50 rounded-3xl border border-[#28334A]/12 p-5 text-left flex items-center gap-4 shadow-sm transition-colors cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#A8E6CF] border border-[#28334A]/15 flex items-center justify-center shrink-0">
                <GraduationCap className="w-8 h-8 text-[#28334A]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0F766E]">English Learning Lab</p>
                <p className="font-display font-bold text-lg text-[#28334A]">Teacher Dashboard</p>
                <p className="text-xs text-[#28334A]/65 mt-0.5">
                  Accuracy, error tracking, CSV export & print report
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Interactive World Map */}
        <section className="relative rounded-3xl overflow-hidden border-2 border-[#28334A]/15 bg-[#ECFBF5] p-5 sm:p-7 shadow-sm">
          <img
            src="/src/assets/images/world_map_modern_1796871051987.jpg"
            alt="English World modern interactive map terrain"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <p className="text-xs font-bold text-[#28334A]/70">Interactive Adventure Map</p>
                <h2 className="text-2xl font-display font-extrabold text-[#28334A]">
                  Explore All 8 Worlds of English World
                </h2>
              </div>
              <p className="text-xs font-semibold text-[#28334A]/75 bg-white/85 px-3 py-1.5 rounded-xl border border-[#28334A]/10">
                Complete each world to unlock the next destination
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WORLDS.map((world) => {
                const prog = saveState.worlds[world.id];
                const isUnlocked = prog?.unlocked;
                const isCompleted = prog?.completed;

                return (
                  <div
                    key={world.id}
                    style={{
                      backgroundColor: isUnlocked ? '#FFFFFF' : 'rgba(255, 255, 255, 0.72)',
                      borderColor: isUnlocked ? world.borderHex : 'rgba(40, 51, 74, 0.14)',
                    }}
                    className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 transition-transform ${
                      isUnlocked ? 'shadow-sm hover:-translate-y-0.5' : 'opacity-85'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded-lg text-[#28334A]"
                          style={{ backgroundColor: world.accentHex }}
                        >
                          World {world.id}
                        </span>

                        {isUnlocked ? (
                          <div className="flex items-center gap-0.5" aria-label={`${prog.stars} of 3 stars`}>
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  prog.stars >= s
                                    ? 'text-[#F59E0B] fill-[#FFE18A]'
                                    : 'text-[#28334A]/20'
                                }`}
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28334A]/60">
                            <Lock className="w-3.5 h-3.5" /> Locked
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#28334A] leading-tight">
                        {world.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#28334A]/65 mt-0.5">
                        {world.subtitle}
                      </p>
                      <p className="text-xs text-[#28334A]/75 mt-2 leading-relaxed">
                        {world.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#28334A]/10 flex items-center justify-between gap-2">
                      {isUnlocked ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onSelectWorld(world.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#28334A] hover:bg-[#1E2738] text-white text-xs font-semibold cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#FFE18A]" />
                            {isCompleted ? 'Replay World' : 'Play World'}
                          </button>

                          {isCompleted && (
                            <button
                              type="button"
                              onClick={() => onOpenSpeaking(world.id)}
                              title="Speaking Challenge"
                              className={`p-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                                prog.speakingCompleted
                                  ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#0F766E]'
                                  : 'bg-[#FFF9E6] border-[#FFE18A] text-[#854D0E]'
                              }`}
                            >
                              <Mic className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="text-[11px] font-medium text-[#28334A]/60">
                          Complete World {world.id - 1} to unlock
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Badges Showcase */}
        <section className="bg-white rounded-3xl border border-[#28334A]/12 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-display font-bold text-[#28334A]">
                Explorer Badges ({saveState.badges.length}/{BADGES.length})
              </h2>
              <p className="text-xs text-[#28334A]/65">
                Earn skill badges by completing worlds and mastering English structures
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {BADGES.map((badge) => {
              const unlocked = saveState.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  title={badge.description}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 ${
                    unlocked
                      ? 'bg-[#FFF9F0] border-[#28334A]/15'
                      : 'bg-[#F8FAFC] border-[#28334A]/8 opacity-55'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#28334A]/15"
                    style={{ backgroundColor: unlocked ? badge.color : '#E2E8F0' }}
                  >
                    <Award className="w-5 h-5 text-[#28334A]" />
                  </div>
                  <p className="text-[11px] font-bold text-[#28334A] leading-tight">
                    {badge.title}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
