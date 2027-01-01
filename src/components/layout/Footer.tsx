import React from 'react';
import { Link } from 'react-router-dom';
import { Feather } from 'lucide-react';
import { BRAND } from '../../config/brand';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E8D9C5] bg-[#F8F3EB] py-14 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2">
            <Feather className="w-4 h-4 text-[#A64D58]" />
            <span
              className="text-lg font-medium text-[#332923]"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              {BRAND.name}
            </span>
          </div>
          <p className="text-sm text-[#8B8177] max-w-sm leading-relaxed">
            {BRAND.statement}
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="text-xs uppercase tracking-widest text-[#8B8177] mb-3">Atelier</div>
          <Link to="/" className="block text-[#49352F]/85 hover:text-[#A64D58]">Home</Link>
          <Link to="/templates" className="block text-[#49352F]/85 hover:text-[#A64D58]">Templates</Link>
          <Link to="/create" className="block text-[#49352F]/85 hover:text-[#A64D58]">Write a Letter</Link>
          <Link to="/journal" className="block text-[#49352F]/85 hover:text-[#A64D58]">Journal</Link>
          <Link to="/open/demo" className="block text-[#49352F]/85 hover:text-[#A64D58]">3D Opening Demo</Link>
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="text-xs uppercase tracking-widest text-[#8B8177] mb-3">Information</div>
          <Link to="/about" className="block text-[#49352F]/85 hover:text-[#A64D58]">About</Link>
          <Link to="/privacy" className="block text-[#49352F]/85 hover:text-[#A64D58]">Privacy</Link>
          <Link to="/terms" className="block text-[#49352F]/85 hover:text-[#A64D58]">Terms</Link>
          <Link to="/contact" className="block text-[#49352F]/85 hover:text-[#A64D58]">Contact</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-[#E8D9C5]/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8B8177]">
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span>Made with 💓 by Tariq</span>
      </div>
    </footer>
  );
};
