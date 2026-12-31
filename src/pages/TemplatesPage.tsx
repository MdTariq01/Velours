import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { PAPER_OPTIONS } from '../data/designPresets';
import { useLetter } from '../context/LetterContext';

export const TemplatesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialOccasion = searchParams.get('occasion') || 'All';

  const [query, setQuery] = useState('');
  const [occasion, setOccasion] = useState(initialOccasion);
  const [styleFilter, setStyleFilter] = useState('All');

  const { applyTemplate } = useLetter();
  const navigate = useNavigate();

  const occasions = useMemo(() => {
    const set = new Set<string>();
    TEMPLATES.forEach((t) => t.occasions.forEach((o) => set.add(o)));
    return ['All', ...Array.from(set)];
  }, []);

  const styles = useMemo(() => {
    const set = new Set<string>();
    TEMPLATES.forEach((t) => set.add(t.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return TEMPLATES.filter((t) => {
      const matchesQuery =
        !query ||
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase());
      const matchesOccasion = occasion === 'All' || t.occasions.includes(occasion);
      const matchesStyle = styleFilter === 'All' || t.category === styleFilter;
      return matchesQuery && matchesOccasion && matchesStyle;
    });
  }, [query, occasion, styleFilter]);

  return (
    <div className="min-h-screen bg-[#F5EFE5] py-14 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A64D58]">
            Stationery Collection
          </span>
          <h1
            className="text-3xl sm:text-4xl font-medium mt-2 mb-3"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            Explore Letter Templates
          </h1>
          <p className="text-sm sm:text-base text-[#49352F]/80">
            Switching templates updates the paper, typography, and envelope while preserving
            everything you have already written.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 p-4 rounded-md border border-[#E8D9C5] bg-white/70">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8B8177] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates…"
              className="w-full pl-9 pr-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
            />
          </div>

          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            aria-label="Filter by occasion"
            className="px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white text-[#332923]"
          >
            {occasions.map((o) => (
              <option key={o} value={o}>
                Occasion: {o}
              </option>
            ))}
          </select>

          <select
            value={styleFilter}
            onChange={(e) => setStyleFilter(e.target.value)}
            aria-label="Filter by style"
            className="px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white text-[#332923]"
          >
            {styles.map((s) => (
              <option key={s} value={s}>
                Style: {s}
              </option>
            ))}
          </select>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tpl) => {
            const paper =
              PAPER_OPTIONS.find((p) => p.id === tpl.design.paperStyle) ?? PAPER_OPTIONS[0];
            return (
              <div
                key={tpl.id}
                className="rounded-md border border-[#E8D9C5] bg-white/80 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div
                  className="h-44 p-6 flex flex-col justify-between border-b border-[#E8D9C5]/60"
                  style={{ backgroundColor: paper.bg, color: tpl.design.textColor }}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] opacity-65">
                    <span>{tpl.category}</span>
                    <span>{tpl.styleTag}</span>
                  </div>
                  <div
                    className="text-2xl font-medium"
                    style={{ fontFamily: tpl.design.headingFont }}
                  >
                    {tpl.name}
                  </div>
                  <div
                    className="text-lg opacity-85"
                    style={{ fontFamily: tpl.design.signatureFont, color: tpl.design.accentColor }}
                  >
                    Dearest friend,
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-sm text-[#49352F]/80 leading-relaxed">{tpl.description}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        applyTemplate(tpl.id);
                        navigate('/create');
                      }}
                      className="flex-1 py-2 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#923F4A] transition-colors cursor-pointer"
                    >
                      Use Template
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        applyTemplate(tpl.id);
                        navigate('/preview');
                      }}
                      className="px-4 py-2 rounded-full border border-[#49352F]/20 text-xs font-medium text-[#332923] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
