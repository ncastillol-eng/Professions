import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Mic, Play, Square, Volume2 } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { PlayerSettings, WorldId } from '../../types/game';
import { isAudioRecordingSupported, soundFX, speakEnglish } from '../../utils/audio';

interface SpeakingChallengeProps {
  worldId: WorldId;
  settings: PlayerSettings;
  onCompleteSpeaking: (worldId: WorldId) => void;
  onBack: () => void;
}

export const SpeakingChallenge: React.FC<SpeakingChallengeProps> = ({
  worldId,
  settings,
  onCompleteSpeaking,
  onBack,
}) => {
  const world = WORLDS.find((w) => w.id === worldId)!;
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [draftSentence, setDraftSentence] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const canRecord = isAudioRecordingSupported();

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setMicError('Microphone access is unavailable here. You can still practice aloud using the model answers and word bank below!');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleMarkDone = () => {
    soundFX.playVictory();
    setCompleted(true);
    onCompleteSpeaking(worldId);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-4 sm:px-8 py-6">
      <div className="max-w-3xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#28334A]/15 bg-white text-sm font-semibold text-[#28334A] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to World Map
        </button>

        <div className="bg-white rounded-3xl border border-[#28334A]/12 p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold text-[#0F766E] mb-1">
            World {world.id} · Speaking Mission ({world.name})
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#28334A]">
            {world.speakingQuestion}
          </h1>

          <div className="mt-3">
            <button
              type="button"
              onClick={() => speakEnglish(world.speakingQuestion, true, settings.speechRate)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EEF7FE] text-[#174A6E] text-xs font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Hear Question
            </button>
          </div>

          {/* Model Answers */}
          <div className="mt-6 pt-5 border-t border-[#28334A]/10">
            <p className="text-xs font-bold text-[#28334A]/65 mb-2.5">
              Model Answers (click to listen & repeat):
            </p>
            <div className="space-y-2">
              {world.speakingModelAnswers.map((ans) => (
                <button
                  key={ans}
                  type="button"
                  onClick={() => speakEnglish(ans, true, settings.speechRate)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-[#FFF9F0] hover:bg-[#FFF3EC] border border-[#28334A]/10 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-[#28334A]">{ans}</span>
                  <Volume2 className="w-4 h-4 text-[#28334A]/60 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Word Bank */}
          <div className="mt-6 pt-5 border-t border-[#28334A]/10">
            <p className="text-xs font-bold text-[#28334A]/65 mb-2.5">
              Word Bank (tap phrases to build your own speaking prompt):
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {world.speakingWordBank.map((chunk) => (
                <button
                  key={chunk}
                  type="button"
                  onClick={() => {
                    setDraftSentence((prev) => (prev ? `${prev} ${chunk}` : chunk));
                    if (settings.speechEnabled) speakEnglish(chunk, true, settings.speechRate);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#F4F1FE] hover:bg-[#E7E0FD] border border-[#C7B9F5] text-sm font-semibold text-[#28334A] cursor-pointer"
                >
                  {chunk}
                </button>
              ))}
            </div>
            {draftSentence && (
              <div className="p-3 rounded-xl bg-[#FFF9F0] border border-[#28334A]/10 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#28334A]">{draftSentence}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakEnglish(draftSentence, true, settings.speechRate)}
                    className="text-xs font-semibold text-[#174A6E] cursor-pointer"
                  >
                    Hear it
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftSentence('')}
                    className="text-xs font-semibold text-[#28334A]/60 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Local Recording + Self-Playback */}
          <div className="mt-6 pt-5 border-t border-[#28334A]/10">
            <p className="text-xs font-bold text-[#28334A]/65 mb-3">
              Voice Practice Studio (saved locally only so you can listen to yourself):
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {canRecord && !isRecording && (
                <button
                  type="button"
                  onClick={startRecording}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#83C9F4] hover:bg-[#6ABDF0] text-[#28334A] font-semibold text-sm cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  Record My Voice
                </button>
              )}

              {isRecording && (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EF4444] text-white font-semibold text-sm cursor-pointer"
                >
                  <Square className="w-4 h-4" />
                  Stop Recording
                </button>
              )}

              {audioUrl && (
                <button
                  type="button"
                  onClick={() => {
                    const audio = new Audio(audioUrl);
                    audio.play().catch(() => {});
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#A8E6CF] text-[#14533C] font-semibold text-sm cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Play My Recording
                </button>
              )}
            </div>

            {micError && (
              <p className="mt-3 text-xs text-[#28334A]/70 bg-[#FFF9F0] p-3 rounded-xl border border-[#28334A]/10">
                {micError}
              </p>
            )}
          </div>

          {/* Complete button */}
          <div className="mt-7 pt-5 border-t border-[#28334A]/10 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#28334A]/65">
              Speak at your own pace — practice builds real confidence!
            </p>

            {!completed ? (
              <button
                type="button"
                onClick={handleMarkDone}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                I Practiced Aloud (+25 XP · +15 Coins)
              </button>
            ) : (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#28334A] text-white text-sm font-semibold cursor-pointer"
              >
                Awesome! Return to Map
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
