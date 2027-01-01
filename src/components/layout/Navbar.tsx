import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Feather } from 'lucide-react';
import { BRAND } from '../../config/brand';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/templates', label: 'Explore Templates' },
    { to: '/bouquet/create', label: 'Digital Bouquet' },
    { to: '/journal', label: 'Journal' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E8D9C5]/80 bg-[#F5EFE5]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#332923] hover:opacity-80 transition-opacity"
        >
          <Feather className="w-4 h-4 text-[#A64D58]" />
          <span
            className="text-xl font-medium tracking-tight"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm transition-colors ${
                  active ? 'text-[#A64D58] font-medium' : 'text-[#49352F]/80 hover:text-[#332923]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/create"
            className="px-5 py-2 rounded-full bg-[#A64D58] text-white text-sm font-medium hover:bg-[#923F4A] transition-colors"
          >
            Write a Letter
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-[#332923] cursor-pointer"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-b border-[#E8D9C5] bg-[#F5EFE5] px-4 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm text-[#332923]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/create"
            onClick={() => setOpen(false)}
            className="block text-center py-2.5 rounded-full bg-[#A64D58] text-white text-sm font-medium"
          >
            Write a Letter
          </Link>
        </div>
      )}
    </header>
  );
};
