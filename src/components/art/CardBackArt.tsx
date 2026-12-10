import React from 'react';
import { WorldId } from '../../types/game';

interface CardBackArtProps {
  worldId: WorldId;
}

const WORLD_BACK_PALETTES: Record<WorldId, { bg: string; accent: string; crest: string; label: string }> = {
  1: { bg: '#83C9F4', accent: '#53ACE5', crest: '#FFF9F0', label: 'Career City' },
  2: { bg: '#FFD0B5', accent: '#F7AC82', crest: '#FFF9F0', label: 'Family House' },
  3: { bg: '#FFE18A', accent: '#F3C74D', crest: '#FFF9F0', label: 'Downtown' },
  4: { bg: '#A8E6CF', accent: '#6ED1AC', crest: '#FFF9F0', label: 'Home Explorer' },
  5: { bg: '#C7B9F5', accent: '#A691EC', crest: '#FFF9F0', label: 'Character Lab' },
  6: { bg: '#83C9F4', accent: '#6ED1AC', crest: '#FFF9F0', label: 'Connections' },
  7: { bg: '#FFD0B5', accent: '#F3C74D', crest: '#FFF9F0', label: 'Factory' },
  8: { bg: '#FFE18A', accent: '#A691EC', crest: '#FFF9F0', label: 'Mystery' },
};

export const CardBackArt: React.FC<CardBackArtProps> = ({ worldId }) => {
  const palette = WORLD_BACK_PALETTES[worldId];

  return (
    <div
      className="w-full h-full rounded-2xl p-2 flex flex-col items-center justify-center relative overflow-hidden border-2 border-[#28334A]/18 shadow-sm select-none"
      style={{
        background: `linear-gradient(145deg, ${palette.bg} 0%, ${palette.accent} 100%)`,
      }}
    >
      {/* Subtle diagonal modern sheen */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-[#28334A]/8 pointer-events-none"
        aria-hidden="true"
      />

      {/* Crisp inner card frame */}
      <div className="relative z-10 w-full h-full rounded-xl border border-white/55 flex flex-col items-center justify-center gap-2 bg-white/18">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill={palette.crest} stroke="#28334A" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="16" fill="none" stroke={palette.accent} strokeWidth="1.2" strokeDasharray="3 3" />
          {worldId === 1 && (
            <path d="M16 28V18H32V28M14 28H34M20 18V15H28V18" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {worldId === 2 && (
            <path d="M14 24L24 15L34 24M17 22V32H31V22" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {worldId === 3 && (
            <path d="M24 14C19.6 14 16 17.6 16 22C16 27.5 24 34 24 34C24 34 32 27.5 32 22C32 17.6 28.4 14 24 14ZM24 24.5C22.6 24.5 21.5 23.4 21.5 22C21.5 20.6 22.6 19.5 24 19.5C25.4 19.5 26.5 20.6 26.5 22C26.5 23.4 25.4 24.5 24 24.5Z" stroke="#28334A" strokeWidth="2.1" />
          )}
          {worldId === 4 && (
            <path d="M16 30V21H32V30M19 21V17H29V21M14 30H34" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {worldId === 5 && (
            <g stroke="#28334A" strokeWidth="2.2">
              <circle cx="24" cy="20" r="5" />
              <path d="M16 32C17 27 31 27 32 32" strokeLinecap="round" />
            </g>
          )}
          {worldId === 6 && (
            <g stroke="#28334A" strokeWidth="2.3" strokeLinecap="round">
              <circle cx="17" cy="24" r="4" fill={palette.accent} />
              <circle cx="31" cy="24" r="4" fill={palette.bg} />
              <line x1="21" y1="24" x2="27" y2="24" />
            </g>
          )}
          {worldId >= 7 && (
            <path d="M24 15L26.8 20.6L33 21.5L28.5 25.9L29.6 32L24 29.1L18.4 32L19.5 25.9L15 21.5L21.2 20.6L24 15Z" fill={palette.accent} stroke="#28334A" strokeWidth="2" strokeLinejoin="round" />
          )}
        </svg>
        <span className="text-[11px] font-bold tracking-tight text-[#28334A]">
          {palette.label}
        </span>
      </div>
    </div>
  );
};
