import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MailOpen } from 'lucide-react';
import type { BouquetConfig } from '../types/bouquet';
import type { LetterDraft } from '../types/letter';
import { useLetter } from '../context/LetterContext';
import { fetchSharedBouquet } from '../services/bouquetCloudService';
import { BouquetCanvas } from '../components/bouquet/BouquetCanvas';

const DEMO_BOUQUET: BouquetConfig = {
  id: 'demo-bouquet',
  name: 'A Little Something',
  flowers: [
    { varietyId: 'pink-rose', color: '#DF8B9E', quantity: 2 },
    { varietyId: 'peony', color: '#E6A2B4', quantity: 2 },
    { varietyId: 'anemone', color: '#8B74BD', quantity: 1 },
    { varietyId: 'daisy', color: '#FFFFFF', quantity: 2 },
    { varietyId: 'eucalyptus', color: '#6D8B74', quantity: 3 },
  ],
  arrangementStyle: 'classic-round',
  wrappingStyle: 'blush',
  ribbonStyle: 'simple-bow',
  ribbonColor: '#A64D58',
  giftTag: { senderName: 'Julian', message: 'Thinking of you today.' },
  giftMode: 'full-letter',
  hasAttachedLetter: true,
  seed: 42,
};

export const BouquetRecipientPage: React.FC = () => {
  const { shareId } = useParams<{ shareId?: string }>();
  const navigate = useNavigate();
  const { draft: localDraft } = useLetter();
  const [letterPulled, setLetterPulled] = useState(false);

  const [config, setConfig] = useState<BouquetConfig>(() => {
    if (shareId === 'demo') {
      try {
        const saved = localStorage.getItem('velours_bouquet_draft_v1');
        if (saved) return JSON.parse(saved) as BouquetConfig;
      } catch {
        // ignore
      }
    }
    return DEMO_BOUQUET;
  });

  const [letter, setLetter] = useState<LetterDraft | null>(localDraft);
  const [loading, setLoading] = useState(Boolean(shareId && shareId !== 'demo'));
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!shareId || shareId === 'demo') return;
    setLoading(true);
    fetchSharedBouquet(shareId)
      .then((res) => {
        if (res) {
          setConfig(res.config);
          setLetter(res.letter);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [shareId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EFE5] flex items-center justify-center text-xs uppercase tracking-widest text-[#8B8177]">
        Unwrapping your bouquet…
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#F5EFE5] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1
          className="text-2xl font-medium text-[#332923]"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          This bouquet is no longer available
        </h1>
        <Link
          to="/"
          className="px-5 py-2 rounded-full bg-[#A64D58] text-white text-xs uppercase tracking-wider"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const letterRoute =
    letter?.shareId ? `/open/${letter.shareId}` : '/open/demo';

  const handleOpenLetter = () => {
    if (letterPulled) return;
    setLetterPulled(true);
    window.setTimeout(() => {
      navigate(`${letterRoute}?fromBouquet=${encodeURIComponent(shareId || 'demo')}`);
    }, 1450);
  };

  return (
    <div className="min-h-screen bg-[#F5EFE5] text-[#332923] pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] opacity-65 hover:opacity-100"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </Link>
      </div>

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="max-w-3xl mx-auto px-4 pt-6 text-center"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-[#A64D58] mb-2">
          A Digital Bouquet
        </p>
        <h1
          className="text-3xl sm:text-4xl font-medium mb-2"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          {config.giftTag.senderName
            ? `From ${config.giftTag.senderName}`
            : 'Especially for you'}
        </h1>
        {config.giftTag.message && (
          <p className="text-sm sm:text-base text-[#49352F]/80 italic mb-6">
            “{config.giftTag.message}”
          </p>
        )}

        <BouquetCanvas
          config={config}
          letterPulled={letterPulled}
          onLetterClick={config.giftMode === 'full-letter' && letter ? handleOpenLetter : undefined}
          className="w-full max-w-[440px] mx-auto"
        />

        {config.giftMode === 'full-letter' && letter ? (
          <div className="mt-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8B8177]">
              There&apos;s a letter for you.
            </p>
            <button
              type="button"
              onClick={handleOpenLetter}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#A64D58] text-white text-sm font-medium shadow-md hover:bg-[#923F4A] transition-colors cursor-pointer"
            >
              <MailOpen className="w-4 h-4" />
              Open Your Letter
            </button>
          </div>
        ) : (
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[#8B8177]">
            Made especially for you
          </p>
        )}
      </motion.main>
    </div>
  );
};
