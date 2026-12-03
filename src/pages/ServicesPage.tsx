import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { formatMad } from '../i18n/translations';

export const ServicesPage: React.FC = () => {
  const { services, language, t, navigate, focusServiceId } = useApp();

  useEffect(() => {
    if (focusServiceId) {
      const el = document.getElementById(focusServiceId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [focusServiceId]);

  return (
    <div className="bg-[#F7F6F3]">
      <DemoNoticeBar />

      <section className="bg-[#101010] text-white py-16 md:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
            EVENT PRO · {t.brand.location}
          </p>
          <GoldTextReveal
            as="h1"
            tone="dark"
            immediate
            text={t.servicesPage.title}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/80 leading-relaxed">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {services.map((srv, idx) => (
          <article
            key={srv.id}
            id={srv.id}
            className="bg-white border border-[#101010]/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 min-h-[280px] bg-[#1C1C1C]">
              <ResilientImage
                src={srv.imageUrl}
                alt={srv.title[language]}
                fallbackTitle={srv.title[language]}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1C1C1C]/60">
                  <span className="font-mono tabular-nums text-[#C9A45C]">
                    {String(idx + 1).padStart(2, '0')}. {srv.galleryCategory}
                  </span>
                  <span className="font-medium text-[#101010] tabular-nums">
                    {srv.startingPriceMad
                      ? `${t.servicesPage.indicativePrice} ${formatMad(srv.startingPriceMad, language)}`
                      : t.servicesPage.quoteOnRequest}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101010]">
                  {srv.title[language]}
                </h2>

                <p className="text-sm sm:text-base text-[#1C1C1C]/80 leading-relaxed">
                  {srv.detailedDescription[language]}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#101010]">
                      {t.servicesPage.optionsLabel}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#1C1C1C]/80">
                      {srv.options[language].map((opt) => (
                        <li key={opt} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#101010] mb-1">
                        {t.servicesPage.planningLabel}
                      </h3>
                      <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                        {srv.planningSupport[language]}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#101010] mb-1">
                        {t.servicesPage.decorLabel}
                      </h3>
                      <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                        {srv.decorationPossibilities[language]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#101010]/10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigate('booking', { preselect: { eventType: srv.title.fr } })
                  }
                  className="px-6 py-3 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors cursor-pointer"
                >
                  {t.servicesPage.bookThisService}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('booking', {
                      preselect: { eventType: srv.title.fr, packageId: 'custom' },
                    })
                  }
                  className="px-6 py-3 border border-[#101010]/20 text-[#101010] text-sm font-medium rounded-md hover:border-[#C9A45C] transition-colors cursor-pointer"
                >
                  {t.servicesPage.requestCustomQuote}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
