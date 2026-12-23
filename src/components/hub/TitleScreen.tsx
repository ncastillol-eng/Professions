import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { GameSaveState } from '../../types/game';

interface TitleScreenProps {
  saveState: GameSaveState;
  onQuickPlay: () => void;
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ saveState, onStart, onQuickPlay }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('button, a, input')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#FFF9F0]">
      {/* Full-viewport atmospheric key-art backdrop */}
      <img
        src="/src/assets/images/english_world_hero_modern_1796871052449.jpg"
        alt="English World modern sunlit town"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />
      {/* Gentle luminous top scrim over upper sky negative space for crisp readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#FFF9F0]/90 via-[#FFF9F0]/45 to-[#28334A]/40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Upper Title Lockup over calm sky negative space */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pt-10 sm:pt-14 text-center flex flex-col items-center">
        <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#28334A]/80 mb-2">
          English Learning Lab · Pre-A1 & A1 Adventure
        </p>

        {/* Bespoke inline SVG Title Lockup */}
        <svg
          viewBox="0 0 640 128"
          className="w-full max-w-[560px] h-auto drop-shadow-sm"
          role="img"
          aria-label="Memory Quest — Unlock Your English"
        >
          <rect
            x="24"
            y="10"
            width="592"
            height="108"
            rx="28"
            fill="#FFF9F0"
            fillOpacity="0.92"
            stroke="#28334A"
            strokeWidth="3"
          />
          <circle cx="64" cy="46" r="14" fill="#FFE18A" stroke="#28334A" strokeWidth="2.5" />
          <path d="M59 46L63 50L70 42" stroke="#28334A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="328"
            y="58"
            textAnchor="middle"
            fill="#28334A"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="42"
            letterSpacing="-0.5"
          >
            MEMORY QUEST
          </text>
          <text
            x="320"
            y="92"
            textAnchor="middle"
            fill="#0F766E"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="20"
            letterSpacing="1.2"
          >
            UNLOCK YOUR ENGLISH
          </text>
        </svg>

        <p className="mt-4 max-w-xl text-sm sm:text-base font-medium text-[#28334A] bg-[#FFF9F0]/90 px-5 py-2.5 rounded-2xl border border-[#28334A]/12 shadow-xs">
          Restore lost words across 8 vibrant worlds — from matching memory cards to building your own English sentences.
        </p>
      </div>

      {/* Bottom Interactive Entry Cluster */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-6 pb-8 sm:pb-12 flex flex-col items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#FFF9F0]/95 px-6 py-4 rounded-3xl border-2 border-[#28334A]/15 shadow-lg">
          <img
            src="/src/assets/images/title_mascot_modern_1796871052833.jpg"
            alt="Pip the Explorer Guide"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-2xl object-cover border border-[#28334A]/15 shrink-0"
          />
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-[#28334A]">
              {saveState.hasOnboarded
                ? `Welcome back, ${saveState.playerName}!`
                : 'Ready to explore English World?'}
            </p>
            <p className="text-xs text-[#28334A]/70">
              {saveState.hasOnboarded
                ? `Level ${saveState.level} · ${saveState.xp} XP · ${saveState.coins} Coins`
                : 'Create your explorer avatar and start World 1: Career City.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#28334A] hover:bg-[#1E2738] text-white font-display font-bold text-base shadow-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#FFE18A]" />
            {saveState.hasOnboarded ? 'Enter World Map' : 'Start Adventure'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button type="button" onClick={onQuickPlay}
          className="rounded-2xl bg-[#FFE18A] text-[#28334A] font-bold py-3 px-6 shadow-md hover:bg-[#FFEBAD] focus-visible:outline-4">
          Play Professions · Jugar ahora →
        </button>
        <p className="text-xs font-semibold text-white bg-[#28334A]/80 px-4 py-1.5 rounded-full">
          Click or Tap Cards · Drag Word Tiles · Press Enter or Space to Start
        </p>
      </div>
    </div>
  );
};
