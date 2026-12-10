import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lightbulb, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { GrammarRole, MemoryCardData, PlayerSettings, VocabItem, WorldId } from '../../types/game';
import { soundFX, speakEnglish } from '../../utils/audio';
import { CardBackArt } from '../art/CardBackArt';
import { VocabIllustration } from '../art/VocabIllustration';

export type MemoryMatchMode =
  | 'image_word'
  | 'word_tool'
  | 'word_activity'
  | 'place_profession'
  | 'object_room'
  | 'trait_example'
  | 'grammar_connect';

export interface CustomConnectionItem {
  id: string;
  leftText: string;
  rightText: string;
  fullSentence: string;
  leftRole?: GrammarRole;
  rightRole?: GrammarRole;
}

interface MemoryRoundProps {
  worldId: WorldId;
  roundTitle: string;
  roundSubtitle: string;
  mode: MemoryMatchMode;
  items?: VocabItem[];
  connectionItems?: CustomConnectionItem[];
  hideGrammarColors?: boolean;
  settings: PlayerSettings;
  onWordAttempt: (wordId: string, isCorrect: boolean, isRecognition?: boolean) => void;
  onRoundComplete: (stats: { attempts: number; matches: number; accuracy: number; maxCombo: number; earnedXp: number; earnedCoins: number }) => void;
}

function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getGrammarBadgeStyle(role?: GrammarRole, hideColors = false): string {
  if (hideColors || !role || role === 'neutral') {
    return 'bg-[#FFF9F0] border-[#E5DEC9] text-[#28334A]';
  }
  switch (role) {
    case 'subject':
      return 'bg-[#E6F4FD] border-[#83C9F4] text-[#174A6E]';
    case 'verb':
      return 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]';
    case 'complement':
      return 'bg-[#FFF1E6] border-[#FFB380] text-[#7A340B]';
    case 'adjective':
      return 'bg-[#F3EEFE] border-[#C7B9F5] text-[#432B7A]';
    default:
      return 'bg-[#FFF9F0] border-[#E5DEC9] text-[#28334A]';
  }
}

