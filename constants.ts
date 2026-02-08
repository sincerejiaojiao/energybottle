
import { EnergyLevel, EnergyLevelConfig, StoneSeries } from './types';

export const SERIES_CONFIG = {
  [StoneSeries.GENTLE]: {
    name: '温柔系列',
    description: '柔和温暖的色调',
    emoji: '🌸'
  },
  [StoneSeries.DEEP]: {
    name: '深沉系列',
    description: '莫兰迪色系',
    emoji: '🌙'
  },
  [StoneSeries.GLASS]: {
    name: '琉璃系列',
    description: '清透纯净的质感',
    emoji: '💎'
  },
  [StoneSeries.MINERAL]: {
    name: '矿石系列',
    description: '金属矿石的质感',
    emoji: '⚡'
  }
};

export const ENERGY_LEVELS: Record<StoneSeries, EnergyLevelConfig[]> = {
  [StoneSeries.GENTLE]: [
    { id: EnergyLevel.LOW, label: '灰色', color: '#9CA3AF', gradient: 'radial-gradient(circle at 30% 30%, #B0B8C4, #9CA3AF)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.MED_LOW, label: '卡其色', color: '#D4B896', gradient: 'radial-gradient(circle at 30% 30%, #E0C9A8, #D4B896)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.MED, label: '宝宝蓝', color: '#7DB4D8', gradient: 'radial-gradient(circle at 30% 30%, #9BC5E0, #7DB4D8)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.MED_HIGH, label: '淡绿色', color: '#A8D4B5', gradient: 'radial-gradient(circle at 30% 30%, #B8DEC5, #A8D4B5)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.HIGH, label: '水橙色', color: '#F0B89C', gradient: 'radial-gradient(circle at 30% 30%, #F5C8B0, #F0B89C)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.MAX, label: '粉红色', color: '#E8A0B0', gradient: 'radial-gradient(circle at 30% 30%, #F0B8C8, #E8A0B0)', series: StoneSeries.GENTLE },
    { id: EnergyLevel.RAINBOW, label: '柔和彩虹', color: 'rgba(255, 255, 255, 0.3)', gradient: 'linear-gradient(135deg, rgba(232,160,176,0.5) 0%, rgba(125,180,216,0.5) 33%, rgba(244,230,180,0.5) 66%, rgba(168,222,181,0.5) 100%)', series: StoneSeries.GENTLE },
  ],
  [StoneSeries.DEEP]: [
    { id: EnergyLevel.LOW, label: '深灰', color: '#6B7280', gradient: 'radial-gradient(circle at 30% 30%, #8B9196, #6B7280)', series: StoneSeries.DEEP },
    { id: EnergyLevel.MED_LOW, label: '莫兰迪棕', color: '#A0785A', gradient: 'radial-gradient(circle at 30% 30%, #B08A6A, #A0785A)', series: StoneSeries.DEEP },
    { id: EnergyLevel.MED, label: '莫兰迪蓝', color: '#5A7A8C', gradient: 'radial-gradient(circle at 30% 30%, #6A8A9C, #5A7A8C)', series: StoneSeries.DEEP },
    { id: EnergyLevel.MED_HIGH, label: '莫兰迪绿', color: '#6B8E7B', gradient: 'radial-gradient(circle at 30% 30%, #7B9E8B, #6B8E7B)', series: StoneSeries.DEEP },
    { id: EnergyLevel.HIGH, label: '莫兰迪紫', color: '#7B6B8C', gradient: 'radial-gradient(circle at 30% 30%, #8B7B9C, #7B6B8C)', series: StoneSeries.DEEP },
    { id: EnergyLevel.MAX, label: '莫兰迪红', color: '#8C6B6B', gradient: 'radial-gradient(circle at 30% 30%, #9C7B7B, #8C6B6B)', series: StoneSeries.DEEP },
    { id: EnergyLevel.RAINBOW, label: '莫兰迪彩虹', color: 'rgba(107, 114, 128, 0.5)', gradient: 'linear-gradient(135deg, rgba(107,114,128,0.6) 0%, rgba(123,107,140,0.6) 33%, rgba(107,142,123,0.6) 66%, rgba(140,107,107,0.6) 100%)', series: StoneSeries.DEEP },
  ],
  [StoneSeries.GLASS]: [
    { id: EnergyLevel.LOW, label: '水晶灰', color: 'rgba(156, 163, 175, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(209, 213, 219, 0.6), rgba(156, 163, 175, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.MED_LOW, label: '水晶金', color: 'rgba(251, 191, 36, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(252, 211, 77, 0.6), rgba(251, 191, 36, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.MED, label: '水晶蓝', color: 'rgba(59, 130, 246, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(96, 165, 250, 0.6), rgba(59, 130, 246, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.MED_HIGH, label: '水晶绿', color: 'rgba(34, 197, 94, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(74, 222, 128, 0.6), rgba(34, 197, 94, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.HIGH, label: '水晶紫', color: 'rgba(168, 85, 247, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(192, 132, 252, 0.6), rgba(168, 85, 247, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.MAX, label: '水晶粉', color: 'rgba(236, 72, 153, 0.4)', gradient: 'radial-gradient(circle at 30% 30%, rgba(244, 114, 182, 0.6), rgba(236, 72, 153, 0.4))', series: StoneSeries.GLASS },
    { id: EnergyLevel.RAINBOW, label: '水晶彩虹', color: 'rgba(255, 255, 255, 0.3)', gradient: 'linear-gradient(135deg, rgba(59,130,246,0.5) 0%, rgba(168,85,247,0.5) 33%, rgba(236,72,153,0.5) 66%, rgba(34,197,94,0.5) 100%)', series: StoneSeries.GLASS },
  ],
  [StoneSeries.MINERAL]: [
    { id: EnergyLevel.LOW, label: '银矿', color: '#9CA3AF', gradient: 'radial-gradient(circle at 30% 30%, #C0C5CC, #9CA3AF)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.MED_LOW, label: '铜矿', color: '#B45309', gradient: 'radial-gradient(circle at 30% 30%, #D97706, #B45309)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.MED, label: '铁矿', color: '#374151', gradient: 'radial-gradient(circle at 30% 30%, #4B5563, #374151)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.MED_HIGH, label: '翡翠', color: '#047857', gradient: 'radial-gradient(circle at 30% 30%, #059669, #047857)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.HIGH, label: '紫水晶', color: '#7C3AED', gradient: 'radial-gradient(circle at 30% 30%, #8B5CF6, #7C3AED)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.MAX, label: '红宝石', color: '#DC2626', gradient: 'radial-gradient(circle at 30% 30%, #EF4444, #DC2626)', series: StoneSeries.MINERAL },
    { id: EnergyLevel.RAINBOW, label: '矿石彩虹', color: '#6366F1', gradient: 'linear-gradient(135deg, #9CA3AF 0%, #B45309 25%, #047857 50%, #DC2626 75%, #7C3AED 100%)', series: StoneSeries.MINERAL },
  ],
};

export const PEBBLE_SHAPES = [
  '60% 40% 30% 70% / 60% 30% 70% 40%',
  '40% 60% 70% 30% / 40% 50% 60% 70%',
  '70% 30% 50% 50% / 30% 30% 70% 70%',
  '50% 50% 70% 30% / 60% 40% 60% 40%',
  '30% 70% 40% 60% / 50% 60% 30% 40%',
  '65% 35% 65% 35% / 35% 65% 35% 65%',
  '55% 45% 35% 65% / 45% 55% 65% 35%',
  '45% 55% 65% 35% / 55% 45% 35% 65%',
  '75% 25% 45% 55% / 25% 75% 55% 45%',
  '25% 75% 55% 45% / 75% 25% 45% 55%',
  '58% 42% 38% 62% / 52% 48% 62% 38%',
  '42% 58% 62% 38% / 48% 52% 38% 62%',
  '68% 32% 48% 52% / 32% 68% 52% 48%',
  '32% 68% 52% 48% / 68% 32% 48% 52%',
  '62% 38% 42% 58% / 38% 62% 58% 42%',
  '38% 62% 58% 42% / 62% 38% 42% 58%',
  '72% 28% 38% 62% / 28% 72% 62% 38%',
  '28% 72% 62% 38% / 72% 28% 38% 62%',
  '53% 47% 47% 53% / 47% 53% 53% 47%',
  '47% 53% 53% 47% / 53% 47% 47% 53%',
];

export const PEBBLE_SIZES = [
  { widthScale: 1.0, heightScale: 0.8, label: 'wide' },
  { widthScale: 0.8, heightScale: 1.0, label: 'tall' },
  { widthScale: 1.2, heightScale: 1.0, label: 'lg-wide' },
  { widthScale: 1.0, heightScale: 1.2, label: 'lg-tall' },
  { widthScale: 1.4, heightScale: 1.1, label: 'xl-wide' },
  { widthScale: 1.1, heightScale: 1.4, label: 'xl-tall' },
];

export const PRESET_QUOTES = [
  "今天也是元气满满的一天✨",
  "趁着能量满快去做事",
  "慢慢来，比较快",
  "我值得一切美好的事物",
  "小小进步也是了不起的跨越",
  "要把当下的能量攒起来",
  "再坚持一下下就好啦",
  "今天的阳光也很温柔"
];
