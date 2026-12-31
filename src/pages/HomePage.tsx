import React, { Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Feather, Palette, Sparkles, MailOpen } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { PAPER_OPTIONS } from '../data/designPresets';
import { useLetter } from '../context/LetterContext';

const EnvelopeScene = lazy(() =>
  import('../components/envelope/EnvelopeScene').then((m) => ({ default: m.EnvelopeScene }))
);

const OCCASIONS = [
  'Love',
  'Birthday',
  'Friendship',
  'Thank you',
  'Apology',
  'Anniversary',
  'Missing someone',
  'Just because',
  'Graduation',
  'Encouragement',
];

export const HomePage: React.FC = () => {
  const { applyTemplate } = useLetter();
  const navigate = useNavigate();

  const featured = TEMPLATES.slice(0, 6);

  return (
    <div className="bg-[#F5EFE5] text-[#332923]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 lg:py-20 grid lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="space-y-6"
        >
          <span className="inline-block text-xs uppercase tracking-[0.22em] text-[#A64D58] font-medium">
            Digital Letter Atelier
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.12] tracking-tight"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            Some words deserve more than a text message.
          </h1>
          <p className="text-base sm:text-lg text-[#49352F]/80 max-w-xl leading-relaxed">
            Create something personal. Send a little piece of your heart, wrapped in a letter.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#A64D58] text-white text-sm font-medium shadow-sm hover:bg-[#923F4A] transition-colors"
            >
              Write a Letter
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/bouquet/create"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#49352F]/25 text-sm font-medium text-[#332923] hover:bg-white/60 transition-colors"
            >
              Create a Bouquet
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#49352F]/25 text-sm font-medium text-[#332923] hover:bg-white/60 transition-colors"
            >
              Explore Templates
            </Link>
          </div>
        </motion.div>

        <div className="relative">
          <Suspense
            fallback={
              <div className="h-[340px] flex items-center justify-center text-xs uppercase tracking-widest text-[#8B8177]">
                Loading stationery…
              </div>
            }
          >
            <EnvelopeScene
              envelopeStyle="classic"
              sealColor="#A64D58"
              stage="waiting"
              interactive
              onEnvelopeClick={() => navigate('/open/demo')}
              className="h-[340px] sm:h-[420px] w-full"
            />
          </Suspense>
          <p className="text-center text-xs text-[#8B8177] mt-1">
            Click the envelope to preview the 3D opening experience
          </p>
        </div>
      </section>

      {/* Section 1: How It Works */}
      <section id="how-it-works" className="border-t border-[#E8D9C5] bg-[#F8F3EB] py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8B8177]">How It Works</span>
            <h2
              className="text-3xl sm:text-4xl font-medium mt-2"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Three unhurried steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Feather,
                step: '01',
                title: 'Write your words',
                desc: 'Compose your message in a calm, distraction-free studio with rich literary formatting.',
              },
              {
                icon: Palette,
                step: '02',
                title: 'Make it yours',
                desc: 'Choose handmade paper, curated typography, wax seals, and restrained botanical accents.',
              },
              {
                icon: Sparkles,
                step: '03',
                title: 'Send a little magic',
                desc: 'Your recipient breaks the wax seal, watches the envelope unfold, and reads in peace.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-md border border-[#E8D9C5] bg-[#FAF7F2] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="w-5 h-5 text-[#A64D58]" />
                  <span className="text-xs tracking-widest text-[#8B8177]">{item.step}</span>
                </div>
                <h3
                  className="text-xl font-medium"
                  style={{ fontFamily: 'var(--font-serif-display)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[#49352F]/80 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Featured Templates */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8B8177]">Stationery</span>
            <h2
              className="text-3xl sm:text-4xl font-medium mt-2"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Featured Templates
            </h2>
          </div>
          <Link
            to="/templates"
            className="text-sm font-medium text-[#A64D58] hover:underline inline-flex items-center gap-1"
          >
            View all 12 templates <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((tpl) => {
            const paper =
              PAPER_OPTIONS.find((p) => p.id === tpl.design.paperStyle) ?? PAPER_OPTIONS[0];
            return (
              <div
                key={tpl.id}
                className="group rounded-md border border-[#E8D9C5] bg-white/70 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <div
                  className="h-40 p-6 flex flex-col justify-between border-b border-[#E8D9C5]/60"
                  style={{ backgroundColor: paper.bg, color: tpl.design.textColor }}
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] opacity-65">
                    {tpl.category}
                  </span>
                  <div
                    className="text-2xl font-medium"
                    style={{ fontFamily: tpl.design.headingFont }}
                  >
                    {tpl.name}
                  </div>
                  <div
                    className="text-lg opacity-80"
                    style={{ fontFamily: tpl.design.signatureFont, color: tpl.design.accentColor }}
                  >
                    With warmth,
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <p className="text-sm text-[#49352F]/80 leading-relaxed">{tpl.description}</p>
                  <button
                    type="button"
                    onClick={() => {
                      applyTemplate(tpl.id);
                      navigate('/create');
                    }}
                    className="w-full py-2 rounded-full border border-[#49352F]/20 text-xs font-medium uppercase tracking-wider text-[#332923] hover:bg-[#49352F] hover:text-white transition-colors cursor-pointer"
                  >
                    Use Template
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3 & 4: Why Digital Letters + Experience Showcase */}
      <section className="border-y border-[#E8D9C5] bg-[#F8F3EB] py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8B8177]">
              The Experience
            </span>
            <h2
              className="text-3xl sm:text-4xl font-medium leading-snug"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Make someone feel special before they even read the first word.
            </h2>
            <p className="text-sm sm:text-base text-[#49352F]/80 leading-relaxed">
              Instant messages disappear in a feed. A letter asks someone to pause, break a wax
              seal, and unfold something made thoughtfully for them.
            </p>
            <Link
              to="/open/demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#49352F] text-white text-sm font-medium hover:bg-[#332923] transition-colors"
            >
              <MailOpen className="w-4 h-4" />
              Try the Recipient Experience
            </Link>
          </div>

          <div className="p-8 rounded-md border border-[#E8D9C5] bg-[#FAF7F2] shadow-sm space-y-4">
            <div className="text-xs uppercase tracking-[0.18em] text-[#A64D58]">
              Dearest Clara,
            </div>
            <p
              className="text-lg leading-relaxed text-[#332923]"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              “A quick text message never feels like enough for the quiet, steady kindness you
              bring into my life.”
            </p>
            <div
              className="text-2xl text-[#A64D58] pt-2"
              style={{ fontFamily: "'Allura', cursive" }}
            >
              Julian
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Occasions */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-[#8B8177]">Occasions</span>
        <h2
          className="text-3xl sm:text-4xl font-medium mt-2 mb-8"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          For every moment worth remembering
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5">
          {OCCASIONS.map((occ) => (
            <Link
              key={occ}
              to={`/templates?occasion=${encodeURIComponent(occ)}`}
              className="px-4 py-2 rounded-full border border-[#E8D9C5] bg-white/70 text-sm text-[#332923] hover:border-[#A64D58] hover:text-[#A64D58] transition-colors"
            >
              {occ}
            </Link>
          ))}
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <section className="border-t border-[#E8D9C5] bg-[#F8F3EB] py-20 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2
            className="text-3xl sm:text-4xl font-medium leading-snug"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            A few words can become someone's favourite memory.
          </h2>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#A64D58] text-white text-sm font-medium shadow-sm hover:bg-[#923F4A] transition-colors"
          >
            Create Your Letter
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
