import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import { SeoHead } from '../components/seo/SeoHead';

export const JournalArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const article = useMemo(
    () => JOURNAL_ARTICLES.find((a) => a.slug === slug && a.published),
    [slug]
  );

  const related = useMemo(() => {
    if (!article) return [];
    return JOURNAL_ARTICLES.filter(
      (a) => a.published && a.slug !== article.slug
    ).slice(0, 2);
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-[70vh] bg-[#F5EFE5] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <SeoHead
          title="Article Not Found — The Velours Journal"
          description="The requested journal article could not be found."
          path={`/journal/${slug || ''}`}
          noIndex
        />
        <h1
          className="text-2xl font-medium text-[#332923]"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          Article not found
        </h1>
        <Link
          to="/journal"
          className="px-5 py-2 rounded-full bg-[#A64D58] text-white text-xs uppercase tracking-wider"
        >
          Back to Journal
        </Link>
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: 'https://velours-five.vercel.app/og-image.svg',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: 'Velours',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Velours',
      url: 'https://velours-five.vercel.app/',
    },
    mainEntityOfPage: `https://velours-five.vercel.app/journal/${article.slug}`,
  };

  return (
    <div className="min-h-screen bg-[#F5EFE5] text-[#332923] py-12 sm:py-16 px-4 sm:px-6">
      <SeoHead
        title={`${article.title} — The Velours Journal`}
        description={article.description}
        path={`/journal/${article.slug}`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-3xl mx-auto">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#8B8177]">
          <Link to="/journal" className="inline-flex items-center gap-1 hover:text-[#A64D58]">
            <ArrowLeft className="w-3.5 h-3.5" />
            Journal
          </Link>
          <span>/</span>
          <span>{article.category}</span>
        </nav>

        <header className="space-y-4 pb-8 border-b border-[#E8D9C5]">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-[#8B8177]">
            <span className="text-[#A64D58] font-medium">{article.category}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTime}
            </span>
            <span>•</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-tight text-[#332923]"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#49352F]/80 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        {/* Article Body */}
        <div className="py-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2
                className="text-2xl font-medium text-[#332923]"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#49352F]/90 leading-[1.8]"
                  style={{ fontFamily: 'var(--font-serif-body)' }}
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Contextual Velours CTA */}
        <aside className="my-8 p-7 rounded-md border border-[#E8D9C5] bg-[#FAF7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-widest text-[#A64D58]">
              Create with Velours
            </div>
            <p className="text-sm text-[#49352F]/85">
              Turn these ideas into a personal digital letter or illustrated bouquet.
            </p>
          </div>
          <Link
            to={article.ctaTo}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#923F4A] transition-colors shrink-0"
          >
            {article.ctaLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </aside>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="pt-10 border-t border-[#E8D9C5] space-y-5">
            <h3
              className="text-xl font-medium text-[#332923]"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              More from The Velours Journal
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/journal/${rel.slug}`}
                  className="p-5 rounded-md border border-[#E8D9C5] bg-white/75 hover:shadow-sm transition-shadow space-y-2"
                >
                  <div className="text-[11px] uppercase tracking-wider text-[#A64D58]">
                    {rel.category} · {rel.readingTime}
                  </div>
                  <div
                    className="text-lg font-medium text-[#332923]"
                    style={{ fontFamily: 'var(--font-serif-display)' }}
                  >
                    {rel.title}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
