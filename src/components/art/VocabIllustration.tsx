import React from 'react';
import { CharacterAvatar } from './CharacterAvatar';

interface VocabIllustrationProps {
  iconKey: string;
  size?: number;
  className?: string;
}

export const VocabIllustration: React.FC<VocabIllustrationProps> = ({
  iconKey,
  size = 76,
  className = '',
}) => {
  // Character-based illustrations reuse our rich cartoon CharacterAvatar engine
  const characterPresets: Record<string, React.ComponentProps<typeof CharacterAvatar>['config']> = {
    // World 1 Professions
    doctor: { skinTone: '#F1C6A7', hairStyle: 'short', hairColor: '#3B2F2F', outfitColor: '#FFFFFF', glassesId: 'round', scarfId: 'mint' },
    nurse: { skinTone: '#E8B896', hairStyle: 'bun', hairColor: '#5C3A21', outfitColor: '#83C9F4' },
    teacher: { skinTone: '#A56C4C', hairStyle: 'bob', hairColor: '#1E2430', outfitColor: '#C7B9F5', glassesId: 'square' },
    firefighter: { skinTone: '#D49A73', hairStyle: 'spiky', hairColor: '#28334A', outfitColor: '#FF8A65', hatId: 'cap' },
    police: { skinTone: '#F1C6A7', hairStyle: 'short', hairColor: '#28334A', outfitColor: '#5E81AC', hatId: 'cap' },
    chef: { skinTone: '#F8D9C2', hairStyle: 'curly', hairColor: '#5C3A21', outfitColor: '#FFF9F0', hatId: 'beret', scarfId: 'sunshine' },
    pilot: { skinTone: '#C68B65', hairStyle: 'short', hairColor: '#1E2430', outfitColor: '#28334A', glassesId: 'square', hatId: 'cap' },
    mechanic: { skinTone: '#E8B896', hairStyle: 'spiky', hairColor: '#6D4C41', outfitColor: '#83C9F4', hatId: 'cap' },
    engineer: { skinTone: '#A56C4C', hairStyle: 'long', hairColor: '#1E2430', outfitColor: '#FFE18A', hatId: 'explorer' },
    dentist: { skinTone: '#F8D9C2', hairStyle: 'bob', hairColor: '#8D5524', outfitColor: '#A8E6CF', glassesId: 'round' },
    farmer: { skinTone: '#D49A73', hairStyle: 'short', hairColor: '#5C3A21', outfitColor: '#A8E6CF', hatId: 'explorer' },
    photographer: { skinTone: '#F1C6A7', hairStyle: 'curly', hairColor: '#3B2F2F', outfitColor: '#FFD0B5', scarfId: 'lavender' },

    // World 2 Family
    mother: { skinTone: '#F1C6A7', hairStyle: 'long', hairColor: '#5C3A21', outfitColor: '#FFD0B5' },
    father: { skinTone: '#E8B896', hairStyle: 'short', hairColor: '#3B2F2F', outfitColor: '#83C9F4', beard: true },
    sister: { skinTone: '#F1C6A7', hairStyle: 'bob', hairColor: '#5C3A21', outfitColor: '#C7B9F5' },
    brother: { skinTone: '#E8B896', hairStyle: 'spiky', hairColor: '#3B2F2F', outfitColor: '#A8E6CF' },
    grandmother: { skinTone: '#F1C6A7', hairStyle: 'bun', hairColor: '#CBD5E1', outfitColor: '#C7B9F5', glassesId: 'round' },
    grandfather: { skinTone: '#E8B896', hairStyle: 'short', hairColor: '#CBD5E1', outfitColor: '#FFE18A', glassesId: 'square', beard: true },
    aunt: { skinTone: '#D49A73', hairStyle: 'curly', hairColor: '#28334A', outfitColor: '#FFD0B5' },
    uncle: { skinTone: '#D49A73', hairStyle: 'short', hairColor: '#28334A', outfitColor: '#83C9F4', beard: true },
    cousin: { skinTone: '#F8D9C2', hairStyle: 'curly', hairColor: '#8D5524', outfitColor: '#FFE18A' },

    // World 5 Traits
    young: { skinTone: '#F8D9C2', hairStyle: 'spiky', hairColor: '#5C3A21', outfitColor: '#A8E6CF' },
    old: { skinTone: '#F1C6A7', hairStyle: 'bun', hairColor: '#CBD5E1', outfitColor: '#FFD0B5', glassesId: 'round' },
    curly_hair: { skinTone: '#D49A73', hairStyle: 'curly', hairColor: '#28334A', outfitColor: '#C7B9F5' },
    straight_hair: { skinTone: '#F8D9C2', hairStyle: 'long', hairColor: '#3B2F2F', outfitColor: '#83C9F4' },
    long_hair: { skinTone: '#F1C6A7', hairStyle: 'long', hairColor: '#8D5524', outfitColor: '#FFD0B5' },
    short_hair: { skinTone: '#E8B896', hairStyle: 'short', hairColor: '#28334A', outfitColor: '#A8E6CF' },
    brown_eyes: { skinTone: '#F1C6A7', hairStyle: 'bob', hairColor: '#3B2F2F', outfitColor: '#FFE18A', eyeColor: '#6D4C41' },
    blue_eyes: { skinTone: '#F8D9C2', hairStyle: 'short', hairColor: '#D4A857', outfitColor: '#83C9F4', eyeColor: '#2563EB' },
    glasses: { skinTone: '#E8B896', hairStyle: 'short', hairColor: '#3B2F2F', outfitColor: '#C7B9F5', glassesId: 'round' },
    beard: { skinTone: '#D49A73', hairStyle: 'short', hairColor: '#3B2F2F', outfitColor: '#FFD0B5', beard: true },
  };

  if (characterPresets[iconKey]) {
    return <CharacterAvatar config={characterPresets[iconKey]} size={size} className={className} />;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="44" fill="#FFF9F0" stroke="#E5DEC9" strokeWidth="2" />

      {/* Parents (pair of people) */}
      {iconKey === 'parents' && (
        <g>
          <circle cx="35" cy="36" r="10" fill="#F1C6A7" stroke="#28334A" strokeWidth="2" />
          <path d="M22 68C23 54 29 49 35 49C41 49 47 54 48 68" fill="#FFD0B5" stroke="#28334A" strokeWidth="2" />
          <circle cx="61" cy="36" r="10" fill="#E8B896" stroke="#28334A" strokeWidth="2" />
          <path d="M48 68C49 54 55 49 61 49C67 49 73 54 74 68" fill="#83C9F4" stroke="#28334A" strokeWidth="2" />
          <path d="M44 25C46 21 50 21 48 25C46 21 50 21 52 25" stroke="#FF8A80" strokeWidth="2" />
        </g>
      )}

      {/* World 1 Tools */}
      {iconKey === 'tool_w1_doctor' && (
        <g stroke="#28334A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 26V44C32 53 40 60 48 60C56 60 64 53 64 44V26" />
          <circle cx="32" cy="24" r="3" fill="#83C9F4" />
          <circle cx="64" cy="24" r="3" fill="#83C9F4" />
          <path d="M48 60V70C48 73 54 74 58 70" />
          <circle cx="62" cy="67" r="6" fill="#A8E6CF" />
        </g>
      )}
      {iconKey === 'tool_w1_nurse' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="34" width="52" height="28" rx="8" fill="#FFD0B5" transform="rotate(-15 48 48)" />
          <rect x="38" y="37" width="20" height="22" rx="4" fill="#FFF9F0" transform="rotate(-15 48 48)" />
          <path d="M48 42V54M42 48H54" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {iconKey === 'tool_w1_teacher' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="18" y="26" width="60" height="40" rx="5" fill="#2E6F5E" />
          <rect x="18" y="26" width="60" height="40" rx="5" stroke="#C68B59" strokeWidth="4" />
          <path d="M28 42H52M28 52H44" stroke="#FFF9F0" strokeWidth="2.4" strokeLinecap="round" />
          <text x="56" y="54" fill="#FFE18A" fontSize="14" fontWeight="bold">ABC</text>
        </g>
      )}
      {iconKey === 'tool_w1_firefighter' && (
        <g stroke="#28334A" strokeWidth="2.2" strokeLinecap="round">
          <path d="M24 62C24 44 40 34 56 34H66" stroke="#EF4444" strokeWidth="7" />
          <rect x="64" y="28" width="12" height="12" rx="3" fill="#FFE18A" />
          <path d="M20 66H40" stroke="#83C9F4" strokeWidth="4" />
        </g>
      )}
      {iconKey === 'tool_w1_police' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <path d="M48 20L68 28V46C68 59 58 69 48 74C38 69 28 59 28 46V28L48 20Z" fill="#FFE18A" />
          <path d="M48 34L51 41L58 42L53 47L54 54L48 50L42 54L43 47L38 42L45 41L48 34Z" fill="#83C9F4" />
        </g>
      )}
      {iconKey === 'tool_w1_chef' && (
        <g stroke="#28334A" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="42" cy="48" r="18" fill="#475569" />
          <circle cx="42" cy="48" r="13" fill="#FFF9F0" />
          <circle cx="39" cy="46" r="5" fill="#FFE18A" />
          <path d="M57 58L74 70" stroke="#28334A" strokeWidth="5" />
        </g>
      )}
      {iconKey === 'tool_w1_pilot' && (
        <g stroke="#28334A" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M20 52L46 42L50 22L57 22L55 41L76 38L78 44L55 50L52 66L46 66L47 51L24 58L20 52Z" fill="#83C9F4" />
        </g>
      )}
      {iconKey === 'tool_w1_mechanic' && (
        <g stroke="#28334A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 24C56 22 49 25 47 31L26 52C23 55 23 60 26 63C29 66 34 66 37 63L58 42C64 40 67 33 65 27L58 34L53 29L62 24Z" fill="#CBD5E1" />
        </g>
      )}
      {iconKey === 'tool_w1_engineer' && (
        <g stroke="#28334A" strokeWidth="2">
          <rect x="22" y="26" width="52" height="42" rx="4" fill="#83C9F4" />
          <path d="M30 38H66M30 48H66M30 58H50M42 32V62" stroke="#FFF9F0" strokeWidth="1.8" />
        </g>
      )}
      {iconKey === 'tool_w1_dentist' && (
        <g stroke="#28334A" strokeWidth="2.2" strokeLinecap="round">
          <path d="M24 62L66 28" stroke="#83C9F4" strokeWidth="5" />
          <rect x="54" y="22" width="16" height="10" rx="3" fill="#FFF9F0" transform="rotate(-39 62 27)" />
          <path d="M30 32C30 24 44 24 44 32C44 40 40 48 37 48C34 48 30 40 30 32Z" fill="#FFFFFF" />
        </g>
      )}
      {iconKey === 'tool_w1_farmer' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="26" y="38" width="32" height="20" rx="4" fill="#A8E6CF" />
          <rect x="44" y="26" width="14" height="14" rx="2" fill="#FFE18A" />
          <circle cx="32" cy="60" r="9" fill="#475569" />
          <circle cx="58" cy="56" r="13" fill="#475569" />
          <circle cx="58" cy="56" r="5" fill="#FFE18A" />
        </g>
      )}
      {iconKey === 'tool_w1_photographer' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="32" width="52" height="36" rx="8" fill="#C7B9F5" />
          <rect x="36" y="24" width="24" height="8" rx="3" fill="#FFF9F0" />
          <circle cx="48" cy="50" r="12" fill="#28334A" />
          <circle cx="48" cy="50" r="7" fill="#83C9F4" />
          <circle cx="64" cy="40" r="2.5" fill="#FFE18A" />
        </g>
      )}

      {/* World 3 Places in the City */}
      {iconKey === 'hospital' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="30" width="52" height="44" rx="4" fill="#FFF9F0" />
          <rect x="36" y="18" width="24" height="14" rx="3" fill="#83C9F4" />
          <path d="M48 21V29M44 25H52" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <rect x="41" y="54" width="14" height="20" rx="2" fill="#83C9F4" />
          <rect x="28" y="38" width="10" height="10" rx="2" fill="#FFE18A" />
          <rect x="58" y="38" width="10" height="10" rx="2" fill="#FFE18A" />
        </g>
      )}
      {iconKey === 'school' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <path d="M18 42L48 22L78 42V74H18V42Z" fill="#FFD0B5" />
          <circle cx="48" cy="36" r="6" fill="#FFF9F0" />
          <path d="M48 33V36L50 38" strokeLinecap="round" />
          <rect x="40" y="52" width="16" height="22" rx="2" fill="#83C9F4" />
        </g>
      )}
      {iconKey === 'supermarket' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="20" y="34" width="56" height="40" rx="4" fill="#A8E6CF" />
          <path d="M16 34L22 22H74L80 34H16Z" fill="#FFE18A" />
          <rect x="34" y="48" width="28" height="26" rx="2" fill="#FFF9F0" />
          <circle cx="48" cy="28" r="3" fill="#EF4444" />
        </g>
      )}
      {iconKey === 'bakery' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="34" width="52" height="40" rx="4" fill="#FFF3E0" />
          <path d="M18 34C18 24 78 24 78 34H18Z" fill="#FFD0B5" />
          <ellipse cx="48" cy="48" rx="14" ry="8" fill="#F59E0B" />
          <path d="M41 46L44 50M48 45L50 50M54 46L56 50" stroke="#FFF9F0" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {iconKey === 'pharmacy' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="24" y="28" width="48" height="46" rx="6" fill="#ECFDF5" />
          <path d="M42 36H54V45H63V57H54V66H42V57H33V45H42V36Z" fill="#10B981" />
        </g>
      )}
      {iconKey === 'park' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="44" y="48" width="8" height="24" fill="#8D6E63" />
          <circle cx="48" cy="34" r="16" fill="#A8E6CF" />
          <circle cx="34" cy="42" r="10" fill="#82D1B4" />
          <circle cx="62" cy="42" r="10" fill="#82D1B4" />
          <rect x="26" y="64" width="44" height="7" rx="2" fill="#FFD0B5" />
        </g>
      )}
      {iconKey === 'library' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <path d="M18 34L48 20L78 34H18Z" fill="#C7B9F5" />
          <rect x="22" y="34" width="52" height="38" fill="#FFF9F0" />
          <rect x="28" y="40" width="8" height="26" fill="#83C9F4" />
          <rect x="44" y="40" width="8" height="26" fill="#FFE18A" />
          <rect x="60" y="40" width="8" height="26" fill="#A8E6CF" />
        </g>
      )}
      {iconKey === 'restaurant' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="30" width="52" height="44" rx="5" fill="#FFD0B5" />
          <circle cx="48" cy="52" r="14" fill="#FFF9F0" />
          <path d="M36 42V60M60 42V60" strokeLinecap="round" />
        </g>
      )}
      {iconKey === 'police_station' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="30" width="52" height="44" rx="4" fill="#DBEAFE" />
          <circle cx="48" cy="24" r="6" fill="#83C9F4" />
          <path d="M48 38L58 42V50C58 57 53 62 48 64C43 62 38 57 38 50V42L48 38Z" fill="#FFE18A" />
        </g>
      )}
      {iconKey === 'bank' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <path d="M18 34L48 20L78 34H18Z" fill="#FFE18A" />
          <rect x="24" y="34" width="48" height="38" fill="#FFF9F0" />
          <text x="41" y="60" fill="#28334A" fontSize="22" fontWeight="bold">$</text>
        </g>
      )}

      {/* World 4 Household Objects */}
      {iconKey === 'bed' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="18" y="46" width="60" height="18" rx="4" fill="#83C9F4" />
          <rect x="18" y="32" width="12" height="38" rx="3" fill="#C68B59" />
          <rect x="70" y="42" width="8" height="28" rx="2" fill="#C68B59" />
          <rect x="30" y="38" width="16" height="9" rx="3" fill="#FFF9F0" />
        </g>
      )}
      {iconKey === 'sofa' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="22" y="36" width="52" height="22" rx="6" fill="#FFD0B5" />
          <rect x="16" y="44" width="10" height="22" rx="4" fill="#F5B593" />
          <rect x="70" y="44" width="10" height="22" rx="4" fill="#F5B593" />
          <rect x="24" y="54" width="48" height="12" rx="3" fill="#F5B593" />
        </g>
      )}
      {iconKey === 'table' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="18" y="38" width="60" height="10" rx="3" fill="#E6B88A" />
          <rect x="24" y="48" width="7" height="24" rx="2" fill="#C68B59" />
          <rect x="65" y="48" width="7" height="24" rx="2" fill="#C68B59" />
        </g>
      )}
      {iconKey === 'chair' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="32" y="24" width="32" height="24" rx="4" fill="#A8E6CF" />
          <rect x="28" y="48" width="40" height="8" rx="3" fill="#82D1B4" />
          <rect x="32" y="56" width="6" height="18" rx="2" fill="#C68B59" />
          <rect x="58" y="56" width="6" height="18" rx="2" fill="#C68B59" />
        </g>
      )}
      {iconKey === 'fridge' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="30" y="20" width="36" height="54" rx="6" fill="#E2E8F0" />
          <line x1="30" y1="40" x2="66" y2="40" />
          <line x1="37" y1="27" x2="37" y2="35" strokeLinecap="round" strokeWidth="2.6" />
          <line x1="37" y1="46" x2="37" y2="58" strokeLinecap="round" strokeWidth="2.6" />
        </g>
      )}
      {iconKey === 'mirror' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <ellipse cx="48" cy="48" rx="20" ry="26" fill="#C68B59" />
          <ellipse cx="48" cy="48" rx="15" ry="21" fill="#DBEAFE" />
          <path d="M40 38L52 30M38 48L56 36" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
      {iconKey === 'lamp' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <path d="M30 44L38 22H58L66 44H30Z" fill="#FFE18A" />
          <rect x="45" y="44" width="6" height="24" fill="#C68B59" />
          <ellipse cx="48" cy="70" rx="14" ry="4" fill="#83C9F4" />
        </g>
      )}
      {iconKey === 'wardrobe' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="26" y="20" width="44" height="54" rx="4" fill="#FFD0B5" />
          <line x1="48" y1="20" x2="48" y2="74" />
          <circle cx="43" cy="47" r="2.2" fill="#28334A" />
          <circle cx="53" cy="47" r="2.2" fill="#28334A" />
        </g>
      )}
      {iconKey === 'stove' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="24" y="28" width="48" height="44" rx="5" fill="#CBD5E1" />
          <rect x="32" y="44" width="32" height="20" rx="3" fill="#28334A" />
          <circle cx="34" cy="35" r="3" fill="#EF4444" />
          <circle cx="48" cy="35" r="3" fill="#FFE18A" />
          <circle cx="62" cy="35" r="3" fill="#EF4444" />
        </g>
      )}
      {iconKey === 'shower' && (
        <g stroke="#28334A" strokeWidth="2.2" strokeLinecap="round">
          <path d="M30 68V28C30 22 44 22 48 28" fill="none" strokeWidth="4" />
          <path d="M40 28H58L54 36H44L40 28Z" fill="#83C9F4" />
          <path d="M44 42L42 50M49 42L49 52M54 42L56 50" stroke="#83C9F4" strokeWidth="2.4" />
        </g>
      )}
      {iconKey === 'washing_machine' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="26" y="22" width="44" height="52" rx="5" fill="#F8FAFC" />
          <line x1="26" y1="34" x2="70" y2="34" />
          <circle cx="48" cy="54" r="13" fill="#83C9F4" />
          <path d="M38 55C42 51 54 59 58 54" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
        </g>
      )}
      {iconKey === 'television' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="20" y="28" width="56" height="36" rx="5" fill="#334155" />
          <rect x="25" y="33" width="46" height="26" rx="2" fill="#83C9F4" />
          <path d="M42 64L38 72H58L54 64" fill="#334155" />
        </g>
      )}

      {/* World 5 Height traits */}
      {iconKey === 'tall' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="40" y="18" width="16" height="56" rx="8" fill="#A8E6CF" />
          <path d="M26 24V72M22 28L26 22L30 28" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {iconKey === 'short' && (
        <g stroke="#28334A" strokeWidth="2.2">
          <rect x="40" y="46" width="16" height="28" rx="8" fill="#FFD0B5" />
          <path d="M26 46V74M22 52L26 46L30 52" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};
