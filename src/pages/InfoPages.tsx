import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../config/brand';

const InfoLayout: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="min-h-[70vh] bg-[#F5EFE5] py-16 px-4 sm:px-6">
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#A64D58]">{subtitle}</span>
        <h1
          className="text-3xl sm:text-4xl font-medium mt-2 text-[#332923]"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          {title}
        </h1>
      </div>
      <div className="space-y-4 text-sm sm:text-base text-[#49352F]/85 leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <InfoLayout title={`About ${BRAND.name}`} subtitle="Philosophy">
    <p>
      {BRAND.name} was created around a simple belief: some words deserve more than a fleeting
      notification. When you send someone a letter, you give them a quiet moment—an invitation
      to slow down, break a seal, and read something made with care.
    </p>
    <p>
      In this first phase, everything runs locally in your browser so you can write, style, and
      preview the 3D opening experience without creating an account.
    </p>
  </InfoLayout>
);

export const PrivacyPage: React.FC = () => (
  <InfoLayout title="Privacy" subtitle="Your Words">
    <p>
      Your letter drafts are stored locally in your browser&apos;s LocalStorage. In Phase 1, no
      letter content is transmitted to a remote server.
    </p>
    <p>
      You can reset or clear your local draft at any time from the Letter Studio.
    </p>
  </InfoLayout>
);

export const TermsPage: React.FC = () => (
  <InfoLayout title="Terms of Use" subtitle="Guidelines">
    <p>
      {BRAND.name} is a personal stationery and digital correspondence experience. Please use it
      respectfully and lawfully.
    </p>
    <p>
      Future phases will introduce optional cloud storage, shareable public links, and
      password-protected letters.
    </p>
  </InfoLayout>
);

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  return (
    <InfoLayout title="Contact" subtitle="Get in Touch">
      <p>
        Have a thought, suggestion, or collaboration in mind? Reach us at{' '}
        <span className="font-medium text-[#332923]">{BRAND.email}</span>.
      </p>
      {!sent ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4 pt-2"
        >
          <input
            type="text"
            required
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white"
          />
          <input
            type="email"
            required
            placeholder="Your email"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white"
          />
          <textarea
            required
            rows={4}
            placeholder="Your message…"
            className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E8D9C5] bg-white"
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#A64D58] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#923F4A] transition-colors cursor-pointer"
          >
            Send Note
          </button>
        </form>
      ) : (
        <div className="p-4 rounded border border-[#526B59]/30 bg-[#EFF3EC] text-sm text-[#2E352F]">
          Thank you for your note. (Demo form — no backend connected in Phase 1.)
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
