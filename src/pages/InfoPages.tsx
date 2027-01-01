import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Feather, Flower2, MailOpen } from 'lucide-react';
import { BRAND } from '../config/brand';

const InfoLayout: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="min-h-[75vh] bg-[#F5EFE5] py-14 sm:py-20 px-4 sm:px-6">
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="border-b border-[#E8D9C5] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#A64D58] font-medium">
          {subtitle}
        </span>
        <h1
          className="text-3xl sm:text-4xl font-medium mt-2 text-[#332923]"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          {title}
        </h1>
      </div>
      <div className="space-y-6 text-sm sm:text-base text-[#49352F]/85 leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <InfoLayout title={`About ${BRAND.name}`} subtitle="Our Philosophy">
    <p>
      {BRAND.name} was created around a simple belief: some words deserve more than a fleeting
      notification. When you send someone a letter or a bouquet, you give them a quiet moment—an
      invitation to slow down, break a wax seal, and read something made with care.
    </p>

    <div className="grid sm:grid-cols-3 gap-5 pt-2">
      {[
        {
          icon: Feather,
          title: 'Digital Stationery',
          desc: 'Curated serif and script typography, tactile paper textures, and animated ink reveals.',
        },
        {
          icon: Flower2,
          title: 'Illustrated Bouquets',
          desc: 'Botanical watercolor blooms you can arrange, wrap, and pair with a personal letter.',
        },
        {
          icon: MailOpen,
          title: '3D Keepsake Opening',
          desc: 'Every shared letter arrives inside a dimensional envelope with a wax seal to break.',
        },
      ].map((item) => (
        <div
          key={item.title}
          className="p-5 rounded-md border border-[#E8D9C5] bg-[#FAF7F2] space-y-2"
        >
          <item.icon className="w-5 h-5 text-[#A64D58]" />
          <h2
            className="text-lg font-medium text-[#332923]"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {item.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#49352F]/80 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    <div className="pt-2 flex flex-wrap gap-3">
      <Link
        to="/create"
        className="px-6 py-2.5 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#923F4A] transition-colors"
      >
        Write a Letter
      </Link>
      <Link
        to="/bouquet/create"
        className="px-6 py-2.5 rounded-full border border-[#49352F]/25 text-xs font-medium uppercase tracking-wider text-[#332923] hover:bg-white transition-colors"
      >
        Create a Bouquet
      </Link>
    </div>
  </InfoLayout>
);

export const PrivacyPage: React.FC = () => (
  <InfoLayout title="Privacy Policy" subtitle="Your Words & Data">
    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        1. Local Drafts
      </h2>
      <p>
        While you compose in the Letter Studio or Bouquet Atelier, your drafts are automatically
        saved in your browser&apos;s LocalStorage (`velours_letter_draft_v1` and
        `velours_bouquet_draft_v1`). You can clear or reset your local draft at any time.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        2. Shared Letters &amp; Media
      </h2>
      <p>
        When you choose <strong>Save &amp; Share</strong>, your letter content, design settings,
        bouquet arrangement, and attached media (photos, videos, audio, or voice notes) are stored
        in Supabase so your recipient can open them via your unique share link.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        3. No Forced Accounts or Tracking
      </h2>
      <p>
        {BRAND.name} does not require an account to write, create a bouquet, or open a shared gift.
        We do not sell personal data or run third-party advertising trackers.
      </p>
    </section>
  </InfoLayout>
);

export const TermsPage: React.FC = () => (
  <InfoLayout title="Terms of Use" subtitle="Guidelines">
    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        1. Respectful Correspondence
      </h2>
      <p>
        {BRAND.name} is a personal stationery and digital gifting platform. By creating and sharing
        letters or bouquets, you agree not to upload unlawful, harmful, or infringing content.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        2. Media &amp; Ownership
      </h2>
      <p>
        You retain ownership of the words, photographs, videos, and voice recordings you attach to
        your letters. Please only upload media you have the right to share.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-medium text-[#332923]" style={{ fontFamily: 'var(--font-serif-display)' }}>
        3. Service Availability
      </h2>
      <p>
        Shared links are provided on an as-available basis. Future updates will introduce optional
        accounts, keepsake archives, and link management controls.
      </p>
    </section>
  </InfoLayout>
);

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  return (
    <InfoLayout title="Contact" subtitle="Get in Touch">
      <p>
        Have a thought, suggestion, or collaboration in mind? Reach us directly at{' '}
        <a
          href={`mailto:${BRAND.email}`}
          className="font-medium text-[#A64D58] hover:underline"
        >
          {BRAND.email}
        </a>{' '}
        or send a note below.
      </p>
      {!sent ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const subject = encodeURIComponent(`Velours Contact from ${name}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
            window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
            setSent(true);
          }}
          className="space-y-4 pt-2 max-w-lg"
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
          />
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message…"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#923F4A] transition-colors cursor-pointer"
          >
            Send Note
          </button>
        </form>
      ) : (
        <div className="p-4 rounded border border-[#526B59]/30 bg-[#EFF3EC] text-sm text-[#2E352F] max-w-lg">
          Thank you for your note! Your email client has been opened to send to{' '}
          <span className="font-medium">{BRAND.email}</span>.
        </div>
      )}
    </InfoLayout>
  );
};

export const NotFoundPage: React.FC = () => (
  <InfoLayout title="Page not found" subtitle="404">
    <p>The page you are looking for seems to have been misplaced.</p>
    <div className="pt-2">
      <Link
        to="/"
        className="inline-block px-6 py-2.5 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider"
      >
        Return Home
      </Link>
    </div>
  </InfoLayout>
);
