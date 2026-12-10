import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { PlayerSettings } from '../../types/game';

interface SettingsModalProps {
  settings: PlayerSettings;
  onUpdate: (next: PlayerSettings) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdate,
  onResetProgress,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const toggle = (key: keyof PlayerSettings) => {
    onUpdate({ ...settings, [key]: !settings[key] });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#28334A]/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sound and Accessibility Settings"
    >
      <div className="bg-white rounded-3xl border border-[#28334A]/15 max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-display font-extrabold text-[#28334A]">
            Sound & Accessibility
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-2 rounded-xl hover:bg-[#FFF9F0] text-[#28334A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-[#28334A]">Game Sound Effects</p>
              <p className="text-xs text-[#28334A]/65">Soft chimes on card flips and matches</p>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={() => toggle('soundEnabled')}
              className="w-5 h-5 accent-[#28334A]"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-[#28334A]">English Voice Pronunciation</p>
              <p className="text-xs text-[#28334A]/65">Speaks words and sentences aloud</p>
            </div>
            <input
              type="checkbox"
              checked={settings.speechEnabled}
              onChange={() => toggle('speechEnabled')}
              className="w-5 h-5 accent-[#28334A]"
            />
          </label>

          <div className="p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-[#28334A]">Voice Speed</p>
              <p className="text-xs text-[#28334A]/65">Slower speed helps Pre-A1 listening</p>
            </div>
            <div className="flex gap-1.5">
              {[
                { label: 'Slow', rate: 0.72 },
                { label: 'Normal', rate: 0.92 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onUpdate({ ...settings, speechRate: opt.rate })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    Math.abs(settings.speechRate - opt.rate) < 0.05
                      ? 'bg-[#28334A] text-white'
                      : 'bg-white border border-[#28334A]/15 text-[#28334A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-[#28334A]">Spanish Support Hints</p>
              <p className="text-xs text-[#28334A]/65">Show optional Spanish translations</p>
            </div>
            <input
              type="checkbox"
              checked={settings.showSpanishHints}
              onChange={() => toggle('showSpanishHints')}
              className="w-5 h-5 accent-[#28334A]"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-[#28334A]">Reduce Animations</p>
              <p className="text-xs text-[#28334A]/65">Replace 3D flips with gentle instant fade</p>
            </div>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={() => toggle('reducedMotion')}
              className="w-5 h-5 accent-[#28334A]"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#28334A]/10 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-[#28334A]">High Contrast Surfaces</p>
              <p className="text-xs text-[#28334A]/65">Extra crisp background contrast</p>
            </div>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={() => toggle('highContrast')}
              className="w-5 h-5 accent-[#28334A]"
            />
          </label>
        </div>

        {/* Reset Game Zone */}
        <div className="mt-6 pt-4 border-t border-[#28334A]/10">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Game Progress
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#FDA4AF] flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#881337]">Erase saved progress?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg bg-white text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#9A3412] text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
