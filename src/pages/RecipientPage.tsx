import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Sparkles, Type, Eye, ArrowLeft, Flower2 } from 'lucide-react';
import { useLetter } from '../context/LetterContext';
import { BACKGROUND_OPTIONS } from '../data/designPresets';
import { LetterPaper } from '../components/reading/LetterPaper';
import type { EnvelopeStage } from '../components/envelope/Envelope3D';
import type { LetterDraft } from '../types/letter';
import { fetchSharedLetter } from '../services/letterCloudService';

const EnvelopeScene = lazy(() =>
  import('../components/envelope/EnvelopeScene').then((m) => ({ default: m.EnvelopeScene }))
);

export const RecipientPage: React.FC = () => {
  const { shareId } = useParams<{ shareId?: string }>();
  const [searchParams] = useSearchParams();
  const fromBouquet = searchParams.get('fromBouquet');
  const { draft: localDraft } = useLetter();
  const prefersReducedMotion = useReducedMotion();

  const [sharedDraft, setSharedDraft] = useState<LetterDraft | null>(null);
  const [loadingShared, setLoadingShared] = useState(Boolean(shareId && shareId !== 'demo'));
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!shareId || shareId === 'demo') return;
    setLoadingShared(true);
    fetchSharedLetter(shareId)
      .then((res) => {
        if (res) {
          setSharedDraft(res);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoadingShared(false));
  }, [shareId]);

  const draft = shareId && shareId !== 'demo' && sharedDraft ? sharedDraft : localDraft;

  const [stage, setStage] = useState<EnvelopeStage>('waiting');
  const [fontSizeOverride, setFontSizeOverride] = useState<'sm' | 'md' | 'lg' | undefined>(
    undefined
  );
  const [simplifiedView, setSimplifiedView] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const bgOption =
    BACKGROUND_OPTIONS.find((b) => b.id === draft.design.backgroundStyle) ??
    BACKGROUND_OPTIONS[0];

  const isReading = stage === 'reading';

  const startOpening = () => {
    if (stage !== 'waiting') return;
    if (prefersReducedMotion) {
      setStage('reading');
      return;
    }
    setStage('anticipation');
  };

  useEffect(() => {
    if (stage === 'waiting' || stage === 'reading') return;

    const timings: Partial<Record<EnvelopeStage, { next: EnvelopeStage; delay: number }>> = {
      anticipation: { next: 'seal-breaking', delay: 420 },
      'seal-breaking': { next: 'flap-opening', delay: 550 },
      'flap-opening': { next: 'letter-emerging', delay: 750 },
      'letter-emerging': { next: 'unfolding', delay: 850 },
      unfolding: { next: 'reading', delay: 650 },
    };

    const step = timings[stage];
    if (!step) return;

    const timer = window.setTimeout(() => {
      setStage(step.next);
    }, step.delay);

    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleReplay = () => {
    setStage('waiting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loadingShared) {
    return (
      <div className="min-h-screen bg-[#F5EFE5] flex items-center justify-center text-xs uppercase tracking-widest text-[#8B8177]">
        Opening letter…
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#F5EFE5] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="text-2xl font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
          This letter is no longer available
        </h1>
        <p className="text-sm text-[#8B8177]">The link may have expired or been revoked.</p>
        <Link to="/" className="px-5 py-2 rounded-full bg-[#A64D58] text-white text-xs uppercase tracking-wider">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${bgOption.className} ${
        bgOption.isDark ? 'text-[#EDE4D8]' : 'text-[#332923]'
      }`}
    >
      {/* Subtle top bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between">
        <Link
          to={fromBouquet ? `/bouquet/${fromBouquet}` : '/'}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] opacity-60 hover:opacity-100 transition-opacity"
        >
          {fromBouquet ? (
            <>
              <Flower2 className="w-3.5 h-3.5" />
              Return to Bouquet
            </>
          ) : (
            <>
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </>
          )}
        </Link>

        {isReading && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              title="Replay text animation"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border border-current/15 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Text
            </button>
            <button
              type="button"
              onClick={() =>
                setFontSizeOverride((prev) =>
                  prev === 'sm' ? 'md' : prev === 'md' ? 'lg' : 'sm'
                )
              }
              title="Adjust reading font size"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border border-current/15 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Type className="w-3.5 h-3.5" />
              Size
            </button>
            <button
              type="button"
              onClick={() => setSimplifiedView((v) => !v)}
              title="Toggle simplified reading view"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border transition-opacity cursor-pointer ${
                simplifiedView
                  ? 'border-current/40 opacity-100'
                  : 'border-current/15 opacity-75 hover:opacity-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {simplifiedView ? 'Full' : 'Simple'}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!isReading ? (
          <motion.main
            key="envelope-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 pb-12 text-center"
          >
            <div className="max-w-lg mx-auto mb-2">
              <p className="text-xs uppercase tracking-[0.22em] opacity-60 mb-3">
                {draft.recipientName ? `For ${draft.recipientName}` : 'A Personal Letter'}
              </p>
              <h1
                className="text-3xl sm:text-4xl font-medium mb-3"
                style={{ fontFamily: draft.design.headingFont }}
              >
                You have a letter waiting.
              </h1>
              <p className="text-sm sm:text-base opacity-75">
                {draft.senderName
                  ? `${draft.senderName} has written something just for you.`
                  : 'Someone has written something just for you.'}
              </p>
            </div>

            <div className="w-full max-w-xl my-2">
              <Suspense
                fallback={
                  <div className="h-[340px] flex items-center justify-center text-xs uppercase tracking-widest opacity-50">
                    Preparing envelope…
                  </div>
                }
              >
                <EnvelopeScene
                  envelopeStyle={draft.design.envelopeStyle}
                  sealColor={draft.design.sealColor}
                  stage={stage}
                  interactive={stage === 'waiting'}
                  onEnvelopeClick={startOpening}
                  className="h-[340px] sm:h-[400px] w-full"
                />
              </Suspense>
            </div>

            {stage === 'waiting' ? (
              <button
                type="button"
                onClick={startOpening}
                className="mt-2 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#A64D58] text-white text-sm font-medium tracking-wide shadow-md hover:bg-[#923F4A] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Open your letter
              </button>
            ) : (
              <p className="mt-4 text-xs uppercase tracking-[0.2em] opacity-60">
                Opening…
              </p>
            )}
          </motion.main>
        ) : (
          <motion.main
            key="reading-stage"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="px-4 sm:px-6 pt-6 pb-20"
          >
            <LetterPaper
              draft={draft}
              fontSizeOverride={fontSizeOverride}
              simplifiedView={simplifiedView}
              replayKey={replayKey}
            />

            {/* Stage 5: The Ending */}
            <footer className="max-w-[680px] mx-auto mt-12 text-center space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] opacity-55">
                Made especially for you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-current/20 text-xs uppercase tracking-wider opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Replay opening
                </button>
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A64D58] text-white text-xs uppercase tracking-wider hover:bg-[#923F4A] transition-colors"
                >
                  Write your own letter
                </Link>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};
