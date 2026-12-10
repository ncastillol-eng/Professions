import React from 'react';
import { ArrowLeft, Check, Coins, ShoppingBag } from 'lucide-react';
import { SHOP_ITEMS } from '../../data/curriculum';
import { AvatarConfig, GameSaveState, ShopItem } from '../../types/game';
import { soundFX } from '../../utils/audio';
import { CharacterAvatar } from '../art/CharacterAvatar';

interface AvatarShopProps {
  saveState: GameSaveState;
  onUpdateProfile: (name: string, avatar: AvatarConfig) => void;
  onBuyItem: (item: ShopItem) => void;
  onBack: () => void;
}

const SKIN_TONES = ['#F8D9C2', '#F1C6A7', '#E8B896', '#D49A73', '#A56C4C', '#7A4B31'];
const HAIR_COLORS = ['#1E2430', '#3B2F2F', '#6D4C41', '#D4A857', '#B45309', '#CBD5E1'];
const OUTFIT_COLORS = ['#83C9F4', '#A8E6CF', '#C7B9F5', '#FFD0B5', '#FFE18A', '#5E81AC'];
const HAIR_STYLES: AvatarConfig['hairStyle'][] = ['short', 'curly', 'long', 'bob', 'bun', 'spiky'];

export const AvatarShop: React.FC<AvatarShopProps> = ({
  saveState,
  onUpdateProfile,
  onBuyItem,
  onBack,
}) => {
  const { avatar, coins, unlockedShopItems, playerName } = saveState;

  const isEquipped = (item: ShopItem): boolean => {
    if (item.category === 'glasses') return avatar.glassesId === item.value;
    if (item.category === 'hat') return avatar.hatId === item.value;
    if (item.category === 'scarf') return avatar.scarfId === item.value;
    if (item.category === 'pet') return avatar.petId === item.value;
    return false;
  };

  const toggleEquip = (item: ShopItem) => {
    soundFX.playFlip();
    const currentlyEquipped = isEquipped(item);
    const next: AvatarConfig = { ...avatar };
    if (item.category === 'glasses') next.glassesId = currentlyEquipped ? 'none' : (item.value as AvatarConfig['glassesId']);
    if (item.category === 'hat') next.hatId = currentlyEquipped ? 'none' : (item.value as AvatarConfig['hatId']);
    if (item.category === 'scarf') next.scarfId = currentlyEquipped ? 'none' : (item.value as AvatarConfig['scarfId']);
    if (item.category === 'pet') next.petId = currentlyEquipped ? 'none' : (item.value as AvatarConfig['petId']);
    onUpdateProfile(playerName, next);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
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
                Avatar Studio & Wardrobe
              </h1>
              <p className="text-xs sm:text-sm text-[#28334A]/65">
                Customize your look and spend earned study coins on accessories
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFE18A] border border-[#28334A]/15 font-mono-num font-bold text-[#28334A]">
            <Coins className="w-4 h-4" />
            {coins} Coins
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Live Avatar & Base Appearance */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#28334A]/12 p-6 shadow-sm space-y-5">
            <div className="flex flex-col items-center text-center bg-[#FFF9F0] rounded-2xl p-6 border border-[#28334A]/10">
              <CharacterAvatar config={avatar} size={148} />
              <input
                type="text"
                value={playerName}
                maxLength={20}
                onChange={(e) => onUpdateProfile(e.target.value, avatar)}
                aria-label="Explorer name"
                className="mt-4 px-4 py-2 rounded-xl border border-[#28334A]/15 bg-white text-center font-display font-bold text-lg text-[#28334A] focus:outline-2 focus:outline-[#83C9F4]"
              />
              <p className="text-xs text-[#28334A]/60 mt-1">Level {saveState.level} Explorer</p>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Skin Tone</p>
              <div className="flex flex-wrap gap-2">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => onUpdateProfile(playerName, { ...avatar, skinTone: tone })}
                    aria-label={`Skin tone ${tone}`}
                    style={{ backgroundColor: tone }}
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
                    onClick={() => onUpdateProfile(playerName, { ...avatar, hairStyle: hs })}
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
                    onClick={() => onUpdateProfile(playerName, { ...avatar, hairColor: hc })}
                    aria-label={`Hair color ${hc}`}
                    style={{ backgroundColor: hc }}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      avatar.hairColor === hc ? 'border-[#28334A] scale-110' : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-2">Outfit Color</p>
              <div className="flex flex-wrap gap-2">
                {OUTFIT_COLORS.map((oc) => (
                  <button
                    key={oc}
                    type="button"
                    onClick={() => onUpdateProfile(playerName, { ...avatar, outfitColor: oc })}
                    aria-label={`Outfit color ${oc}`}
                    style={{ backgroundColor: oc }}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      avatar.outfitColor === oc ? 'border-[#28334A] scale-110' : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Unlockable Accessories & Companions */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#28334A]/12 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="w-5 h-5 text-[#28334A]" />
              <h2 className="text-xl font-display font-bold text-[#28334A]">
                Accessories, Hats & Study Companions
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SHOP_ITEMS.map((item) => {
                const owned = unlockedShopItems.includes(item.id);
                const equipped = isEquipped(item);
                const canAfford = coins >= item.cost;

                const previewAvatar: AvatarConfig = {
                  ...avatar,
                  glassesId: item.category === 'glasses' ? (item.value as AvatarConfig['glassesId']) : 'none',
                  hatId: item.category === 'hat' ? (item.value as AvatarConfig['hatId']) : 'none',
                  scarfId: item.category === 'scarf' ? (item.value as AvatarConfig['scarfId']) : 'none',
                  petId: item.category === 'pet' ? (item.value as AvatarConfig['petId']) : 'none',
                };

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border-2 flex items-center gap-3.5 transition-colors ${
                      equipped
                        ? 'bg-[#E9F9F2] border-[#6FD4AC]'
                        : 'bg-[#FFF9F0] border-[#28334A]/10'
                    }`}
                  >
                    <CharacterAvatar config={previewAvatar} size={64} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm text-[#28334A] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#28334A]/65 line-clamp-2 mt-0.5">
                        {item.description}
                      </p>

                      <div className="mt-2.5">
                        {owned ? (
                          <button
                            type="button"
                            onClick={() => toggleEquip(item)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                              equipped
                                ? 'bg-[#0F766E] text-white'
                                : 'bg-white border border-[#28334A]/20 text-[#28334A]'
                            }`}
                          >
                            {equipped && <Check className="w-3.5 h-3.5" />}
                            {equipped ? 'Equipped' : 'Equip'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => {
                              soundFX.playCoin();
                              onBuyItem(item);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFE18A] hover:bg-[#FAD66B] text-[#28334A] text-xs font-bold border border-[#28334A]/15 disabled:opacity-45 cursor-pointer"
                          >
                            <Coins className="w-3.5 h-3.5" />
                            Unlock · {item.cost}
                          </button>
                        )}
                      </div>
                    </div>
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
