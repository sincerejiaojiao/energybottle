
import React from 'react';
import { PEBBLE_SHAPES, PEBBLE_SIZES } from '../constants';
import { StoneSeries } from '../types';

interface StoneProps {
  color: string;
  gradient: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shapeIndex?: number;
  widthScale?: number;
  heightScale?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  isRainbow?: boolean;
  series?: StoneSeries;
}

const Stone: React.FC<StoneProps> = ({ 
  color, 
  gradient, 
  size = 'md', 
  shapeIndex = 0, 
  widthScale = 1,
  heightScale = 1,
  className = '', 
  style,
  onClick,
  isRainbow,
  series = StoneSeries.GENTLE
}) => {
  const sizeMap = {
    sm: 'w-6 h-4',
    md: 'w-10 h-7',
    lg: 'w-16 h-11',
    xl: 'w-24 h-16'
  };

  const borderRadius = PEBBLE_SHAPES[shapeIndex % PEBBLE_SHAPES.length];

  const isMineral = series === StoneSeries.MINERAL;
  const isGlass = series === StoneSeries.GLASS;

  return (
    <div 
      onClick={onClick}
      className={`shadow-lg relative overflow-hidden transition-all duration-300 cursor-pointer ${sizeMap[size]} ${className}`}
      style={{ 
        background: gradient || color,
        borderRadius: borderRadius,
        backdropFilter: isRainbow ? 'blur(6px)' : (isGlass ? 'blur(2px)' : 'none'),
        boxShadow: isRainbow 
          ? 'inset 0 0 15px rgba(255,255,255,0.9), 0 8px 16px rgba(0,0,0,0.04)'
          : isGlass
          ? 'inset 0 0 20px rgba(255,255,255,0.8), 0 8px 16px rgba(0,0,0,0.1), inset -2px -2px 6px rgba(255,255,255,0.4)'
          : 'inset -4px -4px 8px rgba(0,0,0,0.08), inset 4px 4px 8px rgba(255,255,255,0.6), 0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        border: isRainbow ? '1px solid rgba(255,255,255,0.4)' : (isGlass ? '1px solid rgba(255,255,255,0.3)' : 'none'),
        transform: `scaleX(${widthScale}) scaleY(${heightScale})`,
        ...style 
      }}
    >
      {/* Mineral texture - cracks and veins */}
      {isMineral && (
        <>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px),
              repeating-linear-gradient(-45deg, transparent, transparent 3px, rgba(255,255,255,0.1) 3px, rgba(255,255,255,0.1) 6px)
            `
          }} />
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/3 opacity-30" style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
            transform: 'rotate(-15deg)'
          }} />
          <div className="absolute bottom-1/3 right-1/4 w-2/5 h-1/4 opacity-25" style={{
            background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.2), transparent)',
            transform: 'rotate(25deg)'
          }} />
        </>
      )}

      {/* Crystal facets */}
      {isGlass && (
        <>
          <div className="absolute inset-0 opacity-40" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(255,255,255,0.2) 100%)'
          }} />
          <div className="absolute top-0 right-0 w-1/3 h-1/3 opacity-50" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.6), transparent)',
            clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
          }} />
          <div className="absolute bottom-0 left-0 w-1/4 h-1/4 opacity-30" style={{
            background: 'linear-gradient(-45deg, rgba(255,255,255,0.5), transparent)',
            clipPath: 'polygon(0 100%, 0 0, 100% 100%)'
          }} />
        </>
      )}

      {/* Glint effect */}
      <div className="absolute top-1.5 left-3 w-1/4 h-1/5 bg-white opacity-50 rounded-full blur-[1px]" />
      
      {/* Dynamic light for Rainbow */}
      {isRainbow && (
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/10 animate-[shimmer_4s_infinite_linear]" />
      )}

      {/* Surface shine */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.2)_0%,transparent_50%,rgba(0,0,0,0.05)_100%)] pointer-events-none" />

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default Stone;
