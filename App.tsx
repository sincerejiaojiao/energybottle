
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { EnergyStone, EnergyLevel, StoneSeries } from './types';
import { ENERGY_LEVELS, PRESET_QUOTES, PEBBLE_SHAPES, SERIES_CONFIG } from './constants';
import Bottle from './components/Bottle';
import Stone from './components/Stone';
import FeedbackModal from './components/FeedbackModal';

type Page = 'home' | 'create';

// --- Sub-components moved outside App to prevent focus-loss bug ---

const HomePage = ({ stones, onAddClick, onStoneClick }: { stones: EnergyStone[], onAddClick: () => void, onStoneClick: (s: EnergyStone) => void }) => (
  <div className="flex flex-col h-screen bg-[#FBFBFA]">
    <header className="px-8 pt-16 pb-2 flex-shrink-0">
      <h1 className="text-2xl font-bold tracking-tight text-slate-800">Energy Bottle</h1>
      <p className="text-xs text-slate-400 font-light mt-1 uppercase tracking-widest">Collect Your Light</p>
    </header>

    <main className="flex-1 flex flex-col items-center justify-center min-h-0">
      <Bottle stones={stones} onStoneClick={onStoneClick} />
      <div className="text-center px-8 mt-2">
        <p className="text-[10px] text-slate-300 tracking-widest leading-relaxed uppercase">
          Collection of Warmth and Strength
        </p>
      </div>
    </main>

    <footer className="p-6 pb-8 flex-shrink-0">
      <button 
        onClick={onAddClick}
        className="w-full relative overflow-hidden bg-white/40 backdrop-blur-2xl border border-white/80 py-3.5 rounded-3xl font-medium shadow-[0_10px_30px_rgba(0,0,0,0.04)] text-slate-600 active:scale-95 transition-all flex items-center justify-center gap-2 group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/60 to-transparent pointer-events-none"></div>
        <span className="text-xl opacity-40 group-hover:scale-125 transition-transform">+</span>
        制作能量石
      </button>
    </footer>
  </div>
);

