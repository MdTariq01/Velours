export type FlowerCategory = 'focal' | 'secondary' | 'filler' | 'greenery';

export type FlowerGeometryType =
  | 'rose'
  | 'tulip'
  | 'sunflower'
  | 'peony'
  | 'lily'
  | 'daisy'
  | 'lavender'
  | 'carnation'
  | 'orchid'
  | 'ranunculus'
  | 'anemone'
  | 'babys-breath'
  | 'greenery';

export interface FlowerVariety {
  id: string;
  name: string;
  category: FlowerCategory;
  geometryType: FlowerGeometryType;
  description: string;
  defaultColor: string;
  availableColors: { name: string; hex: string }[];
  defaultScale: number;
}

export interface BouquetFlowerSelection {
  varietyId: string;
  color: string;
  quantity: number;
}

export type BouquetArrangementStyle =
  | 'classic-round'
  | 'romantic-garden'
  | 'wildflower'
  | 'minimal-elegant'
  | 'vintage-botanical'
  | 'colorful-celebration';

export type WrappingStyleId =
  | 'none'
  | 'blush'
  | 'kraft'
  | 'lilac'
  | 'mist'
  | 'sage'
  | 'cream'
  | 'vintage-floral'
  | 'burgundy';

export type RibbonStyleId =
  | 'satin'
  | 'velvet'
  | 'simple-bow'
  | 'double-bow'
  | 'vintage';

export type BouquetGiftMode = 'bouquet-only' | 'greeting-card' | 'full-letter';

export interface BouquetConfig {
  id: string;
  name: string;
  flowers: BouquetFlowerSelection[];
  arrangementStyle: BouquetArrangementStyle;
  wrappingStyle: WrappingStyleId;
  ribbonStyle: RibbonStyleId;
  ribbonColor: string;
  giftTag: {
    senderName: string;
    message: string;
    occasion?: string;
    date?: string;
  };
  giftMode: BouquetGiftMode;
  hasAttachedLetter: boolean;
  seed: number;
}
