import React, { useState } from 'react';
import { useLetter } from '../../context/LetterContext';
import {
  BACKGROUND_OPTIONS,
  COLOR_PALETTE,
  DECORATION_OPTIONS,
  ENVELOPE_OPTIONS,
  PAPER_OPTIONS,
  READING_LAYOUT_OPTIONS,
} from '../../data/designPresets';
import { FONT_OPTIONS, TYPOGRAPHY_PRESETS } from '../../data/typographyPresets';
import type { DecorationId, TypographyAnimationPreset, TypographyAnimationScope } from '../../types/letter';

type TabId = 'paper' | 'typography' | 'motion' | 'envelope' | 'decorations';

export const CustomizationPanel: React.FC = () => {
  const { draft, updateDesign } = useLetter();
  const { design } = draft;
  const [activeTab, setActiveTab] = useState<TabId>('paper');

  const toggleDecoration = (id: DecorationId) => {
    const exists = design.decorations.includes(id);
    const next = exists
      ? design.decorations.filter((d) => d !== id)
      : [...design.decorations, id];
    updateDesign({ decorations: next });
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: 'paper', label: 'Paper & Mood' },
    { id: 'typography', label: 'Typography' },
    { id: 'motion', label: 'Text Motion' },
    { id: 'envelope', label: 'Envelope' },
    { id: 'decorations', label: 'Details' },
  ];

  return (
    <div className="border border-[#E8D9C5] rounded-md bg-white/70 overflow-hidden">
      <div className="flex border-b border-[#E8D9C5] bg-[#FAF7F2] overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'border-b-2 border-[#A64D58] text-[#332923] bg-white/80'
                : 'text-[#8B8177] hover:text-[#332923]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-5">
        {activeTab === 'paper' && (
          <>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2.5">
                Stationery Paper
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {PAPER_OPTIONS.map((paper) => {
                  const selected = design.paperStyle === paper.id;
                  return (
                    <button
                      key={paper.id}
                      type="button"
                      onClick={() =>
                        updateDesign({
                          paperStyle: paper.id,
                          textColor: paper.isDark ? '#EDE4D8' : '#332923',
                        })
                      }
                      className={`p-2 rounded border text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#A64D58] ring-1 ring-[#A64D58]'
                          : 'border-[#E8D9C5] hover:border-[#8B8177]'
                      }`}
                    >
                      <span
                        className="block w-full h-6 rounded-xs border border-black/10 mb-1.5"
                        style={{ backgroundColor: paper.bg }}
                      />
                      <span className="block text-[11px] font-medium truncate text-[#332923]">
                        {paper.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2.5">
                Accent Color
              </label>
              <div className="flex flex-wrap gap-2.5">
                {COLOR_PALETTE.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => updateDesign({ accentColor: c.value, sealColor: c.value })}
                    title={c.name}
                    className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                      design.accentColor === c.value
                        ? 'border-[#332923] scale-110'
                        : 'border-white shadow-xs'
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                Reading Layout & Atmosphere
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                <select
                  value={design.readingLayout}
                  onChange={(e) =>
                    updateDesign({ readingLayout: e.target.value as typeof design.readingLayout })
                  }
                  className="w-full px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white text-[#332923]"
                  aria-label="Reading layout"
                >
                  {READING_LAYOUT_OPTIONS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
                <select
                  value={design.backgroundStyle}
                  onChange={(e) =>
                    updateDesign({
                      backgroundStyle: e.target.value as typeof design.backgroundStyle,
                    })
                  }
                  className="w-full px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white text-[#332923]"
                  aria-label="Atmosphere background"
                >
                  {BACKGROUND_OPTIONS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {activeTab === 'typography' && (
          <>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                Curated Font Pairing
              </label>
              <div className="grid sm:grid-cols-2 gap-2">
                {TYPOGRAPHY_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      updateDesign({
                        typographyPreset: preset.id,
                        headingFont: preset.headingFont,
                        bodyFont: preset.bodyFont,
                        signatureFont: preset.signatureFont,
                      })
                    }
                    className={`p-2.5 rounded border text-left transition-all cursor-pointer ${
                      design.typographyPreset === preset.id
                        ? 'border-[#A64D58] bg-[#FBF0F2]/40'
                        : 'border-[#E8D9C5] hover:border-[#8B8177]'
                    }`}
                  >
                    <div className="text-xs font-medium text-[#332923]">{preset.name}</div>
                    <div className="text-[11px] text-[#8B8177] truncate">{preset.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] text-[#8B8177] mb-1">Heading Font</label>
                <select
                  value={design.headingFont}
                  onChange={(e) => updateDesign({ headingFont: e.target.value })}
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                >
                  {FONT_OPTIONS.heading.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-[#8B8177] mb-1">Body Font</label>
                <select
                  value={design.bodyFont}
                  onChange={(e) => updateDesign({ bodyFont: e.target.value })}
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                >
                  {FONT_OPTIONS.body.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-[#8B8177] mb-1">Signature Font</label>
                <select
                  value={design.signatureFont}
                  onChange={(e) => updateDesign({ signatureFont: e.target.value })}
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                >
                  {FONT_OPTIONS.signature.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <div>
                <span className="block text-[11px] text-[#8B8177] mb-1">Text Size</span>
                <div className="inline-flex rounded border border-[#E8D9C5] overflow-hidden">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateDesign({ fontSize: sz })}
                      className={`px-3 py-1 text-xs uppercase cursor-pointer ${
                        design.fontSize === sz
                          ? 'bg-[#49352F] text-white'
                          : 'bg-white text-[#332923]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[11px] text-[#8B8177] mb-1">Alignment</span>
                <div className="inline-flex rounded border border-[#E8D9C5] overflow-hidden">
                  {(['left', 'center'] as const).map((al) => (
                    <button
                      key={al}
                      type="button"
                      onClick={() => updateDesign({ textAlign: al })}
                      className={`px-3 py-1 text-xs capitalize cursor-pointer ${
                        design.textAlign === al
                          ? 'bg-[#49352F] text-white'
                          : 'bg-white text-[#332923]'
                      }`}
                    >
                      {al}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'motion' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#8B8177] mb-2">
                Typography Animation Preset
              </label>
              <select
                value={design.typographyAnimation?.preset ?? 'soft-upward'}
                onChange={(e) =>
                  updateDesign({
                    typographyAnimation: {
                      preset: e.target.value as TypographyAnimationPreset,
                      speed: design.typographyAnimation?.speed ?? 'normal',
                      startDelayMs: design.typographyAnimation?.startDelayMs ?? 0,
                      scope: design.typographyAnimation?.scope ?? 'all',
                      repeat: design.typographyAnimation?.repeat ?? false,
                      signatureDraw: design.typographyAnimation?.signatureDraw ?? true,
                    },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white text-[#332923]"
              >
                <option value="none">None (Static)</option>
                <option value="typewriter">Typewriter Reveal</option>
                <option value="handwriting">Handwriting Reveal</option>
                <option value="char-by-char">Character-by-Character</option>
                <option value="word-by-word">Word-by-Word</option>
                <option value="line-by-line">Line-by-Line</option>
                <option value="fade-in">Fade In</option>
                <option value="soft-upward">Soft Upward Reveal</option>
                <option value="blur-to-clear">Blur-to-Clear Reveal</option>
                <option value="cinematic">Cinematic Reveal</option>
                <option value="highlighted">Highlighted Sentence</option>
                <option value="gentle-float">Gentle Floating</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-[#8B8177] mb-1">Speed</label>
                <select
                  value={design.typographyAnimation?.speed ?? 'normal'}
                  onChange={(e) =>
                    updateDesign({
                      typographyAnimation: {
                        preset: design.typographyAnimation?.preset ?? 'soft-upward',
                        speed: e.target.value as 'slow' | 'normal' | 'fast',
                        startDelayMs: design.typographyAnimation?.startDelayMs ?? 0,
                        scope: design.typographyAnimation?.scope ?? 'all',
                        repeat: design.typographyAnimation?.repeat ?? false,
                        signatureDraw: design.typographyAnimation?.signatureDraw ?? true,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                >
                  <option value="slow">Slow & Unhurried</option>
                  <option value="normal">Normal</option>
                  <option value="fast">Brisk</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-[#8B8177] mb-1">Apply To</label>
                <select
                  value={design.typographyAnimation?.scope ?? 'all'}
                  onChange={(e) =>
                    updateDesign({
                      typographyAnimation: {
                        preset: design.typographyAnimation?.preset ?? 'soft-upward',
                        speed: design.typographyAnimation?.speed ?? 'normal',
                        startDelayMs: design.typographyAnimation?.startDelayMs ?? 0,
                        scope: e.target.value as TypographyAnimationScope,
                        repeat: design.typographyAnimation?.repeat ?? false,
                        signatureDraw: design.typographyAnimation?.signatureDraw ?? true,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white"
                >
                  <option value="all">All Text Areas</option>
                  <option value="heading">Heading Only</option>
                  <option value="greeting">Greeting Only</option>
                </select>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#332923] cursor-pointer">
              <input
                type="checkbox"
                checked={design.typographyAnimation?.signatureDraw ?? true}
                onChange={(e) =>
                  updateDesign({
                    typographyAnimation: {
                      preset: design.typographyAnimation?.preset ?? 'soft-upward',
                      speed: design.typographyAnimation?.speed ?? 'normal',
                      startDelayMs: design.typographyAnimation?.startDelayMs ?? 0,
                      scope: design.typographyAnimation?.scope ?? 'all',
                      repeat: design.typographyAnimation?.repeat ?? false,
                      signatureDraw: e.target.checked,
                    },
                  })
                }
              />
              Animate handwritten signature reveal
            </label>
          </div>
        )}

        {activeTab === 'envelope' && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-[#8B8177]">
              Envelope Style
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ENVELOPE_OPTIONS.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() =>
                    updateDesign({ envelopeStyle: env.id, sealColor: env.defaultSeal })
                  }
                  className={`p-2.5 rounded border text-left transition-all cursor-pointer ${
                    design.envelopeStyle === env.id
                      ? 'border-[#A64D58] ring-1 ring-[#A64D58]'
                      : 'border-[#E8D9C5] hover:border-[#8B8177]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-4 h-4 rounded-xs border border-black/10"
                      style={{ backgroundColor: env.bodyColor }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: env.defaultSeal }}
                    />
                  </div>
                  <div className="text-xs font-medium text-[#332923]">{env.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'decorations' && (
          <div className="space-y-4">
            <label className="block text-xs uppercase tracking-wider text-[#8B8177]">
              Restrained Stationery Accents
            </label>
            <div className="grid grid-cols-2 gap-2">
              {DECORATION_OPTIONS.map((dec) => {
                const active = design.decorations.includes(dec.id);
                return (
                  <button
                    key={dec.id}
                    type="button"
                    onClick={() => toggleDecoration(dec.id)}
                    className={`px-3 py-2 rounded border text-xs text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#A64D58] bg-[#FBF0F2]/60 text-[#332923] font-medium'
                        : 'border-[#E8D9C5] bg-white text-[#8B8177] hover:text-[#332923]'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {dec.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