const CreatePage = ({ onCancel, onFinish, currentSeries, onSeriesChange }: { onCancel: () => void, onFinish: (level: EnergyLevel, text: string, shapeIdx: number) => void, currentSeries: StoneSeries, onSeriesChange: (series: StoneSeries) => void }) => {
  const [currentLevel, setCurrentLevel] = useState<EnergyLevel>(EnergyLevel.LOW);
  const [inputText, setInputText] = useState('');
  const [showPresets, setShowPresets] = useState(false);
  
  // Shape is locked for the duration of the "create" session
  const sessionShapeIdx = useMemo(() => Math.floor(Math.random() * PEBBLE_SHAPES.length), []);
  const activeLevel = ENERGY_LEVELS[currentSeries].find(l => l.id === currentLevel)!;

  return (
    <div className="flex flex-col h-screen bg-white relative">
      <header className="px-8 pt-16 pb-4 flex items-center">
        <button 
          onClick={onCancel}
          className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-slate-500"
        >
          <span className="text-2xl">×</span>
        </button>
        <h2 className="flex-1 text-center text-sm font-semibold text-slate-700 uppercase tracking-widest pr-10">Craft Energy</h2>
      </header>

      <main className="flex-1 px-8 space-y-4 overflow-y-auto pb-32">
        <div className="flex flex-col items-center justify-center h-32 relative">
          <div className="absolute inset-0 bg-slate-50/50 rounded-full -z-10 blur-3xl"></div>
          <Stone 
            color={activeLevel.color} 
            gradient={activeLevel.gradient} 
            size="xl" 
            isRainbow={currentLevel === EnergyLevel.RAINBOW}
            shapeIndex={sessionShapeIdx}
            series={currentSeries}
            className="shadow-2xl animate-[float_4s_infinite_ease-in-out]"
          />
          <p className="text-[10px] text-slate-400 mt-4 tracking-[0.3em] uppercase">{activeLevel.label}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">Energy Essence</h3>
          <div className="flex justify-between items-center bg-slate-50/50 p-3 rounded-3xl border border-slate-100 overflow-x-auto no-scrollbar gap-3">
            {ENERGY_LEVELS[currentSeries].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setCurrentLevel(lvl.id)}
                className={`flex-shrink-0 w-7 h-7 rounded-full transition-all relative ${currentLevel === lvl.id ? 'scale-125 shadow-lg' : 'opacity-40 hover:opacity-100'}`}
                style={{ background: lvl.gradient || lvl.color }}
              >
                {currentLevel === lvl.id && (
                  <div className="absolute inset-[-4px] border border-slate-200 rounded-full animate-ping opacity-20"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">Stone Series</h3>
          <div className="grid grid-cols-2 gap-2">
            {(Object.values(StoneSeries) as StoneSeries[]).map((series) => (
              <button
                key={series}
                onClick={() => onSeriesChange(series)}
                className={`px-3 py-2 rounded-2xl text-[10px] font-medium transition-all ${
                  currentSeries === series
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {SERIES_CONFIG[series].emoji} {SERIES_CONFIG[series].name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 relative">
          <h3 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">Write Your Moment</h3>
          <div className="bg-slate-50 rounded-[40px] p-4 min-h-[100px] border border-slate-100 focus-within:ring-1 focus-within:ring-slate-200 focus-within:bg-white transition-all shadow-inner">
            <textarea
              autoFocus
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="这一刻，你在想什么？"
              className="w-full bg-transparent border-none outline-none resize-none text-slate-700 text-sm leading-relaxed"
              rows={3}
            />
          </div>

          <div className="flex justify-start">
            <button 
              type="button"
              onClick={() => setShowPresets(!showPresets)}
              className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full active:bg-slate-200"
            >
              🌈 Use Presets
            </button>
          </div>
          
          {showPresets && (
            <div className="absolute bottom-12 left-0 right-0 bg-white/95 backdrop-blur-2xl border border-slate-100 rounded-[40px] shadow-2xl z-20 p-4 max-h-48 overflow-y-auto animate-[popIn_0.3s_ease-out]">
              {PRESET_QUOTES.map((quote, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInputText(quote);
                    setShowPresets(false);
                  }}
                  className="w-full text-left px-4 py-3 text-xs text-slate-500 hover:bg-slate-50 rounded-2xl active:bg-slate-100 transition-colors border-b border-slate-50 last:border-0"
                >
                  {quote}
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="p-6 absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent">
        <button 
          disabled={!inputText.trim()}
          onClick={() => onFinish(currentLevel, inputText, sessionShapeIdx)}
          className={`w-full py-3.5 rounded-[30px] font-bold text-[10px] uppercase tracking-[0.3em] transition-all shadow-xl flex items-center justify-center gap-2 ${
            inputText.trim() 
              ? 'bg-slate-900 text-white active:scale-95 shadow-slate-200' 
              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
          }`}
        >
          Drop into Bottle
        </button>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [stones, setStones] = useState<EnergyStone[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStone, setSelectedStone] = useState<EnergyStone | null>(null);
  const [currentSeries, setCurrentSeries] = useState<StoneSeries>(StoneSeries.GENTLE);

  const handleFinishCreate = (level: EnergyLevel, text: string, shapeIdx: number) => {
    const levelConfig = ENERGY_LEVELS[currentSeries].find(l => l.id === level)!;
    const newStone: EnergyStone = {
      id: Math.random().toString(36).substr(2, 9),
      level,
      content: text,
      timestamp: Date.now(),
      color: levelConfig.color,
      shapeIndex: shapeIdx,
      series: currentSeries,
      isNew: true
    };

    setStones(prev => [...prev.map(s => ({ ...s, isNew: false })), newStone]);
    setCurrentPage('home');
    setTimeout(() => setIsModalOpen(true), 1000);
  };

  return (
    <div className="max-w-[375px] mx-auto min-h-screen relative bg-[#F9F8F3] shadow-2xl flex flex-col font-light">
      <div className="absolute top-0 w-full h-8 flex justify-between items-center px-8 pt-6 z-50 pointer-events-none">
        <span className="text-[10px] font-bold text-slate-300">9:41</span>
        <div className="flex gap-1.5">
          <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
          <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
          <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
        </div>
      </div>

      <div className="flex-1">
        {currentPage === 'home' ? (
          <HomePage 
            stones={stones} 
            onAddClick={() => setCurrentPage('create')} 
            onStoneClick={(s) => setSelectedStone(s)}
          />
        ) : (
          <CreatePage 
            onCancel={() => setCurrentPage('home')} 
            onFinish={handleFinishCreate}
            currentSeries={currentSeries}
            onSeriesChange={setCurrentSeries}
          />
        )}
      </div>

      <FeedbackModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        lastStone={stones[stones.length - 1]}
        historyStones={stones.slice(0, -1)}
      />

      {/* Stone Detail View */}
      {selectedStone && (
        <div 
          onClick={() => setSelectedStone(null)}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-8 bg-slate-900/10 backdrop-blur-xl animate-[fadeIn_0.3s_ease-out]"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white/90 border border-white p-10 rounded-[50px] shadow-2xl w-full max-w-xs text-center space-y-8 animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)]"
          >
            <div className="flex justify-center">
              <Stone 
                color={ENERGY_LEVELS[selectedStone.series].find(l => l.id === selectedStone.level)!.color} 
                gradient={ENERGY_LEVELS[selectedStone.series].find(l => l.id === selectedStone.level)!.gradient} 
                shapeIndex={selectedStone.shapeIndex}
                isRainbow={selectedStone.level === EnergyLevel.RAINBOW}
                size="xl"
                series={selectedStone.series}
                className="shadow-2xl"
              />
            </div>
            
            <div className="space-y-4">
              <p className="text-slate-800 text-lg leading-relaxed font-light">
                「{selectedStone.content}」
              </p>
              <div className="h-px w-8 bg-slate-100 mx-auto"></div>
              <p className="text-slate-400 text-[10px] tracking-[0.2em] uppercase">
                Collected on {new Date(selectedStone.timestamp).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            <button 
              onClick={() => setSelectedStone(null)}
              className="px-10 py-3 bg-slate-800 text-white rounded-full text-xs font-medium active:scale-95 transition-transform"
            >
              返回瓶中
            </button>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popIn { 
          from { opacity: 0; transform: scale(0.9) translateY(20px); } 
          to { opacity: 1; transform: scale(1) translateY(0); } 
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
};

export default App;
