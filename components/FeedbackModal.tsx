
import React from 'react';
import { EnergyStone } from '../types';
// Fixed: Removed SYSTEM_MESSAGES which was not exported from constants.ts
import { PRESET_QUOTES } from '../constants';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  lastStone?: EnergyStone;
  historyStones: EnergyStone[];
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, lastStone, historyStones }) => {
  if (!isOpen) return null;

  // Logic to pick a random piece of feedback
  const showHistory = historyStones.length > 0 && Math.random() > 0.5;
  const historyContent = historyStones.length > 0 
    ? historyStones[Math.floor(Math.random() * historyStones.length)].content 
    : PRESET_QUOTES[0];
  const presetContent = PRESET_QUOTES[Math.floor(Math.random() * PRESET_QUOTES.length)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/40 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl animate-[zoomIn_0.3s_ease-out]">
        <div className="text-center">
          <div className="text-3xl mb-4">🌟</div>
          <h3 className="text-lg font-medium text-amber-500 mb-6">
            收集美好时刻✨
          </h3>
          
          <div className="bg-slate-50 p-4 rounded-2xl mb-8 border border-slate-100">
            <p className="text-slate-600 italic leading-relaxed">
              「{showHistory ? historyContent : presetContent}」
            </p>
            {showHistory && <span className="text-[10px] text-slate-400 mt-2 block">— 过去的你留下的印记</span>}
          </div>

          <button 
            onClick={onClose}
            className="w-full py-3 bg-amber-50 rounded-2xl text-amber-600 font-medium active:scale-95 transition-transform hover:bg-amber-100"
          >
            收下这份温暖
          </button>
        </div>
      </div>
      <style>{`
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default FeedbackModal;
