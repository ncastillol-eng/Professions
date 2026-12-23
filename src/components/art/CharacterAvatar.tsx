import React, { useId } from 'react';
import { AvatarConfig } from '../../types/game';

interface CharacterAvatarProps {
  config: Partial<AvatarConfig> & {
    eyeColor?: string;
    beard?: boolean;
    heightTag?: 'tall' | 'short';
  };
  size?: number;
  className?: string;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  config,
  size = 96,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const skin = config.skinTone || '#F1C6A7';
  const hairStyle = config.hairStyle || 'short';
  const hairColor = config.hairColor || '#3B2F2F';
  const outfitColor = config.outfitColor || '#83C9F4';
  const glassesId = config.glassesId || 'none';
  const hatId = config.hatId || 'none';
  const scarfId = config.scarfId || 'none';
  const petId = config.petId || 'none';
  const eyeColor = config.eyeColor || '#28334A';
  const beard = config.beard || false;

  const scarfFill =
    scarfId === 'lavender'
      ? '#C7B9F5'
      : scarfId === 'mint'
      ? '#A8E6CF'
      : scarfId === 'sunshine'
      ? '#FFE18A'
      : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Character Avatar"
    >
      <defs>
        <linearGradient id={`bg_${uid}`} x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F3ECDE" />
        </linearGradient>
        <clipPath id={`clip_${uid}`}>
          <circle cx="60" cy="60" r="55" />
        </clipPath>
      </defs>

      {/* Modern studio disc backdrop */}
      <circle cx="60" cy="60" r="56" fill={`url(#bg_${uid})`} stroke="#28334A" strokeOpacity="0.16" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="51" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.5" />

