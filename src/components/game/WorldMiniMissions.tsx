import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles, Volume2 } from 'lucide-react';
import {
  FAMILY_NODES,
  FillSentenceItem,
  WORLD3_MISSIONS,
  WORLD4_ORGANIZE_ITEMS,
  WORLD5_BLUEPRINTS,
} from '../../data/worlds';
import { PlayerSettings } from '../../types/game';
import { soundFX, speakEnglish } from '../../utils/audio';
import { CharacterAvatar } from '../art/CharacterAvatar';
import { VocabIllustration } from '../art/VocabIllustration';

// 1. World 1 & World 2 Fill-in-Sentence / Family Album Mini-Mission
interface FillMissionProps {
  title: string;
  subtitle: string;
  items: FillSentenceItem[];
  showFamilyTree?: boolean;
  settings: PlayerSettings;
  onAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onComplete: (earnedXp: number, earnedCoins: number) => void;
}

export const FillSentenceMission: React.FC<FillMissionProps> = ({
  title,
  subtitle,
  items,
  showFamilyTree = false,
  settings,
  onAttempt,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [activeFamilyNodeId, setActiveFamilyNodeId] = useState<string>(FAMILY_NODES[2].id);

  const current = items[idx];
  const activeNode = FAMILY_NODES.find((f) => f.id === activeFamilyNodeId) || FAMILY_NODES[0];

  const handleChoose = (opt: string) => {
    if (feedback?.ok) return;
    setSelected(opt);
    const ok = opt === current.answer;
    onAttempt(current.grammarCategory, ok);

    if (ok) {
      soundFX.playMatch(2);
      const full = `${current.promptBefore} ${opt} ${current.promptAfter}`.replace(/\s+\./g, '.').trim();
      setFeedback({ ok: true, text: `Correct! "${full}"` });
      if (settings.speechEnabled) speakEnglish(full, true, settings.speechRate);
    } else {
      soundFX.playMismatch();
      setFeedback({ ok: false, text: `Not quite — read the sentence carefully and try another word.` });
    }
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setSelected(null);
      setFeedback(null);
    } else {
      soundFX.playVictory();
      onComplete(items.length * 15, items.length * 5);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#28334A]/65">{subtitle}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#28334A]">{title}</h2>
      </div>

      {/* Interactive Family Tree explorer in World 2 */}
      {showFamilyTree && (
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-[#28334A]">
              Interactive Family Tree · Click a person to hear their story
            </h3>
            <button
              type="button"
              onClick={() => speakEnglish(activeNode.sentence, true, settings.speechRate)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF3EC] text-[#28334A] text-xs font-semibold cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              {activeNode.sentence}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {FAMILY_NODES.map((node) => {
              const isSelected = node.id === activeFamilyNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveFamilyNodeId(node.id);
                    speakEnglish(node.sentence, settings.speechEnabled, settings.speechRate);
                  }}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFF3EC] border-[#F5B593]'
                      : 'bg-[#FFF9F0] border-[#28334A]/10 hover:bg-[#FFF3EC]/50'
                  }`}
                >
                  <VocabIllustration iconKey={node.iconKey} size={42} className="shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#28334A] truncate">{node.relation}</p>
                    <p className="text-[11px] text-[#28334A]/65 truncate">
                      {node.name} · {node.pronoun}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sentence Card */}
      <div className="bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4 text-xs font-semibold text-[#28334A]/60">
          <span>Mission {idx + 1} of {items.length}</span>
          <span>{current.grammarCategory}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="p-3 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 shrink-0">
            <VocabIllustration iconKey={current.iconKey} size={88} />
          </div>

          <div className="flex-1 text-center sm:text-left">
            <p className="text-xl sm:text-2xl font-display font-bold text-[#28334A] leading-relaxed">
              {current.promptBefore}{' '}
              <span className="inline-block min-w-[96px] px-3 py-0.5 mx-1 rounded-lg border-2 border-dashed border-[#83C9F4] bg-[#EEF7FE] text-[#174A6E] text-center">
                {selected && feedback?.ok ? selected : '____'}
              </span>{' '}
              {current.promptAfter}
            </p>
            {settings.showSpanishHints && (
              <p className="text-sm text-[#28334A]/60 mt-1.5">{current.translation}</p>
            )}

            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 mt-5">
              {current.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChoose(opt)}
                  disabled={!!feedback?.ok}
                  className={`px-5 py-2.5 rounded-xl border-2 font-semibold text-base transition-transform active:scale-95 cursor-pointer ${
                    selected === opt && feedback?.ok
                      ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]'
                      : selected === opt && feedback && !feedback.ok
                      ? 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
                      : 'bg-[#FFF9F0] border-[#28334A]/15 hover:border-[#28334A]/40 text-[#28334A]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-5 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 ${
              feedback.ok
                ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]'
                : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              {feedback.text}
            </span>
            {feedback.ok && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#28334A] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                {idx + 1 < items.length ? 'Next' : 'Finish Mission'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// 2. World 3 Mini-Mission: Downtown City Guide
interface CityGuideProps {
  settings: PlayerSettings;
  onAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onComplete: (earnedXp: number, earnedCoins: number) => void;
}

export const CityGuideMission: React.FC<CityGuideProps> = ({ settings, onAttempt, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const current = WORLD3_MISSIONS[idx];

  const handleSelectPlace = (place: string) => {
    if (solved) return;
    const ok = place === current.correctPlace;
    onAttempt('Places & Prepositions (at/to + place)', ok);

    if (ok) {
      soundFX.playMatch(2);
      setSolved(true);
      setMessage(`Great guide work! "${current.targetSentence}"`);
      if (settings.speechEnabled) speakEnglish(current.targetSentence, true, settings.speechRate);
    } else {
      soundFX.playMismatch();
      setMessage(`Hmm, ${place} doesn’t match their clue. Try another building!`);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <p className="text-xs font-semibold text-[#28334A]/65">Downtown Mini-Mission · {idx + 1} / {WORLD3_MISSIONS.length}</p>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#28334A] mb-5">Guide Neighbors to the Right Place</h2>

      <div className="bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-[#28334A]/10">
          <VocabIllustration iconKey={current.iconKey} size={86} />
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-semibold text-[#28334A]/60">{current.characterName} says:</p>
            <p className="text-xl font-display font-bold text-[#28334A] mt-1">“{current.clue}”</p>
            <button
              type="button"
              onClick={() => speakEnglish(current.clue, true, settings.speechRate)}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A6E] hover:underline cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Listen to clue
            </button>
          </div>
        </div>

        <p className="text-sm font-semibold text-[#28334A]/70 mt-5 mb-3">
          Where should {current.characterName} go?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {current.options.map((place) => {
            const iconMap: Record<string, string> = {
              Hospital: 'hospital',
              Bakery: 'bakery',
              Park: 'park',
              Library: 'library',
              'Police station': 'police_station',
              Bank: 'bank',
              Supermarket: 'supermarket',
              Pharmacy: 'pharmacy',
              School: 'school',
              Restaurant: 'restaurant',
            };
            const isChosenCorrect = solved && place === current.correctPlace;
            return (
              <button
                key={place}
                type="button"
                onClick={() => handleSelectPlace(place)}
                disabled={solved}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                  isChosenCorrect
                    ? 'bg-[#E9F9F2] border-[#6FD4AC]'
                    : 'bg-[#FFF9F0] border-[#28334A]/12 hover:border-[#FFE18A]'
                }`}
              >
                <VocabIllustration iconKey={iconMap[place] || 'hospital'} size={64} />
                <span className="font-display font-bold text-[#28334A] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#28334A]/60" />
                  {place}
                </span>
              </button>
            );
          })}
        </div>

        {message && (
          <div
            className={`mt-5 px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 ${
              solved ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]' : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
            }`}
          >
            <span>{message}</span>
            {solved && (
              <button
                type="button"
                onClick={() => {
                  if (idx + 1 < WORLD3_MISSIONS.length) {
                    setIdx(idx + 1);
                    setSolved(false);
                    setMessage(null);
                  } else {
                    soundFX.playVictory();
                    onComplete(WORLD3_MISSIONS.length * 15, WORLD3_MISSIONS.length * 5);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#28334A] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                {idx + 1 < WORLD3_MISSIONS.length ? 'Next Neighbor' : 'Complete Downtown'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// 3. World 4 Mini-Mission: Home Explorer Room Organizer
interface HomeDecoratorProps {
  settings: PlayerSettings;
  onAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onComplete: (earnedXp: number, earnedCoins: number) => void;
}

export const HomeDecoratorMission: React.FC<HomeDecoratorProps> = ({ settings, onAttempt, onComplete }) => {
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string>(WORLD4_ORGANIZE_ITEMS[0].id);
  const [feedback, setFeedback] = useState<string>('Select an object below, then click or drag it into the right room!');

  const remainingItems = WORLD4_ORGANIZE_ITEMS.filter((item) => !placedIds.includes(item.id));
  const activeItem = WORLD4_ORGANIZE_ITEMS.find((i) => i.id === selectedItemId) || remainingItems[0];

  const rooms: { id: 'bedroom' | 'kitchen' | 'bathroom' | 'living_room'; label: string; color: string }[] = [
    { id: 'bedroom', label: 'Bedroom', color: '#EEF7FE' },
    { id: 'kitchen', label: 'Kitchen', color: '#FFF9E6' },
    { id: 'bathroom', label: 'Bathroom', color: '#ECFBF5' },
    { id: 'living_room', label: 'Living Room', color: '#FFF3EC' },
  ];

  const handlePlaceInRoom = (roomId: 'bedroom' | 'kitchen' | 'bathroom' | 'living_room', itemIdOverride?: string) => {
    const targetId = itemIdOverride || activeItem?.id;
    const item = WORLD4_ORGANIZE_ITEMS.find((i) => i.id === targetId);
    if (!item || placedIds.includes(item.id)) return;

    const ok = item.correctRoom === roomId;
    onAttempt('There is + object + in + room', ok);

    if (ok) {
      soundFX.playMatch(2);
      const nextPlaced = [...placedIds, item.id];
      setPlacedIds(nextPlaced);
      setFeedback(`Awesome! "${item.sentence}"`);
      if (settings.speechEnabled) speakEnglish(item.sentence, true, settings.speechRate);

      const nextRemaining = WORLD4_ORGANIZE_ITEMS.filter((i) => !nextPlaced.includes(i.id));
      if (nextRemaining.length > 0) {
        setSelectedItemId(nextRemaining[0].id);
      }
    } else {
      soundFX.playMismatch();
      setFeedback(`A ${item.objectWord.toLowerCase()} usually goes in a different room. Try again!`);
    }
  };

  const allPlaced = remainingItems.length === 0;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold text-[#28334A]/65">Home Explorer Mini-Mission</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#28334A]">Organize & Decorate the House</h2>
        </div>
        <span className="font-mono-num text-sm font-bold px-3.5 py-1.5 rounded-xl bg-white border border-[#28334A]/12">
          Placed {placedIds.length}/{WORLD4_ORGANIZE_ITEMS.length}
        </span>
      </div>

      <div className="mb-4 px-4 py-3 rounded-xl bg-white border border-[#28334A]/12 text-sm font-medium text-[#28334A] flex items-center justify-between gap-3">
        <span>{feedback}</span>
        {allPlaced && (
          <button
            type="button"
            onClick={() => {
              soundFX.playVictory();
              onComplete(WORLD4_ORGANIZE_ITEMS.length * 12, WORLD4_ORGANIZE_ITEMS.length * 4);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-semibold cursor-pointer shrink-0"
          >
            Finish Decorating
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 4 Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {rooms.map((room) => {
          const itemsInRoom = WORLD4_ORGANIZE_ITEMS.filter((i) => i.correctRoom === room.id && placedIds.includes(i.id));
          return (
            <div
              key={room.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const draggedId = e.dataTransfer.getData('text/plain');
                handlePlaceInRoom(room.id, draggedId || undefined);
              }}
              onClick={() => !allPlaced && handlePlaceInRoom(room.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !allPlaced) {
                  e.preventDefault();
                  handlePlaceInRoom(room.id);
                }
              }}
              style={{ backgroundColor: room.color }}
              className="min-h-[148px] rounded-2xl border-2 border-[#28334A]/15 p-4 flex flex-col justify-between hover:border-[#28334A]/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-lg text-[#28334A]">{room.label}</span>
                <span className="text-xs text-[#28334A]/60 font-medium">Drop or click to place</span>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-3">
                {itemsInRoom.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-[#6FD4AC] px-2.5 py-1.5 flex items-center gap-2 shadow-xs"
                  >
                    <VocabIllustration iconKey={item.iconKey} size={34} />
                    <span className="text-xs font-bold text-[#14533C]">{item.objectWord}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tray of objects to place */}
      {!allPlaced && (
        <div className="bg-white rounded-2xl border border-[#28334A]/12 p-4 shadow-sm">
          <p className="text-xs font-semibold text-[#28334A]/65 mb-3">
            Objects to place (select or drag one into a room):
          </p>
          <div className="flex flex-wrap gap-3">
            {remainingItems.map((item) => {
              const isSelected = activeItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedItemId(item.id);
                  }}
                  onClick={() => {
                    setSelectedItemId(item.id);
                    if (settings.speechEnabled) speakEnglish(item.objectWord, true, settings.speechRate);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl border-2 flex items-center gap-2.5 transition-transform cursor-pointer ${
                    isSelected
                      ? 'bg-[#ECFBF5] border-[#0F766E] -translate-y-0.5 shadow-sm'
                      : 'bg-[#FFF9F0] border-[#28334A]/12 hover:border-[#28334A]/30'
                  }`}
                >
                  <VocabIllustration iconKey={item.iconKey} size={40} />
                  <span className="font-semibold text-sm text-[#28334A]">{item.objectWord}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// 4. World 5 Mini-Mission: Character Lab Blueprint Builder
interface CharacterLabProps {
  settings: PlayerSettings;
  onAttempt: (grammarCategory: string, isCorrect: boolean) => void;
  onComplete: (earnedXp: number, earnedCoins: number) => void;
}

export const CharacterCreatorMission: React.FC<CharacterLabProps> = ({ settings, onAttempt, onComplete }) => {
  const [bpIdx, setBpIdx] = useState(0);
  const target = WORLD5_BLUEPRINTS[bpIdx];

  const [height, setHeight] = useState<'tall' | 'short'>('tall');
  const [hairStyle, setHairStyle] = useState<'curly' | 'straight'>('straight');
  const [hairLength, setHairLength] = useState<'long' | 'short'>('short');
  const [eyeColor, setEyeColor] = useState<'brown' | 'blue'>('brown');
  const [glasses, setGlasses] = useState<boolean>(false);
  const [beard, setBeard] = useState<boolean>(false);
  const [resultMsg, setResultMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const avatarHair = hairStyle === 'curly' ? 'curly' : hairLength === 'long' ? 'long' : 'short';

  const handleVerify = () => {
    const mismatches: string[] = [];
    if (height !== target.targetHeight) mismatches.push(`Height (${target.targetHeight})`);
    if (hairStyle !== target.targetHairStyle) mismatches.push(`Hair type (${target.targetHairStyle})`);
    if (hairLength !== target.targetHairLength) mismatches.push(`Hair length (${target.targetHairLength})`);
    if (eyeColor !== target.targetEyeColor) mismatches.push(`Eye color (${target.targetEyeColor})`);
    if (glasses !== target.targetGlasses) mismatches.push(target.targetGlasses ? 'Needs glasses' : 'No glasses');
    if (beard !== target.targetBeard) mismatches.push(target.targetBeard ? 'Needs a beard' : 'No beard');

    const ok = mismatches.length === 0;
    onAttempt('is vs has vs wears (Appearance)', ok);

    if (ok) {
      soundFX.playMatch(2);
      setResultMsg({ ok: true, text: `Perfect match! You created ${target.characterName} accurately.` });
      if (settings.speechEnabled) speakEnglish(target.descriptionLines.join(' '), true, settings.speechRate);
    } else {
      soundFX.playMismatch();
      setResultMsg({ ok: false, text: `Check these clues: ${mismatches.join(', ')}.` });
    }
  };

  const handleNext = () => {
    if (bpIdx + 1 < WORLD5_BLUEPRINTS.length) {
      setBpIdx(bpIdx + 1);
      setResultMsg(null);
    } else {
      soundFX.playVictory();
      onComplete(WORLD5_BLUEPRINTS.length * 25, WORLD5_BLUEPRINTS.length * 10);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <p className="text-xs font-semibold text-[#28334A]/65">Character Lab Mini-Mission · {bpIdx + 1} / {WORLD5_BLUEPRINTS.length}</p>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#28334A] mb-5">
        Build {target.characterName} from the English Clues
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white rounded-2xl border border-[#28334A]/12 p-6 shadow-sm">
        {/* Live Preview & Description */}
        <div className="md:col-span-5 flex flex-col items-center text-center bg-[#F4F1FE] rounded-2xl p-5 border border-[#C7B9F5]">
          <div className={`transition-transform ${height === 'tall' ? 'scale-105' : 'scale-90'}`}>
            <CharacterAvatar
              size={140}
              config={{
                skinTone: bpIdx === 0 ? '#E8B896' : '#F1C6A7',
                hairStyle: avatarHair,
                hairColor: bpIdx === 0 ? '#3B2F2F' : '#5C3A21',
                outfitColor: bpIdx === 0 ? '#C7B9F5' : '#83C9F4',
                glassesId: glasses ? 'round' : 'none',
                eyeColor: eyeColor === 'brown' ? '#5C3A21' : '#2563EB',
                beard,
              }}
            />
          </div>
          <span className="mt-2 text-xs font-bold text-[#432B7A]">
            {height === 'tall' ? 'Tall' : 'Short'} · {hairLength} {hairStyle} hair
          </span>

          <div className="w-full mt-4 pt-4 border-t border-[#C7B9F5]/70 text-left space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#432B7A]">Clue Sheet:</p>
              <button
                type="button"
                onClick={() => speakEnglish(target.descriptionLines.join(' '), true, settings.speechRate)}
                className="text-xs font-semibold text-[#432B7A] inline-flex items-center gap-1 cursor-pointer hover:underline"
              >
                <Volume2 className="w-3.5 h-3.5" /> Read clues
              </button>
            </div>
            {target.descriptionLines.map((line) => (
              <p key={line} className="text-sm font-medium text-[#28334A]">
                • {line}
              </p>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="md:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-bold text-[#28334A]/65 mb-1.5">Height (He/She is...)</p>
            <div className="flex gap-2">
              {(['tall', 'short'] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHeight(h)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold capitalize cursor-pointer ${
                    height === h ? 'bg-[#28334A] text-white border-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-1.5">Hair Type (has...)</p>
              <div className="flex gap-2">
                {(['curly', 'straight'] as const).map((hs) => (
                  <button
                    key={hs}
                    type="button"
                    onClick={() => setHairStyle(hs)}
                    className={`px-3 py-2 rounded-xl border text-sm font-semibold capitalize cursor-pointer ${
                      hairStyle === hs ? 'bg-[#28334A] text-white border-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
                    }`}
                  >
                    {hs}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#28334A]/65 mb-1.5">Hair Length (has...)</p>
              <div className="flex gap-2">
                {(['long', 'short'] as const).map((hl) => (
                  <button
                    key={hl}
                    type="button"
                    onClick={() => setHairLength(hl)}
                    className={`px-3 py-2 rounded-xl border text-sm font-semibold capitalize cursor-pointer ${
                      hairLength === hl ? 'bg-[#28334A] text-white border-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
                    }`}
                  >
                    {hl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#28334A]/65 mb-1.5">Eyes (has...)</p>
            <div className="flex gap-2">
              {(['brown', 'blue'] as const).map((ec) => (
                <button
                  key={ec}
                  type="button"
                  onClick={() => setEyeColor(ec)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold capitalize cursor-pointer ${
                    eyeColor === ec ? 'bg-[#28334A] text-white border-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
                  }`}
                >
                  {ec} eyes
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setGlasses(!glasses)}
              className={`px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${
                glasses ? 'bg-[#C7B9F5] border-[#28334A] text-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
              }`}
            >
              {glasses ? 'Wears Glasses ✓' : 'No Glasses'}
            </button>
            <button
              type="button"
              onClick={() => setBeard(!beard)}
              className={`px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${
                beard ? 'bg-[#FFD0B5] border-[#28334A] text-[#28334A]' : 'bg-[#FFF9F0] border-[#28334A]/15'
              }`}
            >
              {beard ? 'Has Beard ✓' : 'No Beard'}
            </button>
          </div>

          {resultMsg && (
            <div
              className={`px-4 py-3 rounded-xl border text-sm font-medium ${
                resultMsg.ok ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]' : 'bg-[#FFF1F2] border-[#FDA4AF] text-[#881337]'
              }`}
            >
              {resultMsg.text}
            </div>
          )}

          <div className="pt-2 flex justify-end">
            {!resultMsg?.ok ? (
              <button
                type="button"
                onClick={handleVerify}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#28334A] text-white text-sm font-semibold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Check Character
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
              >
                {bpIdx + 1 < WORLD5_BLUEPRINTS.length ? 'Next Blueprint' : 'Complete Character Lab'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
