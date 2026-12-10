import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AvatarConfig } from '../../types/game';
import { soundFX } from '../../utils/audio';
import { CharacterAvatar } from '../art/CharacterAvatar';

interface AvatarSetupScreenProps {
  initialName: string;
  initialAvatar: AvatarConfig;
  onConfirm: (name: string, avatar: AvatarConfig) => void;
}

const SKIN_TONES = ['#F8D9C2', '#F1C6A7', '#E8B896', '#D49A73', '#A56C4C', '#7A4B31'];
const HAIR_STYLES: AvatarConfig['hairStyle'][] = ['short', 'curly', 'long', 'bob', 'bun', 'spiky'];
const HAIR_COLORS = ['#1E2430', '#3B2F2F', '#6D4C41', '#D4A857', '#B45309'];
const OUTFIT_COLORS = ['#83C9F4', '#A8E6CF', '#C7B9F5', '#FFD0B5', '#FFE18A'];

export const AvatarSetupScreen: React.FC<AvatarSetupScreenProps> = ({
  initialName,
  initialAvatar,
  onConfirm,
}) => {
  const [name, setName] = useState(initialName === 'Alex' ? '' : initialName);
  const [avatar, setAvatar] = useState<AvatarConfig>(initialAvatar);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playMatch(2);
    onConfirm(name.trim() || 'Alex', avatar);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center p-4 sm:p-8">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl w-full bg-white rounded-3xl border border-[#28334A]/15 p-6 sm:p-8 shadow-sm"
      >
        <div className="text-center mb-6">
          <p className="text-xs font-bold text-[#0F766E]">Welcome to English World</p>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#28334A] mt-1">
            Create Your Explorer
          </h1>
          <p className="text-sm text-[#28334A]/65 mt-1">
            Choose your name and style before entering Career City
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center bg-[#FFF9F0] rounded-2xl p-6 border border-[#28334A]/10">
            <CharacterAvatar config={avatar} size={156} />
            <div className="w-full mt-4">
              <label htmlFor="player-name-input" className="block text-xs font-bold text-[#28334A]/65 mb-1">
                Explorer Name
              </label>
              <input
                id="player-name-input"
                type="text"
                value={name}
                maxLength={20}
                placeholder="Type your name (e.g. Sofia)"
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#28334A]/20 bg-white font-display font-bold text-[#28334A] focus:outline-2 focus:outline-[#83C9F4]"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Skin Tone</p>
              <div className="flex flex-wrap gap-2">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setAvatar({ ...avatar, skinTone: tone })}
                    style={{ backgroundColor: tone }}
                    aria-label={`Select skin tone ${tone}`}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      avatar.skinTone === tone ? 'border-[#28334A] scale-110' : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Hair Style</p>
              <div className="flex flex-wrap gap-2">
                {HAIR_STYLES.map((hs) => (
                  <button
                    key={hs}
                    type="button"
                    onClick={() => setAvatar({ ...avatar, hairStyle: hs })}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold capitalize cursor-pointer ${
                      avatar.hairStyle === hs
                        ? 'bg-[#28334A] text-white border-[#28334A]'
                        : 'bg-[#FFF9F0] border-[#28334A]/15 text-[#28334A]'
                    }`}
                  >
                    {hs}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Hair Color</p>
              <div className="flex flex-wrap gap-2">
                {HAIR_COLORS.map((hc) => (
                  <button
                    key={hc}
                    type="button"
                    onClick={() => setAvatar({ ...avatar, hairColor: hc })}
                    style={{ backgroundColor: hc }}
                    aria-label={`Select hair color ${hc}`}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      avatar.hairColor === hc ? 'border-[#28334A] scale-110' : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Jacket Color</p>
              <div className="flex flex-wrap gap-2">
                {OUTFIT_COLORS.map((oc) => (
                  <button
                    key={oc}
                    type="button"
                    onClick={() => setAvatar({ ...avatar, outfitColor: oc })}
                    style={{ backgroundColor: oc }}
                    aria-label={`Select outfit color ${oc}`}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      avatar.outfitColor === oc ? 'border-[#28334A] scale-110' : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#28334A] hover:bg-[#1E2738] text-white font-display font-bold text-sm shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FFE18A]" />
                Enter English World
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