      <g clipPath={`url(#clip_${uid})`}>
        {/* Back Hair Layer for long/curly/bob */}
        {hairStyle === 'long' && (
          <path
            d="M28 50C26 78 29 96 38 102H82C91 96 94 78 92 50C90 28 77 19 60 19C43 19 30 28 28 50Z"
            fill={hairColor}
            stroke="#28334A"
            strokeWidth="2.4"
          />
        )}
        {hairStyle === 'curly' && (
          <g fill={hairColor} stroke="#28334A" strokeWidth="2.2">
            <circle cx="32" cy="48" r="11.5" />
            <circle cx="88" cy="48" r="11.5" />
            <circle cx="30" cy="65" r="10.5" />
            <circle cx="90" cy="65" r="10.5" />
            <circle cx="36" cy="33" r="11.5" />
            <circle cx="84" cy="33" r="11.5" />
            <circle cx="60" cy="23" r="14" />
          </g>
        )}
        {hairStyle === 'bob' && (
          <path
            d="M31 48C29 67 33 80 41 83H79C87 80 91 67 89 48C87 27 75 21 60 21C45 21 33 27 31 48Z"
            fill={hairColor}
            stroke="#28334A"
            strokeWidth="2.4"
          />
        )}
        {hairStyle === 'bun' && (
          <g>
            <circle cx="60" cy="17" r="12" fill={hairColor} stroke="#28334A" strokeWidth="2.4" />
            <path d="M54 13C57 11 63 11 66 13" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* Modern Hoodie / Jacket Shoulders */}
        <path
          d="M22 115C24 91 38 82 60 82C82 82 96 91 98 115"
          fill={outfitColor}
          stroke="#28334A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Modern hoodie collar & drawstrings */}
        <path
          d="M42 84C47 93 73 93 78 84"
          fill="none"
          stroke="#28334A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M51 90V101" stroke="#FFF9F0" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M69 90V101" stroke="#FFF9F0" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="51" cy="102" r="1.6" fill="#28334A" />
        <circle cx="69" cy="102" r="1.6" fill="#28334A" />

        {/* Neck & subtle chin shadow */}
        <rect x="52" y="72" width="16" height="15" rx="6" fill={skin} stroke="#28334A" strokeWidth="2.2" />
        <path d="M53 76C57 79 63 79 67 76" stroke="#28334A" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />

        {/* Ears */}
        <circle cx="34.5" cy="57" r="6" fill={skin} stroke="#28334A" strokeWidth="2.2" />
        <circle cx="85.5" cy="57" r="6" fill={skin} stroke="#28334A" strokeWidth="2.2" />

        {/* Face */}
        <rect x="35.5" y="29" width="49" height="49" rx="22" fill={skin} stroke="#28334A" strokeWidth="2.5" />

        {/* Soft anime/modern cheek blush */}
        <ellipse cx="45" cy="61" rx="5" ry="2.6" fill="#FF8C7A" opacity="0.45" />
        <ellipse cx="75" cy="61" rx="5" ry="2.6" fill="#FF8C7A" opacity="0.45" />

        {/* Expressive Cel-Shaded Eyes */}
        <ellipse cx="48.5" cy="53" rx="4.2" ry="4.6" fill={eyeColor} />
        <ellipse cx="71.5" cy="53" rx="4.2" ry="4.6" fill={eyeColor} />
        <circle cx="49.8" cy="51.2" r="1.6" fill="#FFFFFF" />
        <circle cx="72.8" cy="51.2" r="1.6" fill="#FFFFFF" />
        <circle cx="47.2" cy="55" r="0.8" fill="#FFFFFF" opacity="0.8" />
        <circle cx="70.2" cy="55" r="0.8" fill="#FFFFFF" opacity="0.8" />

        {/* Eyebrows */}
        <path d="M43 45C46 43 51.5 43 54 45" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M66 45C68.5 43 74 43 77 45" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" />

        {/* Minimal Nose & Confident Smile */}
        <path d="M60 55V58.5" stroke="#28334A" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <path d="M53.5 64.5C56.5 68 63.5 68 66.5 64.5" stroke="#28334A" strokeWidth="2.3" strokeLinecap="round" />

        {/* Beard option */}
        {beard && (
          <path
            d="M37.5 61C37.5 74.5 46.5 82.5 60 82.5C73.5 82.5 82.5 74.5 82.5 61C79 65.5 73 68.5 67 68.5C64 68.5 62 66.5 60 66.5C58 66.5 56 68.5 53 68.5C47 68.5 41 65.5 37.5 61Z"
            fill={hairColor}
            stroke="#28334A"
            strokeWidth="2.2"
          />
        )}

        {/* Front Hair Bangs with cel-shaded gloss */}
        {hairStyle === 'short' && (
          <g>
            <path
              d="M34 46C35 28 47 21 60 21C73 21 85 28 86 46C80 37.5 71 34 62 34C52 34 42 37.5 34 46Z"
              fill={hairColor}
              stroke="#28334A"
              strokeWidth="2.4"
            />
            <path d="M46 28C54 25 65 25 73 28" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {hairStyle === 'spiky' && (
          <path
            d="M34 46C34 31 43 23 50 18L54 26L62 15L68 26L77 20C83 27 86 36 86 46C79 38.5 71 35 60 35C49 35 41 38.5 34 46Z"
            fill={hairColor}
            stroke="#28334A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        )}
        {(hairStyle === 'long' || hairStyle === 'bob' || hairStyle === 'bun') && (
          <g>
            <path
              d="M35 44C37 28 48 22 60 22C72 22 83 28 85 44C77 35 69 33 60 36C51 33 43 35 35 44Z"
              fill={hairColor}
              stroke="#28334A"
              strokeWidth="2.4"
            />
            <path d="M46 28C53 26 67 26 74 28" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
        {hairStyle === 'curly' && (
          <g fill={hairColor} stroke="#28334A" strokeWidth="2">
            <circle cx="43" cy="34" r="7.5" />
            <circle cx="55" cy="30.5" r="8" />
            <circle cx="67" cy="30.5" r="8" />
            <circle cx="77" cy="34" r="7.5" />
          </g>
        )}

        {/* Modern Sleek Glasses with sheen */}
        {glassesId === 'round' && (
          <g>
            <circle cx="48.5" cy="53" r="8.5" fill="#FFFFFF" fillOpacity="0.26" stroke="#28334A" strokeWidth="2.3" />
            <circle cx="71.5" cy="53" r="8.5" fill="#FFFFFF" fillOpacity="0.26" stroke="#28334A" strokeWidth="2.3" />
            <line x1="57" y1="53" x2="63" y2="53" stroke="#28334A" strokeWidth="2.3" />
            <path d="M44 49L47 46" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
            <path d="M67 49L70 46" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          </g>
        )}
        {glassesId === 'square' && (
          <g>
            <rect x="39.5" y="46" width="17" height="13" rx="3.5" fill="#FFFFFF" fillOpacity="0.26" stroke="#28334A" strokeWidth="2.3" />
            <rect x="63.5" y="46" width="17" height="13" rx="3.5" fill="#FFFFFF" fillOpacity="0.26" stroke="#28334A" strokeWidth="2.3" />
            <line x1="56.5" y1="52" x2="63.5" y2="52" stroke="#28334A" strokeWidth="2.3" />
          </g>
        )}

        {/* Scarf */}
        {scarfId !== 'none' && scarfFill && (
          <g>
            <path
              d="M40 80C49 86 71 86 80 80C83 85 81 91 74 92.5C66 94.5 54 94.5 46 92.5C39 91 37 85 40 80Z"
              fill={scarfFill}
              stroke="#28334A"
              strokeWidth="2.2"
            />
            <path
              d="M66 89L73 107L62 109L57.5 91Z"
              fill={scarfFill}
              stroke="#28334A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Hats */}
        {hatId === 'cap' && (
          <g>
            <path d="M33 35C35 19 48 14 60 14C72 14 85 19 87 35H33Z" fill="#83C9F4" stroke="#28334A" strokeWidth="2.4" />
            <path d="M32 35H95C95 39.5 87 41.5 78 40L33 38Z" fill="#5CB0E6" stroke="#28334A" strokeWidth="2.2" />
          </g>
        )}
        {hatId === 'beret' && (
          <g>
            <path d="M33 34C31 20 48 12 66 14C81 16 88 24 85 34C72 31 46 31 33 34Z" fill="#C7B9F5" stroke="#28334A" strokeWidth="2.4" />
            <line x1="60" y1="13" x2="61" y2="9" stroke="#28334A" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {hatId === 'explorer' && (
          <g>
            <ellipse cx="60" cy="33" rx="34" ry="6.5" fill="#FFE18A" stroke="#28334A" strokeWidth="2.3" />
            <path d="M40 32C41 17 50 13 60 13C70 13 79 17 80 32H40Z" fill="#FFD0B5" stroke="#28334A" strokeWidth="2.3" />
            <path d="M41 28H79" stroke="#28334A" strokeWidth="3.2" />
          </g>
        )}
        {hatId === 'crown' && (
          <path
            d="M39 31L43 13L53 22.5L60 10L67 22.5L77 13L81 31H39Z"
            fill="#FFE18A"
            stroke="#28334A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        )}

        {/* Companion Mini-Pet */}
        {petId === 'owl' && (
          <g transform="translate(82, 74)">
            <circle cx="15" cy="18" r="12" fill="#83C9F4" stroke="#28334A" strokeWidth="2.2" />
            <circle cx="11" cy="15" r="3.6" fill="#FFF9F0" stroke="#28334A" strokeWidth="1.6" />
            <circle cx="19" cy="15" r="3.6" fill="#FFF9F0" stroke="#28334A" strokeWidth="1.6" />
            <circle cx="11" cy="15" r="1.5" fill="#28334A" />
            <circle cx="19" cy="15" r="1.5" fill="#28334A" />
            <path d="M13.5 18.5L15 21.5L16.5 18.5Z" fill="#FFE18A" stroke="#28334A" strokeWidth="1.2" />
          </g>
        )}
        {petId === 'cat' && (
          <g transform="translate(82, 74)">
            <path d="M6 12L9 4L14 9H18L23 4L26 12C27 22 23 29 16 29C9 29 5 22 6 12Z" fill="#FFE8D6" stroke="#28334A" strokeWidth="2.2" />
            <circle cx="12" cy="17" r="1.7" fill="#28334A" />
            <circle cx="20" cy="17" r="1.7" fill="#28334A" />
            <path d="M14.5 20L16 21.5L17.5 20" stroke="#28334A" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}
        {petId === 'fox' && (
          <g transform="translate(82, 74)">
            <path d="M5 12L9 3L14 9H18L23 3L27 12C27 22 22 29 16 29C10 29 5 22 5 12Z" fill="#FFA875" stroke="#28334A" strokeWidth="2.2" />
            <path d="M8 21C11 26 21 26 24 21L16 29Z" fill="#FFF9F0" />
            <circle cx="12" cy="17" r="1.7" fill="#28334A" />
            <circle cx="20" cy="17" r="1.7" fill="#28334A" />
            <circle cx="16" cy="21" r="1.8" fill="#28334A" />
          </g>
        )}
      </g>
    </svg>
  );
};
