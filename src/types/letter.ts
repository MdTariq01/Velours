import type { JSONContent } from '@tiptap/react';

export type PaperStyleId =
  | 'warm-ivory'
  | 'handmade-cotton'
  | 'aged-parchment'
  | 'white'
  | 'blush'
  | 'lavender'
  | 'botanical-floral'
  | 'vintage-cream'
  | 'dark-literary'
  | 'modern-editorial'
  | 'linen'
  | 'recycled-paper';

export type EnvelopeStyleId =
  | 'classic'
  | 'modern'
  | 'romantic'
  | 'floral'
  | 'minimal'
  | 'vintage'
  | 'dark-academia';

export type ReadingLayoutId =
  | 'classic'
  | 'romantic'
  | 'editorial'
  | 'journal'
  | 'postcard'
  | 'dark-academia';

export type BackgroundStyleId =
  | 'warm-ivory-desk'
  | 'soft-blush'
  | 'vintage-desk'
  | 'minimal-neutral'
  | 'floral-garden'
  | 'dark-literary'
  | 'cozy-evening';

export type DecorationId =
  | 'hearts'
  | 'stars'
  | 'flowers'
  | 'butterflies'
  | 'stickers'
  | 'postal-stamps'
  | 'washi-tape'
  | 'paper-clips'
  | 'ornamental-dividers'
  | 'small-illustrations';

export type TypographyAnimationPreset =
  | 'none'
  | 'typewriter'
  | 'handwriting'
  | 'char-by-char'
  | 'word-by-word'
  | 'line-by-line'
  | 'fade-in'
  | 'soft-upward'
  | 'blur-to-clear'
  | 'cinematic'
  | 'highlighted'
  | 'gentle-float';

export type TypographyAnimationScope =
  | 'all'
  | 'heading'
  | 'greeting'
  | 'body'
  | 'signature';

export interface TypographyAnimationConfig {
  preset: TypographyAnimationPreset;
  speed: 'slow' | 'normal' | 'fast';
  startDelayMs: number;
  scope: TypographyAnimationScope;
  repeat: boolean;
  signatureDraw: boolean;
}

export type MediaType = 'image' | 'video' | 'audio' | 'voice';

export type ImagePresentationStyle =
  | 'polaroid'
  | 'vintage'
  | 'film-strip'
  | 'scrapbook'
  | 'editorial'
  | 'romantic'
  | 'full-width'
  | 'side-by-side';

export type VideoPresentationStyle =
  | 'cinematic'
  | 'vintage-film'
  | 'minimal'
  | 'scrapbook'
  | 'full-width';

export type AudioPresentationStyle =
  | 'cassette'
  | 'vinyl'
  | 'minimal'
  | 'romantic'
  | 'album'
  | 'compact';

export interface LetterMediaItem {
  id: string;
  type: MediaType;
  url: string;
  storagePath?: string;
  filename: string;
  mimeType: string;
  fileSize: number;
  durationSec?: number;
  caption?: string;
  title?: string;
  artist?: string;
  presentationStyle: string;
  displayOrder: number;
  isBackgroundMusic?: boolean;
}

export interface LetterDesign {
  paperStyle: PaperStyleId;
  typographyPreset: string;
  headingFont: string;
  bodyFont: string;
  signatureFont: string;
  fontSize: 'sm' | 'md' | 'lg';
  lineSpacing: 'normal' | 'relaxed' | 'loose';
  textAlign: 'left' | 'center';
  textColor: string;
  accentColor: string;
  envelopeStyle: EnvelopeStyleId;
  sealColor: string;
  decorations: DecorationId[];
  readingLayout: ReadingLayoutId;
  backgroundStyle: BackgroundStyleId;
  typographyAnimation?: TypographyAnimationConfig;
}

export interface LetterDraft {
  id: string;
  recipientName: string;
  senderName: string;
  subject: string;
  greeting: string;
  message: JSONContent;
  date?: string;
  closing?: string;
  signature?: string;
  personalQuote?: string;
  hiddenNote?: string;
  templateId: string;
  design: LetterDesign;
  media?: LetterMediaItem[];
  cloudId?: string;
  shareId?: string;
  updatedAt: string;
}

export interface TypographyPreset {
  id: string;
  name: string;
  description: string;
  headingFont: string;
  bodyFont: string;
  signatureFont: string;
}

export interface LetterTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  occasions: string[];
  styleTag: string;
  borderStyle: 'none' | 'fine-double' | 'ornamental' | 'dashed-postal' | 'botanical' | 'editorial-rule';
  design: LetterDesign;
}
