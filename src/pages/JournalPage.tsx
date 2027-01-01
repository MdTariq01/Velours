import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from '../data/journalArticles';

export const JournalPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');

  const published = useMemo(
    () => JOURNAL_ARTICLES.filter((a) => a.published),
    []
  );

  const featured = useMemo(
    () => published.find((a) => a.featured) ?? published[0],
    [published]
  );

  const filtered = useMemo(() => {
    const list =
      selectedCategory === 'All'
        ? published
        : published.filter((a) => a.category === selectedCategory);
    return list;
  }, [published, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F5EFE5] text-[#332923] py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Editorial Hero */}
        <header className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#A64D58] font-medium">
            <BookOpen className="w-3.5 h-3.5" />
            Editorial
          </span>
          <h1
            className="text-4xl sm:text-5xl font-medium tracking-tight"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            The Velours Journal
          </h1>
          <p className="text-base text-[#49352F]/80 leading-relaxed">
            Essays, guides, and quiet inspiration on letter writing, relationships, and
            making ordinary moments worth keeping.
          </p>
        </header>

        {/* Featured Article */}
        {featured && selectedCategory === 'All' && (
          <section aria-label="Featured article">
            <Link
              to={`/journal/${featured.slug}`}
              className="group block rounded-md border border-[#E8D9C5] bg-[#FAF7F2] p-7 sm:p-10 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-[#8B8177] mb-3">
                <span className="text-[#A64D58] font-medium">Featured · {featured.category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {featured.readingTime}
                </span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-medium text-[#332923] group-hover:text-[#A64D58] transition-colors mb-3"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-[#49352F]/80 max-w-3xl leading-relaxed mb-5">
                {featured.excerpt}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#A64D58]">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </section>
        )}

        {/* Category Filter */}
        <nav aria-label="Journal categories" className="flex flex-wrap gap-2">
          {(['All', ...JOURNAL_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#49352F] text-white'
                  : 'border border-[#E8D9C5] bg-white/70 text-[#332923] hover:border-[#A64D58]'
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Article Grid */}
        <section aria-label="Articles" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/journal/${article.slug}`}
              className="group rounded-md border border-[#E8D9C5] bg-white/75 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8B8177]">
                  <span className="text-[#A64D58] font-medium">{article.category}</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3
                  className="text-xl font-medium text-[#332923] group-hover:text-[#A64D58] transition-colors leading-snug"
                  style={{ fontFamily: 'var(--font-serif-display)' }}
                >
                  {article.title}
                </h3>
                <p className="text-sm text-[#49352F]/80 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-[#E8D9C5]/60 flex items-center justify-between text-xs text-[#8B8177]">
                <span>{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1 text-[#A64D58] font-medium">
                  Read <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
};
