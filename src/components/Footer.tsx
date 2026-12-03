import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigate, services, language, settings, t, setFirebaseGuideOpen } = useApp();

  return (
    <footer className="bg-[#101010] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-white block">
              EVENT PRO
            </span>
            <p className="text-xs tracking-[0.18em] text-[#D9BC82]">
              {t.brand.sloganEn}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-[#D9BC82] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('services')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('packages')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.packages}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('gallery')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.gallery}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('client')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.clientArea}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('admin')} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.adminArea}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-[#D9BC82] mb-4">
              {t.footer.servicesLabel}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {services.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => navigate('services', { focusServiceId: srv.id })}
                    className="hover:text-white transition-colors text-start cursor-pointer"
                  >
                    {srv.title[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm text-white/75">
            <h3 className="font-serif text-lg font-medium text-[#D9BC82] mb-4">
              {t.footer.contactLabel}
            </h3>
            <p>{settings.officeAddress}</p>
            <p>{settings.cityCountry}</p>
            <p className="font-mono text-xs text-white/80">{settings.phonePlaceholder}</p>
            <p className="font-mono text-xs text-white/80">{settings.emailPlaceholder}</p>
            <div className="pt-2 flex items-center gap-4 text-xs">
              <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                Instagram
              </a>
              <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                Facebook
              </a>
              <a href={settings.linkedinUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <span>{t.demoBanner.label}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setFirebaseGuideOpen(true)}
              className="text-[#D9BC82] hover:underline cursor-pointer"
            >
              {t.demoBanner.guideBtn}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
