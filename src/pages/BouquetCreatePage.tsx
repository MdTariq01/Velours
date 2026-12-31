import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shuffle,
  Share2,
  Loader2,
  Copy,
  MailOpen,
  Flower2,
} from 'lucide-react';
import {
  ARRANGEMENT_STYLES,
  FLOWER_CATALOG,
  RIBBON_COLORS,
  RIBBON_STYLES,
  WRAPPING_STYLES,
} from '../data/flowers';
import type { BouquetConfig, BouquetGiftMode, FlowerVariety } from '../types/bouquet';
import { useLetter } from '../context/LetterContext';
import { saveAndShareBouquet } from '../services/bouquetCloudService';
import { FlowerIllustration, WrapIllustration } from '../components/bouquet/FlowerIllustration';
import { BouquetCanvas } from '../components/bouquet/BouquetCanvas';

const DEFAULT_BOUQUET: BouquetConfig = {
  id: 'bouquet-draft-1',
  name: 'A Little Something',
  flowers: [],
  arrangementStyle: 'classic-round',
  wrappingStyle: 'none',
  ribbonStyle: 'simple-bow',
  ribbonColor: '#C3A46B',
  giftTag: {
    senderName: 'Julian',
    message: 'Thinking of you today.',
    occasion: 'Just because',
  },
  giftMode: 'full-letter',
  hasAttachedLetter: true,
  seed: 42,
};

type StepId = 'flowers' | 'arrange' | 'wrap' | 'gift';

