
import React, { useState, useEffect } from 'react';
// EnergyLevel is an enum defined in types.ts, not a constant from constants.ts
import { EnergyStone, EnergyLevel } from '../types';
import { ENERGY_LEVELS, PEBBLE_SHAPES, PEBBLE_SIZES } from '../constants';
import Stone from './Stone';

interface BottleProps {
  stones: EnergyStone[];
  onStoneClick: (stone: EnergyStone) => void;
}

const Bottle: React.FC<BottleProps> = ({ stones, onStoneClick }) => {
  const [shuffleKey, setShuffleKey] = useState(0);
  const [isShaking, setIsShaking] = useState(false);

  const handleShake = () => {
    if (stones.length === 0) return;
    setIsShaking(true);
    setTimeout(() => {
      setShuffleKey(prev => prev + 1);
      setIsShaking(false);
    }, 600);
  };

  return (
    <div className="relative w-72 h-[22rem] mx-auto mt-2 mb-2 flex flex-col items-center">
      {/* Bottle Base Shadow */}
      <div className="absolute bottom-[-10px] w-48 h-6 bg-slate-900/5 blur-xl rounded-[100%]"></div>

      <div 
        onClick={handleShake}
        className={`relative w-full h-full group transition-transform duration-500 cursor-pointer ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
      >
        {/* Bottle Body - Enhanced 3D Shape with Shader Effects */}
        <div className="absolute inset-0 bg-white/10 border-[4px] border-white/60 backdrop-blur-[6px] rounded-[50px] rounded-t-[80px] shadow-[inset_0_0_40px_rgba(255,255,255,0.4),_0_20px_40px_rgba(0,0,0,0.03)] overflow-hidden">
          
          {/* Ambient Glow - Healing Aura */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/20 via-transparent to-rose-50/20 animate-[pulse_4s_ease-in-out_infinite]"></div>
          
          {/* Inner Light Rays */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-white/40 via-transparent to-transparent blur-xl animate-[float_6s_ease-in-out_infinite]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-gradient-to-tl from-white/30 via-transparent to-transparent blur-lg animate-[float_8s_ease-in-out_infinite_reverse]"></div>
          </div>

          {/* Glass Specular Highlights - Enhanced */}
          <div className="absolute top-10 left-10 w-2 h-2/3 bg-white/40 rounded-full blur-[4px] animate-[shimmer_3s_ease-in-out_infinite]"></div>
          <div className="absolute top-4 right-12 w-8 h-8 bg-white/20 rounded-full blur-[8px] animate-[shimmer_4s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-4 left-0 right-0 h-8 bg-white/20 blur-[10px] animate-[shimmer_5s_ease-in-out_infinite]"></div>
          
          {/* Caustic Light Effect */}
          <div className="absolute bottom-8 left-1/4 w-1/2 h-1/3 bg-gradient-to-t from-white/10 via-amber-50/10 to-transparent blur-md animate-[caustic_4s_ease-in-out_infinite]"></div>
          
          {/* Sparkles */}
          <div className="absolute top-12 right-16 w-1 h-1 bg-white/60 rounded-full animate-[sparkle_2s_ease-in-out_infinite]"></div>
          <div className="absolute top-20 left-14 w-1.5 h-1.5 bg-white/50 rounded-full animate-[sparkle_3s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-16 right-12 w-1 h-1 bg-white/40 rounded-full animate-[sparkle_2.5s_ease-in-out_infinite]"></div>
          
          {/* Stones Stacking */}
          <div className="absolute bottom-6 left-0 right-0 flex flex-wrap-reverse justify-center items-end px-6 gap-1.5 min-h-[100px]">
            {stones.map((stone, idx) => {
              const levelConfig = ENERGY_LEVELS[stone.series].find(l => l.id === stone.level);
              // deterministic random based on shuffleKey and stone ID
              const pseudoRand = (str: string, k: number) => {
                let hash = 0;
                for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash) + str.charCodeAt(i);
                return Math.abs(hash + k);
              };

              const seed = pseudoRand(stone.id, shuffleKey);
              const rotation = (seed % 40) - 20;
              const offsetX = (seed % 16) - 8;
              const sizeIndex = seed % PEBBLE_SIZES.length;
              const sizeConfig = PEBBLE_SIZES[sizeIndex];
              
              return (
                <Stone 
                  key={`${stone.id}-${shuffleKey}`} 
                  color={levelConfig?.color || '#ccc'} 
                  gradient={levelConfig?.gradient || ''}
                  shapeIndex={stone.shapeIndex}
                  isRainbow={stone.level === 'rainbow'}
                  size="md"
                  widthScale={sizeConfig.widthScale}
                  heightScale={sizeConfig.heightScale}
                  series={stone.series}
                  className="hover:scale-110 hover:z-20 active:scale-95 transition-transform"
                  onClick={() => onStoneClick(stone)}
                  style={{ 
                    transform: `rotate(${rotation}deg) translateX(${offsetX}px)`,
                    animation: stone.isNew ? `dropIn 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards` : 'none'
                  }}
                />
              );
            })}
          </div>
        </div>
        
        {/* Bottle Neck & Cork - Enhanced */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-28 flex flex-col items-center">
          <div className="w-16 h-8 bg-gradient-to-b from-white/90 to-white/70 border-2 border-white/20 rounded-t-xl shadow-sm relative overflow-hidden">
            {/* Neck Reflection */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          </div>
          <div className="w-32 h-4 bg-gradient-to-b from-white/95 to-white/80 border-b border-white/40 rounded-full shadow-md relative overflow-hidden">
            {/* Cork Texture */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)'
            }}></div>
            {/* Cork Highlight */}
            <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-full"></div>
          </div>
        </div>
      </div>

      {stones.length > 5 && !isShaking && (
        <button 
          onClick={handleShake}
          className="mt-4 text-[10px] text-slate-400 bg-white/50 px-3 py-1 rounded-full border border-white/80 animate-pulse"
        >
          点击瓶子转动能量石
        </button>
      )}
      
      {stones.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400/50 p-6 text-center pointer-events-none">
          <div className="mb-2 text-3xl">🌿</div>
          <p className="text-sm font-light">还没有收集能量石<br/>这里空空的</p>
        </div>
      )}
      
      <style>{`
        @keyframes dropIn {
          0% { 
            transform: translateY(-300px) rotate(360deg) scale(1.5); 
            opacity: 0; 
          }
          30% {
            transform: translateY(-150px) rotate(180deg) scale(1.3);
            opacity: 0.5;
          }
          60% {
            transform: translateY(-50px) rotate(90deg) scale(1.1);
            opacity: 0.8;
          }
          80% {
            transform: translateY(10px) rotate(20deg) scale(1.05);
            opacity: 0.95;
          }
          90% {
            transform: translateY(-5px) rotate(-5deg) scale(1.02);
            opacity: 1;
          }
          100% { 
            transform: translateY(0) rotate(0deg) scale(1); 
            opacity: 1; 
          }
        }
        @keyframes shake {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-8deg) translateX(-5px); }
          40% { transform: rotate(8deg) translateX(5px); }
          60% { transform: rotate(-4deg) translateX(-3px); }
          80% { transform: rotate(4deg) translateX(3px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.3; transform: translateX(0); }
          50% { opacity: 0.6; transform: translateX(5px); }
        }
        @keyframes caustic {
          0%, 100% { opacity: 0.1; transform: translateY(0) scale(1); }
          50% { opacity: 0.2; transform: translateY(-5px) scale(1.05); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default Bottle;
