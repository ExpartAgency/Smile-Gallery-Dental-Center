import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, Language, UI_COPY } from '../data/clinicData';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBookClick: () => void;
}

export function Navbar({ lang, onChangeLang, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-sm"
        >
          {CLINIC_INFO.name[lang]}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#treatments"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {UI_COPY.nav.treatments[lang]}
          </a>
          <a
            href="#gallery"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {UI_COPY.nav.gallery[lang]}
          </a>
          <a
            href="#specialists"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {UI_COPY.nav.specialists[lang]}
          </a>
          <a
            href="#location"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#0F766E] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {UI_COPY.nav.location[lang]}
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
          >
            {UI_COPY.nav.bookBtn[lang]}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? UI_COPY.nav.closeMenu[lang] : UI_COPY.nav.openMenu[lang]}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-3">
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-600'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                lang === 'ar' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-600'
              }`}
            >
              العربية
            </button>
          </div>

          <a
            href="#treatments"
            onClick={handleNavClick}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {UI_COPY.nav.treatments[lang]}
          </a>
          <a
            href="#gallery"
            onClick={handleNavClick}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {UI_COPY.nav.gallery[lang]}
          </a>
          <a
            href="#specialists"
            onClick={handleNavClick}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {UI_COPY.nav.specialists[lang]}
          </a>
          <a
            href="#location"
            onClick={handleNavClick}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            {UI_COPY.nav.location[lang]}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
          >
            {UI_COPY.nav.bookBtn[lang]}
          </button>
        </div>
      )}
    </header>
  );
}
