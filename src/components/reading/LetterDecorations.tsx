import React from 'react';
import { Heart, Sparkles, Flower2, Feather } from 'lucide-react';
import type { DecorationId } from '../../types/letter';

interface LetterDecorationsProps {
  decorations: DecorationId[];
  accentColor: string;
}

export const LetterDecorations: React.FC<LetterDecorationsProps> = ({
  decorations,
  accentColor,
}) => {
  const has = (id: DecorationId) => decorations.includes(id);

  return (
    <>
      {has('washi-tape') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 opacity-70 -rotate-2 shadow-xs"
          style={{
            backgroundColor: accentColor,
            maskImage: 'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
          }}
        />
      )}

      {has('paper-clips') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-10 w-6 h-14 rounded-full border-2 opacity-75"
          style={{ borderColor: '#C3A46B' }}
        />
      )}

      {has('postal-stamps') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-6 w-14 h-16 border border-dashed flex flex-col items-center justify-center opacity-70 rotate-3"
          style={{ borderColor: accentColor, color: accentColor }}
        >
          <span className="text-[9px] uppercase tracking-widest font-medium">Post</span>
          <Feather className="w-4 h-4 my-0.5" />
          <span className="text-[8px] tracking-wider">ATELIER</span>
        </div>
      )}

      {has('flowers') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-6 opacity-35"
          style={{ color: accentColor }}
        >
          <Flower2 className="w-7 h-7" />
        </div>
      )}

      {has('hearts') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-8 opacity-40"
          style={{ color: accentColor }}
        >
          <Heart className="w-5 h-5 fill-current" />
        </div>
      )}

      {has('stars') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-7 left-7 opacity-40"
          style={{ color: accentColor }}
        >
          <Sparkles className="w-5 h-5" />
        </div>
      )}

      {has('butterflies') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-8 left-8 text-xs opacity-45 tracking-widest"
          style={{ color: accentColor }}
        >
          ❦
        </div>
      )}
    </>
  );
};
