import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailOpen } from 'lucide-react';
import { useLetter } from '../context/LetterContext';
import { BACKGROUND_OPTIONS } from '../data/designPresets';
import { LetterPaper } from '../components/reading/LetterPaper';

export const PreviewPage: React.FC = () => {
  const { draft } = useLetter();
  const bgOption =
    BACKGROUND_OPTIONS.find((b) => b.id === draft.design.backgroundStyle) ??
    BACKGROUND_OPTIONS[0];

  return (
    <div
      className={`min-h-screen py-10 px-4 sm:px-6 transition-colors ${bgOption.className} ${
        bgOption.isDark ? 'text-[#EDE4D8]' : 'text-[#332923]'
      }`}
    >
      <div className="max-w-[680px] mx-auto mb-8 flex items-center justify-between gap-4">
        <Link
          to="/create"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] opacity-75 hover:opacity-100"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Editor
        </Link>

        <Link
          to="/open/demo"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#A64D58] text-white text-xs font-medium hover:bg-[#923F4A] transition-colors"
        >
          <MailOpen className="w-3.5 h-3.5" />
          Experience 3D Opening
        </Link>
      </div>

      <LetterPaper draft={draft} />
    </div>
  );
};
