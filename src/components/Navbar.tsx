import React, { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language, PageRoute } from '../types/eventpro';

export const Navbar: React.FC = () => {
  const { route, navigate, language, setLanguage, t, currentUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'packages', label: t.nav.packages },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (id: PageRoute) => {
    navigate(id);
    setMobileOpen(false);
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#101010]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-serif text-xl md:text-2xl font-semibold tracking-[0.14em] text-white hover:text-[#D9BC82] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          EVENT PRO
        </button>

        {/* Zone 2: Primary Text Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#D9BC82]' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language, Account & Single Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <div className="flex items-center border border-white/15 rounded-md p-0.5" role="group" aria-label="Langue">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === lang.code
                    ? 'bg-[#C9A45C] text-[#101010]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleNav(currentUser?.role === 'admin' ? 'admin' : 'client')}
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              route === 'client' || route === 'admin'
                ? 'text-[#D9BC82]'
                : 'text-white/80 hover:text-white'
            }`}
          >
            <User className="w-4 h-4 text-[#C9A45C]" />
            <span>
              {currentUser?.role === 'admin' ? t.nav.adminArea : t.nav.clientArea}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="px-5 py-2.5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.bookNow}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="px-3.5 py-2 bg-[#C9A45C] text-[#101010] text-xs font-semibold rounded-md whitespace-nowrap shrink-0"
          >
            {t.nav.bookNow}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-white hover:text-[#D9BC82] transition-colors"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1C1C1C] border-t border-white/10 px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-start py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                  route === item.id ? 'bg-white/10 text-[#D9BC82]' : 'text-white/85 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('client')}
              className={`text-start py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                route === 'client' ? 'bg-white/10 text-[#D9BC82]' : 'text-white/85 hover:bg-white/5'
              }`}
            >
              {t.nav.clientArea}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`text-start py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                route === 'admin' ? 'bg-white/10 text-[#D9BC82]' : 'text-white/85 hover:bg-white/5'
              }`}
            >
              {t.nav.adminArea}
            </button>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-white/60">Langue / Language</span>
            <div className="flex items-center gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-1.5 text-xs font-medium rounded ${
                    language === lang.code ? 'bg-[#C9A45C] text-[#101010]' : 'bg-white/10 text-white'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
