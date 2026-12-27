export type ElementCategory =
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide';

export type PhysicalState = 'صلب' | 'سائل' | 'غاز';

export interface ElementData {
  atomicNumber: number;
  symbol: string;
  nameAr: string;
  nameEn: string;
  mass: number;
  category: ElementCategory;
  group: number;
  period: number;
  roomState: PhysicalState;
  note: string;
}

export interface CompoundDefinition {
  id: string;
  name: string;
  formula: string;
  composition: Record<string, number>;
  bond: string;
  note: string;
  geometry?: {
    label: string;
    atoms: Array<{ symbol: string; position: [number, number, number] }>;
    bonds: Array<{ from: number; to: number; order?: 1 | 2 | 3 }>;
  };
}
