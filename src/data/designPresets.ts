import type {
  BackgroundStyleId,
  DecorationId,
  EnvelopeStyleId,
  PaperStyleId,
  ReadingLayoutId,
} from '../types/letter';

export interface PaperOption {
  id: PaperStyleId;
  name: string;
  bg: string;
  border: string;
  isDark?: boolean;
  textureClass: string;
}

export const PAPER_OPTIONS: PaperOption[] = [
  { id: 'warm-ivory', name: 'Warm Ivory', bg: '#F5EFE5', border: '#E8D9C5', textureClass: 'paper-grain' },
  { id: 'handmade-cotton', name: 'Handmade Cotton', bg: '#FAF7F2', border: '#E6DFD5', textureClass: 'paper-grain' },
  { id: 'aged-parchment', name: 'Aged Parchment', bg: '#EFE3CE', border: '#D9C3A3', textureClass: 'paper-grain' },
  { id: 'white', name: 'Pure White', bg: '#FFFFFF', border: '#EAE6E1', textureClass: '' },
  { id: 'blush', name: 'Blush Rose', bg: '#FBF0F2', border: '#EED2D7', textureClass: 'paper-grain' },
  { id: 'lavender', name: 'Soft Lavender', bg: '#F4F0FA', border: '#DCD3EC', textureClass: 'paper-grain' },
  { id: 'botanical-floral', name: 'Botanical Cream', bg: '#F6F7F2', border: '#DCE2D5', textureClass: 'paper-grain' },
  { id: 'vintage-cream', name: 'Vintage Cream', bg: '#F8F3EB', border: '#E4D5C1', textureClass: 'paper-grain' },
  { id: 'dark-literary', name: 'Dark Literary', bg: '#272220', border: '#3E3632', isDark: true, textureClass: 'paper-grain' },
  { id: 'modern-editorial', name: 'Modern Editorial', bg: '#FCFAF7', border: '#E5E0D8', textureClass: '' },
  { id: 'linen', name: 'Natural Linen', bg: '#F2ECE1', border: '#DED4C4', textureClass: 'paper-grain' },
  { id: 'recycled-paper', name: 'Recycled Fiber', bg: '#EDE7DC', border: '#D5CBB9', textureClass: 'paper-grain' },
];

export interface EnvelopeOption {
  id: EnvelopeStyleId;
  name: string;
  bodyColor: string;
  flapColor: string;
  innerColor: string;
  defaultSeal: string;
}

export const ENVELOPE_OPTIONS: EnvelopeOption[] = [
  { id: 'classic', name: 'Classic Ivory', bodyColor: '#EFE6D8', flapColor: '#E8DCCB', innerColor: '#FAF6F0', defaultSeal: '#A64D58' },
  { id: 'modern', name: 'Modern Minimal', bodyColor: '#F7F5F2', flapColor: '#EFECE7', innerColor: '#FFFFFF', defaultSeal: '#49352F' },
  { id: 'romantic', name: 'Romantic Blush', bodyColor: '#F4DCE0', flapColor: '#ECCFD4', innerColor: '#FDF6F7', defaultSeal: '#A64D58' },
  { id: 'floral', name: 'Botanical Sage', bodyColor: '#E3EAE2', flapColor: '#D6E0D5', innerColor: '#F6F8F5', defaultSeal: '#526B59' },
  { id: 'minimal', name: 'Warm Sand', bodyColor: '#E8D9C5', flapColor: '#DFCCB3', innerColor: '#F8F3EB', defaultSeal: '#C3A46B' },
  { id: 'vintage', name: 'Aged Kraft', bodyColor: '#DEC9AD', flapColor: '#D4BC9C', innerColor: '#F3E8D8', defaultSeal: '#8B3E48' },
  { id: 'dark-academia', name: 'Dark Espresso', bodyColor: '#3A2E2A', flapColor: '#302522', innerColor: '#4A3C37', defaultSeal: '#C3A46B' },
];

export const COLOR_PALETTE = [
  { name: 'Burgundy', value: '#A64D58' },
  { name: 'Rose', value: '#D99AA5' },
  { name: 'Lavender', value: '#8E7AB5' },
  { name: 'Forest Green', value: '#526B59' },
  { name: 'Muted Gold', value: '#C3A46B' },
  { name: 'Dark Brown', value: '#49352F' },
];

export const DECORATION_OPTIONS: { id: DecorationId; label: string }[] = [
  { id: 'ornamental-dividers', label: 'Ornamental Dividers' },
  { id: 'postal-stamps', label: 'Postal Stamps' },
  { id: 'washi-tape', label: 'Washi Tape' },
  { id: 'flowers', label: 'Botanical Flowers' },
  { id: 'hearts', label: 'Delicate Hearts' },
  { id: 'stars', label: 'Subtle Stars' },
  { id: 'butterflies', label: 'Butterflies' },
  { id: 'paper-clips', label: 'Brass Paper Clip' },
  { id: 'stickers', label: 'Wax & Seal Stickers' },
  { id: 'small-illustrations', label: 'Corner Flourishes' },
];

export const READING_LAYOUT_OPTIONS: { id: ReadingLayoutId; name: string; description: string }[] = [
  { id: 'classic', name: 'Classic Letter', description: 'Traditional date, greeting, body, and signature' },
  { id: 'romantic', name: 'Romantic Letter', description: 'Centered title, ornamental divider, soft accents' },
  { id: 'editorial', name: 'Editorial Letter', description: 'Strong typographic hierarchy and clean rules' },
  { id: 'journal', name: 'Journal Letter', description: 'Intimate notebook feel with handwritten touches' },
  { id: 'postcard', name: 'Postcard', description: 'Compact, split-inspired postal composition' },
  { id: 'dark-academia', name: 'Dark Academia', description: 'Moody candlelit contrast with gold accents' },
];

export const BACKGROUND_OPTIONS: { id: BackgroundStyleId; name: string; className: string; isDark?: boolean }[] = [
  { id: 'warm-ivory-desk', name: 'Warm Ivory Desk', className: 'bg-[#F5EFE5]' },
  { id: 'soft-blush', name: 'Soft Blush', className: 'bg-[#F9EFF1]' },
  { id: 'vintage-desk', name: 'Vintage Writing Desk', className: 'bg-[#EDE3D4]' },
  { id: 'minimal-neutral', name: 'Minimal Neutral', className: 'bg-[#F7F6F3]' },
  { id: 'floral-garden', name: 'Floral Garden', className: 'bg-[#EFF3EC]' },
  { id: 'dark-literary', name: 'Dark Literary', className: 'bg-[#1D1918]', isDark: true },
  { id: 'cozy-evening', name: 'Cozy Evening', className: 'bg-[#2A2321]', isDark: true },
];