export const MemoryRound: React.FC<MemoryRoundProps> = ({
  worldId,
  roundTitle,
  roundSubtitle,
  mode,
  items = [],
  connectionItems = [],
  hideGrammarColors = false,
  settings,
  onWordAttempt,
  onRoundComplete,
}) => {
  const buildDeck = (): MemoryCardData[] => {
    const cards: MemoryCardData[] = [];

    if (mode === 'grammar_connect') {
      connectionItems.forEach((conn) => {
        cards.push({
          uid: `${conn.id}_L`,
          pairId: conn.id,
          wordId: conn.id,
          cardType: 'role_part',
          primaryText: conn.leftText,
          secondaryText: hideGrammarColors ? undefined : 'Subject',
          speechText: conn.leftText,
          grammarRole: conn.leftRole || 'subject',
          isMatched: false,
          isFlipped: false,
        });
        cards.push({
          uid: `${conn.id}_R`,
          pairId: conn.id,
          wordId: conn.id,
          cardType: 'role_part',
          primaryText: conn.rightText,
          secondaryText: hideGrammarColors ? undefined : 'Verb + Complement',
          speechText: conn.fullSentence,
          grammarRole: conn.rightRole || 'verb',
          isMatched: false,
          isFlipped: false,
        });
      });
      return shuffleArray(cards);
    }

    items.forEach((item) => {
      // Card A
      if (mode === 'image_word' || mode === 'trait_example') {
        cards.push({
          uid: `${item.id}_img`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'image',
          primaryText: '',
          iconKey: item.iconKey,
          speechText: item.word,
          isMatched: false,
          isFlipped: false,
        });
      } else {
        cards.push({
          uid: `${item.id}_word_a`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'word',
          primaryText: item.word,
          secondaryText: settings.showSpanishHints ? item.spanish : undefined,
          iconKey: item.iconKey,
          speechText: item.word,
          isMatched: false,
          isFlipped: false,
        });
      }

      // Card B
      if (mode === 'image_word') {
        cards.push({
          uid: `${item.id}_word`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'word',
          primaryText: item.word,
          secondaryText: settings.showSpanishHints ? item.spanish : undefined,
          speechText: item.word,
          isMatched: false,
          isFlipped: false,
        });
      } else if (mode === 'word_tool') {
        cards.push({
          uid: `${item.id}_tool`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'tool',
          primaryText: item.toolWord || item.word,
          secondaryText: settings.showSpanishHints ? item.toolSpanish : undefined,
          iconKey: `tool_${item.id}`,
          speechText: item.toolWord || item.word,
          isMatched: false,
          isFlipped: false,
        });
      } else if (mode === 'word_activity') {
        cards.push({
          uid: `${item.id}_act`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'activity',
          primaryText: item.activityPhrase || item.exampleSentence,
          speechText: `${item.word} ${item.activityPhrase || ''}`,
          isMatched: false,
          isFlipped: false,
        });
      } else if (mode === 'place_profession') {
        cards.push({
          uid: `${item.id}_place`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'activity',
          primaryText: item.relatedPlace ? `${item.relatedPlace}` : item.activityPhrase || '',
          secondaryText: item.activityPhrase,
          speechText: item.exampleSentence,
          isMatched: false,
          isFlipped: false,
        });
      } else if (mode === 'object_room') {
        const roomLabel =
          item.room === 'bedroom'
            ? 'In the bedroom'
            : item.room === 'kitchen'
            ? 'In the kitchen'
            : item.room === 'bathroom'
            ? 'In the bathroom'
            : 'In the living room';
        cards.push({
          uid: `${item.id}_room`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'activity',
          primaryText: roomLabel,
          secondaryText: item.functionPhrase,
          speechText: item.exampleSentence,
          isMatched: false,
          isFlipped: false,
        });
      } else if (mode === 'trait_example') {
        cards.push({
          uid: `${item.id}_trait`,
          pairId: item.id,
          wordId: item.id,
          cardType: 'sentence',
          primaryText: item.word,
          secondaryText: item.exampleSentence,
          speechText: item.exampleSentence,
          isMatched: false,
          isFlipped: false,
        });
      }
    });

    return shuffleArray(cards);
  };

  const [cards, setCards] = useState<MemoryCardData[]>(() => buildDeck());
  const [selectedUids, setSelectedUids] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);
  const [hintPairId, setHintPairId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<{ type: 'match' | 'support' | 'hint'; text: string } | null>(null);
  const [adaptiveEaseActive, setAdaptiveEaseActive] = useState(false);
  const completedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const totalPairs = useMemo(() => cards.length / 2, [cards.length]);
  const matchedPairs = useMemo(() => cards.filter((c) => c.isMatched).length / 2, [cards]);

  useEffect(() => {
    completedRef.current = false;
    setCards(buildDeck());
    setSelectedUids([]);
    setIsChecking(false);
    setAttempts(0);
    setCombo(0);
    setMaxCombo(0);
    setConsecutiveErrors(0);
    setHintPairId(null);
    setFeedbackBanner(null);
    setAdaptiveEaseActive(false);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worldId, roundTitle, mode, items.length, connectionItems.length, hideGrammarColors]);

  useEffect(() => {
    if (totalPairs > 0 && matchedPairs === totalPairs && !completedRef.current) {
      completedRef.current = true;
      const accuracy = attempts > 0 ? Math.min(100, Math.round((totalPairs / attempts) * 100)) : 100;
      const earnedXp = totalPairs * 14 + maxCombo * 5;
      const earnedCoins = totalPairs * 4 + (accuracy >= 80 ? 8 : 3);
      soundFX.playVictory();
      timerRef.current = window.setTimeout(() => {
        onRoundComplete({
          attempts,
          matches: totalPairs,
          accuracy,
          maxCombo,
          earnedXp,
          earnedCoins,
        });
      }, 650);
    }
  }, [matchedPairs, totalPairs, attempts, maxCombo, onRoundComplete]);

  const handleCardClick = (clicked: MemoryCardData) => {
    // Strict lock prevents selecting a 3rd card while validating or clicking already flipped/matched
    if (isChecking || clicked.isFlipped || clicked.isMatched) return;

    soundFX.playFlip();
    if (settings.speechEnabled && (adaptiveEaseActive || clicked.cardType !== 'image')) {
      speakEnglish(clicked.speechText, true, settings.speechRate);
    }

    const updatedCards = cards.map((c) =>
      c.uid === clicked.uid ? { ...c, isFlipped: true } : c
    );
    setCards(updatedCards);

    const nextSelected = [...selectedUids, clicked.uid];
    setSelectedUids(nextSelected);

    if (nextSelected.length === 2) {
      setIsChecking(true);
      setAttempts((a) => a + 1);
      setHintPairId(null);

      const firstCard = updatedCards.find((c) => c.uid === nextSelected[0])!;
      const secondCard = updatedCards.find((c) => c.uid === nextSelected[1])!;
      const isMatch = firstCard.pairId === secondCard.pairId;

      if (isMatch) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        setConsecutiveErrors(0);
        soundFX.playMatch(nextCombo);

        if (mode !== 'grammar_connect') {
          onWordAttempt(firstCard.wordId, true, true);
        }

        const matchedText =
          mode === 'grammar_connect'
            ? secondCard.speechText
            : items.find((i) => i.id === firstCard.wordId)?.exampleSentence || firstCard.speechText;

        setFeedbackBanner({
          type: 'match',
          text: nextCombo >= 2 ? `Combo x${nextCombo}! "${matchedText}"` : `Great match! "${matchedText}"`,
        });

        if (settings.speechEnabled) {
          speakEnglish(matchedText, true, settings.speechRate);
        }

        timerRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === firstCard.uid || c.uid === secondCard.uid
                ? { ...c, isMatched: true }
                : c
            )
          );
          setSelectedUids([]);
          setIsChecking(false);
        }, 320);
      } else {
        const nextErrors = consecutiveErrors + 1;
        setCombo(0);
        setConsecutiveErrors(nextErrors);
        soundFX.playMismatch();

        if (mode !== 'grammar_connect') {
          onWordAttempt(firstCard.wordId, false, true);
        }

        if (nextErrors >= 3) {
          setAdaptiveEaseActive(true);
          setFeedbackBanner({
            type: 'support',
            text: 'Adaptive Helper active: audio speaks each card and a hint pair is ready whenever you need it.',
          });
        } else {
          setFeedbackBanner({
            type: 'support',
            text: 'Close! Look at the two cards for a moment and remember their positions.',
          });
        }

        // Briefly keep visible so student can learn, then flip back
        timerRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === firstCard.uid || c.uid === secondCard.uid
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setSelectedUids([]);
          setIsChecking(false);
        }, adaptiveEaseActive ? 1350 : 1050);
      }
    }
  };

  const handleUseHint = () => {
    if (isChecking) return;
    const unmatched = cards.filter((c) => !c.isMatched);
    if (unmatched.length < 2) return;
    const targetPairId = unmatched[0].pairId;
    setHintPairId(targetPairId);
    soundFX.playHint();
    const targetWord = items.find((i) => i.id === targetPairId)?.word || unmatched[0].speechText;
    if (settings.speechEnabled) {
      speakEnglish(targetWord, true, settings.speechRate);
    }
    setFeedbackBanner({
      type: 'hint',
      text: `Hint glowing in gold: find the pair for "${targetWord}"!`,
    });
  };

  const handleRestartRound = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    completedRef.current = false;
    setCards(buildDeck());
    setSelectedUids([]);
    setIsChecking(false);
    setAttempts(0);
    setCombo(0);
    setConsecutiveErrors(0);
    setHintPairId(null);
    setFeedbackBanner(null);
  };

  const gridColsClass =
    cards.length <= 8
      ? 'grid-cols-2 sm:grid-cols-4'
      : cards.length <= 12
      ? 'grid-cols-3 sm:grid-cols-4'
      : 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-4';

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Compact Game Round Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-semibold text-[#28334A]/65 tracking-wide">
            {roundSubtitle}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#28334A]">{roundTitle}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-white border border-[#28334A]/10 shadow-xs text-sm">
            <div>
              <span className="text-[#28334A]/60 mr-1.5">Pairs</span>
              <span className="font-mono-num font-bold text-[#28334A]">
                {matchedPairs}/{totalPairs}
              </span>
            </div>
            <span className="text-[#28334A]/20" aria-hidden="true">|</span>
            <div>
              <span className="text-[#28334A]/60 mr-1.5">Tries</span>
              <span className="font-mono-num font-bold text-[#28334A]">{attempts}</span>
            </div>
            <span className="text-[#28334A]/20" aria-hidden="true">|</span>
            <div>
              <span className="text-[#28334A]/60 mr-1.5">Combo</span>
              <span className="font-mono-num font-bold text-[#0F766E]">x{combo}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleUseHint}
            disabled={isChecking || matchedPairs === totalPairs}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFE18A] hover:bg-[#FAD66B] text-[#28334A] font-semibold text-sm border border-[#28334A]/15 transition-transform active:scale-95 disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            <Lightbulb className="w-4 h-4" />
            Hint
          </button>

          <button
            type="button"
            onClick={handleRestartRound}
            aria-label="Shuffle and restart round"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#FFF9F0] text-[#28334A] font-medium text-sm border border-[#28334A]/15 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Grammar Color Legend for World 6 when scaffolding active */}
      {mode === 'grammar_connect' && (
        <div className="mb-4 px-4 py-2.5 rounded-xl bg-white border border-[#28334A]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#28334A]">
              {hideGrammarColors ? 'Mastery Mode: Color hints faded!' : 'Grammar Guide:'}
            </span>
            {!hideGrammarColors && (
              <>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#174A6E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#83C9F4] inline-block" /> Subject (Blue)
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#14533C]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#6FD4AC] inline-block" /> Verb (Green)
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#7A340B]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#FFB380] inline-block" /> Complement (Orange)
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#432B7A]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#C7B9F5] inline-block" /> Adjective (Purple)
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Positive Feedback Strip */}
      <div className="min-h-[44px] mb-4 flex items-center">
        {feedbackBanner ? (
          <div
            className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-opacity ${
              feedbackBanner.type === 'match'
                ? 'bg-[#E9F9F2] border-[#A8E6CF] text-[#14533C]'
                : feedbackBanner.type === 'hint'
                ? 'bg-[#FFF9E6] border-[#FFE18A] text-[#5C4308]'
                : 'bg-[#EEF7FE] border-[#83C9F4] text-[#174A6E]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              {feedbackBanner.text}
            </span>
          </div>
        ) : (
          <p className="text-sm text-[#28334A]/65">
            Flip two cards to match pairs. Listen carefully to every English word!
          </p>
        )}
      </div>

      {/* Card Table Grid */}
      <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
        {cards.map((card) => {
          const isFlippedOrMatched = card.isFlipped || card.isMatched;
          const isHinted = hintPairId === card.pairId && !card.isMatched;
          const roleClass = getGrammarBadgeStyle(card.grammarRole, hideGrammarColors);

          return (
            <div key={card.uid} className="card-perspective h-36 sm:h-40">
              <button
                type="button"
                onClick={() => handleCardClick(card)}
                disabled={card.isMatched || isChecking}
                aria-pressed={isFlippedOrMatched}
                aria-label={
                  isFlippedOrMatched
                    ? `${card.primaryText || card.speechText}`
                    : 'Face-down memory card'
                }
                className={`card-inner w-full h-full rounded-2xl text-left focus-visible:outline-3 focus-visible:outline-[#28334A] focus-visible:outline-offset-2 cursor-pointer ${
                  isFlippedOrMatched ? 'is-flipped' : ''
                } ${card.isMatched ? 'is-matched' : ''} ${
                  isHinted ? 'ring-4 ring-[#FFE18A] ring-offset-2' : ''
                }`}
              >
                {/* Face-Down Front */}
                <div className="card-face card-face-front rounded-2xl hover:-translate-y-0.5 transition-transform duration-150">
                  <CardBackArt worldId={worldId} />
                </div>

                {/* Revealed Card Back */}
                <div
                  className={`card-face card-face-back rounded-2xl p-3 flex flex-col items-center justify-between border-2 shadow-sm ${
                    card.isMatched
                      ? 'bg-[#E9F9F2] border-[#6FD4AC] text-[#14533C]'
                      : mode === 'grammar_connect'
                      ? roleClass
                      : 'bg-white border-[#28334A]/15 text-[#28334A]'
                  }`}
                >
                  {/* Top audio button on revealed cards */}
                  <div className="w-full flex items-center justify-between">
                    <span className="text-[11px] font-medium opacity-60 truncate">
                      {card.isMatched ? 'Matched' : card.secondaryText && mode === 'grammar_connect' ? card.secondaryText : ''}
                    </span>
                    <span
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(card.speechText, true, settings.speechRate);
                      }}
                      title="Listen in English"
                      className="p-1 rounded-lg hover:bg-[#28334A]/10 text-[#28334A]/70 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Center Visual / Text */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-1 overflow-hidden">
                    {card.iconKey && (
                      <VocabIllustration
                        iconKey={card.iconKey}
                        size={card.primaryText ? 54 : 78}
                        className="shrink-0"
                      />
                    )}
                    {card.primaryText && (
                      <p
                        className={`font-display font-bold leading-snug ${
                          card.primaryText.length > 18 ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                        } ${card.iconKey ? 'mt-1' : ''}`}
                      >
                        {card.primaryText}
                      </p>
                    )}
                    {card.secondaryText && mode !== 'grammar_connect' && (
                      <p className="text-[11px] sm:text-xs text-[#28334A]/65 mt-0.5 leading-tight line-clamp-2">
                        {card.secondaryText}
                      </p>
                    )}
                  </div>

                  <div className="h-1 w-8 rounded-full bg-[#28334A]/10" />
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
