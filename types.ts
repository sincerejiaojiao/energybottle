
export enum EnergyLevel {
  LOW = 'low',
  MED_LOW = 'med_low',
  MED = 'med',
  MED_HIGH = 'med_high',
  HIGH = 'high',
  MAX = 'max',
  RAINBOW = 'rainbow'
}

export enum StoneSeries {
  GENTLE = 'gentle',
  DEEP = 'deep',
  GLASS = 'glass',
  MINERAL = 'mineral'
}

export interface EnergyStone {
  id: string;
  level: EnergyLevel;
  content: string;
  timestamp: number;
  color: string;
  shapeIndex: number;
  series: StoneSeries;
  isNew?: boolean;
}

export interface EnergyLevelConfig {
  id: EnergyLevel;
  label: string;
  color: string;
  gradient: string;
  series: StoneSeries;
}