export const BouquetCreatePage: React.FC = () => {
  const { draft, updateDraft } = useLetter();
  const [letterModalOpen, setLetterModalOpen] = useState(false);
  const [config, setConfig] = useState<BouquetConfig>(() => {
    try {
      const saved = localStorage.getItem('velours_bouquet_draft_v1');
      if (saved) return JSON.parse(saved) as BouquetConfig;
    } catch {
      // ignore
    }
    return DEFAULT_BOUQUET;
  });

  const [step, setStep] = useState<StepId>('flowers');
  const [shareOpen, setShareOpen] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const updateConfig = (partial: Partial<BouquetConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem('velours_bouquet_draft_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const getQty = (varietyId: string) =>
    config.flowers.find((f) => f.varietyId === varietyId)?.quantity ?? 0;

  const setFlowerQty = (variety: FlowerVariety, delta: number) => {
    const existing = config.flowers.find((f) => f.varietyId === variety.id);
    const current = existing?.quantity ?? 0;
    const nextQty = Math.max(0, current + delta);

    let nextFlowers = config.flowers.filter((f) => f.varietyId !== variety.id);
    if (nextQty > 0) {
      nextFlowers = [
        ...nextFlowers,
        {
          varietyId: variety.id,
          color: existing?.color || variety.defaultColor,
          quantity: nextQty,
        },
      ];
    }
    updateConfig({ flowers: nextFlowers });
  };

  const setFlowerColor = (varietyId: string, hex: string) => {
    updateConfig({
      flowers: config.flowers.map((f) =>
        f.varietyId === varietyId ? { ...f, color: hex } : f
      ),
    });
  };

  const totalStems = config.flowers.reduce((sum, f) => sum + f.quantity, 0);

  const handleShare = async () => {
    setShareOpen(true);
    setSharing(true);
    setShareError(null);
    try {
      const res = await saveAndShareBouquet(
        config,
        config.giftMode === 'full-letter' ? draft : undefined
      );
      setShareUrl(res.shareUrl);
    } catch (err) {
      setShareError(err instanceof Error ? err.message : 'Failed to share bouquet.');
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EFE5] pb-16">
      <div className="border-b border-[#E8D9C5] bg-[#FAF7F2]/90 backdrop-blur-xs sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Flower2 className="w-4 h-4 text-[#A64D58]" />
            <h1 className="text-sm font-medium text-[#332923]">Digital Bouquet Atelier</h1>
            <span className="text-xs text-[#8B8177]">({totalStems} stems)</span>
            {totalStems > 0 && (
              <button
                type="button"
                onClick={() => updateConfig({ flowers: [] })}
                className="text-xs text-[#A64D58] hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/bouquet/demo"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#49352F]/25 text-xs font-medium text-[#332923] hover:bg-white"
            >
              <MailOpen className="w-3.5 h-3.5" />
              Preview Gift
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#A64D58] text-white text-xs font-medium hover:bg-[#923F4A] cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Save &amp; Share
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 items-start">
          {/* Left: Illustrated Selection & Customization */}
          <div className="space-y-5 order-2 lg:order-1">
            <div className="flex border border-[#E8D9C5] rounded-md bg-[#FAF7F2] overflow-x-auto">
              {[
                { id: 'flowers', label: '1. Flowers' },
                { id: 'arrange', label: '2. Arrange' },
                { id: 'wrap', label: '3. Wrap & Ribbon' },
                { id: 'gift', label: '4. Card / Letter' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setStep(t.id as StepId)}
                  className={`flex-1 px-3 py-2.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                    step === t.id
                      ? 'bg-white text-[#A64D58] border-b-2 border-[#A64D58]'
                      : 'text-[#8B8177] hover:text-[#332923]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {step === 'flowers' && (
              <div className="p-5 rounded-md border border-[#E8D9C5] bg-[#FAF7F2]/80">
                <p className="text-xs text-[#8B8177] mb-5 text-center">
                  Tap any bloom to add it to your bouquet. Tap (−) to remove one.
                </p>
                <div className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible pb-2">
                  {FLOWER_CATALOG.map((flower) => {
                    const qty = getQty(flower.id);
                    const selectedColor =
                      config.flowers.find((f) => f.varietyId === flower.id)?.color ||
                      flower.defaultColor;

                    return (
                      <div
                        key={flower.id}
                        className="flex flex-col items-center text-center shrink-0 w-24 lg:w-auto"
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setFlowerQty(flower, 1)}
                            title={`Add ${flower.name}`}
                            className="p-2 rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                          >
                            <FlowerIllustration
                              type={flower.geometryType}
                              color={selectedColor}
                              className="w-16 h-16"
                            />
                          </button>

                          {qty > 0 && (
                            <>
                              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#526B59] text-white text-[11px] font-medium flex items-center justify-center shadow-xs pointer-events-none">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setFlowerQty(flower, -1)}
                                aria-label={`Remove one ${flower.name}`}
                                className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white border border-[#E8D9C5] text-[#332923] text-xs font-medium flex items-center justify-center shadow-xs hover:border-[#A64D58] cursor-pointer"
                              >
                                −
                              </button>
                            </>
                          )}
                        </div>

                        <span className="mt-1.5 text-xs font-medium text-[#332923]">
                          {flower.name}
                        </span>

                        {flower.availableColors.length > 1 && qty > 0 && (
                          <div className="flex items-center gap-1 mt-1">
                            {flower.availableColors.map((c) => (
                              <button
                                key={c.hex}
                                type="button"
                                onClick={() => setFlowerColor(flower.id, c.hex)}
                                title={c.name}
                                className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                                  selectedColor === c.hex
                                    ? 'border-[#332923] scale-110'
                                    : 'border-black/15'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 'arrange' && (
              <div className="p-5 rounded-md border border-[#E8D9C5] bg-white/80 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#8B8177]">
                    Arrangement Style
                  </span>
                  <button
                    type="button"
                    onClick={() => updateConfig({ seed: config.seed + 7 })}
                    className="inline-flex items-center gap-1.5 text-xs text-[#A64D58] hover:underline cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Regenerate
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {ARRANGEMENT_STYLES.map((arr) => (
                    <button
                      key={arr.id}
                      type="button"
                      onClick={() => updateConfig({ arrangementStyle: arr.id })}
                      className={`p-3 rounded border text-left cursor-pointer ${
                        config.arrangementStyle === arr.id
                          ? 'border-[#A64D58] bg-[#FBF0F2]/50'
                          : 'border-[#E8D9C5] bg-white'
                      }`}
                    >
                      <div className="text-xs font-medium text-[#332923]">{arr.name}</div>
                      <div className="text-[11px] text-[#8B8177]">{arr.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 'wrap' && (
              <div className="p-5 rounded-md border border-[#E8D9C5] bg-white/80 space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                    Wrap Style
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {WRAPPING_STYLES.map((w) => {
                      const selected = config.wrappingStyle === w.id;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => updateConfig({ wrappingStyle: w.id })}
                          className="p-2 rounded text-center transition-transform hover:scale-105 cursor-pointer"
                        >
                          <WrapIllustration color={w.color} accent={w.accent} />
                          <span className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-[#332923]">
                            {selected && (
                              <span className="w-2 h-2 rounded-full bg-[#526B59]" />
                            )}
                            {w.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                      Ribbon Style
                    </label>
                    <select
                      value={config.ribbonStyle}
                      onChange={(e) =>
                        updateConfig({ ribbonStyle: e.target.value as BouquetConfig['ribbonStyle'] })
                      }
                      className="w-full px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white"
                    >
                      {RIBBON_STYLES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                      Ribbon Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {RIBBON_COLORS.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => updateConfig({ ribbonColor: c.hex })}
                          title={c.name}
                          className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                            config.ribbonColor === c.hex
                              ? 'border-[#332923] scale-110'
                              : 'border-white shadow-xs'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 'gift' && (
              <div className="p-5 rounded-md border border-[#E8D9C5] bg-white/80 space-y-5">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#8B8177] mb-1">From</label>
                    <input
                      type="text"
                      value={config.giftTag.senderName}
                      onChange={(e) =>
                        updateConfig({
                          giftTag: { ...config.giftTag, senderName: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8B8177] mb-1">
                      Short Dedication
                    </label>
                    <input
                      type="text"
                      value={config.giftTag.message}
                      onChange={(e) =>
                        updateConfig({
                          giftTag: { ...config.giftTag, message: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-[#8B8177]">
                    Pair with a Letter
                  </label>
                  <div className="grid sm:grid-cols-3 gap-2">
                    {[
                      { id: 'bouquet-only', label: 'Bouquet Only' },
                      { id: 'greeting-card', label: 'Greeting Card' },
                      { id: 'full-letter', label: 'Full Digital Letter' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          updateConfig({
                            giftMode: m.id as BouquetGiftMode,
                            hasAttachedLetter: m.id === 'full-letter',
                          })
                        }
                        className={`p-2.5 rounded border text-xs font-medium cursor-pointer ${
                          config.giftMode === m.id
                            ? 'border-[#A64D58] bg-[#FBF0F2]/60 text-[#A64D58]'
                            : 'border-[#E8D9C5] bg-white text-[#332923]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {config.giftMode === 'full-letter' && (
                  <div className="p-3.5 rounded bg-[#FAF7F2] border border-[#E8D9C5] flex items-center justify-between gap-3">
                    <div className="text-xs">
                      <div className="font-medium text-[#332923]">
                        Separate Letter: “{draft.subject || 'Untitled'}”
                      </div>
                      <div className="text-[#8B8177]">
                        For {draft.recipientName || 'Someone Special'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLetterModalOpen(true)}
                      className="px-3.5 py-1.5 rounded-full border border-[#49352F]/25 text-xs font-medium text-[#332923] hover:bg-white cursor-pointer"
                    >
                      Edit Letter
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Central Illustrated Bouquet Preview */}
          <div className="lg:sticky lg:top-36 order-1 lg:order-2">
            <div className="mb-2 flex items-center justify-between text-xs text-[#8B8177]">
              <span className="uppercase tracking-widest">Illustrated Bouquet</span>
              <span>{totalStems} stems</span>
            </div>
            <div className="rounded-md border border-[#E8D9C5] bg-[#FAF7F2]/80 p-4 sm:p-6">
              <BouquetCanvas config={config} />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Letter Editor Modal */}
      {letterModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit attached letter"
        >
          <div className="bg-[#FAF7F2] border border-[#E8D9C5] rounded-md max-w-xl w-full max-h-[88vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2
                className="text-xl font-medium text-[#332923]"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                Write Your Attached Letter
              </h2>
              <button
                type="button"
                onClick={() => setLetterModalOpen(false)}
                className="text-xs text-[#8B8177] hover:text-[#332923] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  To
                </label>
                <input
                  type="text"
                  value={draft.recipientName}
                  onChange={(e) => updateDraft({ recipientName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  From
                </label>
                <input
                  type="text"
                  value={draft.senderName}
                  onChange={(e) => updateDraft({ senderName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                Subject
              </label>
              <input
                type="text"
                value={draft.subject}
                onChange={(e) => updateDraft({ subject: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                Greeting
              </label>
              <input
                type="text"
                value={draft.greeting}
                onChange={(e) => updateDraft({ greeting: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                Message
              </label>
              <textarea
                rows={6}
                value={
                  draft.message?.content
                    ?.map((b) => b.content?.map((c) => c.text ?? '').join('') ?? '')
                    .join('\n\n') ?? ''
                }
                onChange={(e) =>
                  updateDraft({
                    message: {
                      type: 'doc',
                      content: e.target.value.split('\n\n').map((para) => ({
                        type: 'paragraph',
                        content: para ? [{ type: 'text', text: para }] : [],
                      })),
                    },
                  })
                }
                className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white leading-relaxed"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  Closing
                </label>
                <input
                  type="text"
                  value={draft.closing ?? ''}
                  onChange={(e) => updateDraft({ closing: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  Signature
                </label>
                <input
                  type="text"
                  value={draft.signature ?? ''}
                  onChange={(e) => updateDraft({ signature: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                to="/create?fromBouquet=1"
                className="text-xs text-[#A64D58] hover:underline"
              >
                Open full stationery studio →
              </Link>
              <button
                type="button"
                onClick={() => setLetterModalOpen(false)}
                className="px-6 py-2 rounded-full bg-[#A64D58] text-white text-xs font-medium hover:bg-[#923F4A] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FAF7F2] border border-[#E8D9C5] rounded-md max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2
              className="text-xl font-medium text-[#332923]"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Share Your Bouquet
            </h2>
            {sharing && (
              <div className="flex items-center gap-2 text-sm text-[#8B8177]">
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving bouquet &amp; generating link…
              </div>
            )}
            {shareError && (
              <div className="p-3 rounded bg-[#FBF0F2] border border-[#A64D58]/30 text-xs text-[#A64D58]">
                {shareError}
              </div>
            )}
            {shareUrl && (
              <div className="space-y-3">
                <p className="text-xs text-[#49352F]/80">
                  Your recipient will see the illustrated bouquet first:
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(shareUrl);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#49352F] text-white text-xs cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            )}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="px-4 py-1.5 rounded-full border border-[#E8D9C5] text-xs text-[#332923] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
