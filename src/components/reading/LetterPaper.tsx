import React, { useState } from 'react';
import type { LetterDraft } from '../../types/letter';
import { PAPER_OPTIONS } from '../../data/designPresets';
import { RichTextRenderer } from './RichTextRenderer';
import { LetterDecorations } from './LetterDecorations';
import { AnimatedSignature, AnimatedText } from './AnimatedText';
import { MediaGallery } from './MediaGallery';
import { Lock, Unlock } from 'lucide-react';

interface LetterPaperProps {
  draft: LetterDraft;
  fontSizeOverride?: 'sm' | 'md' | 'lg';
  simplifiedView?: boolean;
  replayKey?: number;
  className?: string;
}

export const LetterPaper: React.FC<LetterPaperProps> = ({
  draft,
  fontSizeOverride,
  simplifiedView = false,
  replayKey = 0,
  className = '',
}) => {
  const [noteRevealed, setNoteRevealed] = useState(false);
  const { design } = draft;
  const paper = PAPER_OPTIONS.find((p) => p.id === design.paperStyle) ?? PAPER_OPTIONS[0];

  const activeSize = fontSizeOverride || design.fontSize;
  const sizeClass =
    activeSize === 'sm'
      ? 'text-[15px]'
      : activeSize === 'lg'
        ? 'text-[19px]'
        : 'text-[17px]';

  const leadingClass =
    design.lineSpacing === 'normal'
      ? 'leading-relaxed'
      : design.lineSpacing === 'loose'
        ? 'leading-[2]'
        : 'leading-[1.82]';

  const isCentered = design.readingLayout === 'romantic' || design.textAlign === 'center';
  const isPostcard = design.readingLayout === 'postcard';
  const isEditorial = design.readingLayout === 'editorial';
  const hasDivider = design.decorations.includes('ornamental-dividers');

  return (
    <article
      className={`relative mx-auto w-full max-w-[680px] rounded-[3px] shadow-[0_20px_60px_-15px_rgba(51,41,35,0.16)] border transition-colors duration-300 ${
        simplifiedView ? '' : paper.textureClass
      } ${className}`}
      style={{
        backgroundColor: paper.bg,
        borderColor: paper.border,
        color: design.textColor,
      }}
    >
      {/* Inner frame for classic / dark-academia */}
      {(design.readingLayout === 'classic' || design.readingLayout === 'dark-academia') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-5 border opacity-25"
          style={{ borderColor: design.accentColor }}
        />
      )}

      {!simplifiedView && (
        <LetterDecorations decorations={design.decorations} accentColor={design.accentColor} />
      )}

      <div className="relative z-10 px-7 py-10 sm:px-14 sm:py-16">
        {/* Date */}
        {draft.date && (
          <div
            className={`text-xs uppercase tracking-[0.18em] opacity-65 mb-6 ${
              isCentered ? 'text-center' : 'text-right'
            }`}
          >
            {draft.date}
          </div>
        )}

        {/* Subject / Title */}
        {draft.subject && (
          <header className={`${isCentered ? 'text-center' : 'text-left'} mb-6`}>
            <h1
              className={`${
                isEditorial ? 'text-3xl sm:text-4xl tracking-tight' : 'text-2xl sm:text-3xl'
              } font-medium leading-snug`}
              style={{ fontFamily: design.headingFont }}
            >
              <AnimatedText text={draft.subject} config={design.typographyAnimation} area="heading" replayKey={replayKey} />
            </h1>
            {isEditorial && (
              <div
                className="mt-4 h-[1px] w-16 opacity-60"
                style={{ backgroundColor: design.accentColor }}
              />
            )}
          </header>
        )}

        {hasDivider && (
          <div
            className="flex items-center justify-center gap-3 my-6 opacity-50"
            style={{ color: design.accentColor }}
            aria-hidden="true"
          >
            <span className="h-[1px] w-12 bg-current" />
            <span className="text-xs">✦</span>
            <span className="h-[1px] w-12 bg-current" />
          </div>
        )}

        {/* Postcard split layout or standard flow */}
        <div className={isPostcard ? 'grid sm:grid-cols-[1.4fr_1fr] gap-8 items-start' : ''}>
          <div>
            {/* Greeting */}
            {draft.greeting && (
              <p
                className={`text-xl sm:text-2xl mb-6 ${isCentered ? 'text-center' : 'text-left'}`}
                style={{ fontFamily: design.signatureFont, color: design.accentColor }}
              >
                <AnimatedText text={draft.greeting} config={design.typographyAnimation} area="greeting" replayKey={replayKey} />
              </p>
            )}

            {/* Main Body */}
            <div
              className={`${sizeClass} ${leadingClass} ${
                isCentered ? 'text-center' : 'text-left'
              }`}
              style={{ fontFamily: design.bodyFont }}
            >
              <RichTextRenderer
                content={draft.message}
                animationConfig={design.typographyAnimation}
                replayKey={replayKey}
              />
            </div>

            {/* Personal Quote */}
            {draft.personalQuote && (
              <blockquote
                className={`mt-8 py-3 px-5 border-l-2 italic opacity-80 text-sm sm:text-base ${
                  isCentered ? 'mx-auto max-w-md border-l-0 border-y' : ''
                }`}
                style={{
                  borderColor: design.accentColor,
                  fontFamily: design.headingFont,
                }}
              >
                {draft.personalQuote}
              </blockquote>
            )}

            {/* Closing & Signature */}
            {(draft.closing || draft.signature) && (
              <footer className={`mt-10 ${isCentered ? 'text-center' : 'text-left'}`}>
                {draft.closing && (
                  <p
                    className="text-sm sm:text-base opacity-80 mb-2"
                    style={{ fontFamily: design.bodyFont }}
                  >
                    {draft.closing}
                  </p>
                )}
                {draft.signature && (
                  <AnimatedSignature
                    signature={draft.signature}
                    accentColor={design.accentColor}
                    fontFamily={design.signatureFont}
                    drawEnabled={design.typographyAnimation?.signatureDraw ?? true}
                    replayKey={replayKey}
                  />
                )}
              </footer>
            )}
          </div>

          {isPostcard && (
            <div
              className="border-t sm:border-t-0 sm:border-l pt-6 sm:pt-0 sm:pl-6 text-xs space-y-3 opacity-80"
              style={{ borderColor: paper.border }}
            >
              <div className="uppercase tracking-widest text-[10px] opacity-60">To</div>
              <div className="font-medium text-sm">{draft.recipientName || 'Someone Special'}</div>
              <div className="uppercase tracking-widest text-[10px] opacity-60 pt-2">From</div>
              <div className="font-medium text-sm">{draft.senderName || 'A Friend'}</div>
            </div>
          )}
        </div>

        {/* Multimedia & Memories */}
        {draft.media && draft.media.length > 0 && (
          <MediaGallery media={draft.media} accentColor={design.accentColor} />
        )}

        {/* Hidden Surprise Note */}
        {draft.hiddenNote && (
          <div className="mt-10 pt-6 border-t border-current/10 text-center">
            {!noteRevealed ? (
              <button
                type="button"
                onClick={() => setNoteRevealed(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                style={{ color: design.accentColor }}
              >
                <Lock className="w-3.5 h-3.5" />
                Reveal hidden postscript
              </button>
            ) : (
              <div className="space-y-1.5">
                <div
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] opacity-65"
                  style={{ color: design.accentColor }}
                >
                  <Unlock className="w-3 h-3" />
                  Postscript
                </div>
                <p
                  className="text-sm italic opacity-90"
                  style={{ fontFamily: design.bodyFont }}
                >
                  {draft.hiddenNote}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
