import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BeforeAfterSection } from '../components/BeforeAfterSection';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { EventTimelineSection } from '../components/EventTimelineSection';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { MasonryGallerySection } from '../components/MasonryGallerySection';
import { ResilientImage } from '../components/ResilientImage';
import { StatsCounterSection } from '../components/StatsCounterSection';
import { VenuesCarouselSection } from '../components/VenuesCarouselSection';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { formatMad } from '../i18n/translations';

export const HomePage: React.FC = () => {
  const { navigate, services, packages, testimonials, language, t, isRtl, introReady } = useApp();

  const activePackages = packages.filter((p) => p.active);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[84vh] flex items-end bg-[#101010] text-white overflow-hidden">
        <img
          src={GENERATED_IMAGES.heroGala}
          alt="EVENT PRO Casablanca luxury gala reception"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/65 to-[#101010]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-28 pb-14 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#D9BC82]">
              {t.hero.kicker}
            </p>
            <GoldTextReveal
              as="h1"
              tone="dark"
              immediate
              ready={introReady}
              stagger={0.055}
              text={t.hero.headline}
              className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight"
            />
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {t.hero.subtext}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('booking')}
                className="px-7 py-3.5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => navigate('services')}
                className="px-7 py-3.5 border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>

            <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-white/80">
              <span>{t.hero.trust1}</span>
              <span>{t.hero.trust2}</span>
              <span>{t.hero.trust3}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <DemoNoticeBar />

      {/* 2. ABOUT EVENT PRO */}
      <section className="py-16 md:py-24 bg-[#F7F6F3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
                  {t.home.aboutKicker}
                </p>
                <GoldTextReveal
                  as="h2"
                  tone="light"
                  text={t.home.aboutTitle}
                  className="font-serif text-3xl sm:text-4xl font-semibold leading-tight"
                />
                <p className="text-base text-[#1C1C1C]/80 leading-relaxed">
                  {t.home.aboutDesc}
                </p>
              </div>
              <div className="pt-4 border-t border-[#101010]/10">
                <p className="font-serif italic text-xl text-[#101010]">
                  « {t.brand.sloganFr} »
                </p>
                <p className="text-xs tracking-[0.18em] text-[#C9A45C] mt-1">
                  {t.brand.sloganEn}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#101010]/10 border border-[#101010]/10 rounded-xl overflow-hidden">
              {t.home.aboutPoints.map((pt, idx) => (
                <div key={pt.title} className="bg-white p-7 flex flex-col justify-between space-y-4">
                  <span className="font-mono text-xs text-[#C9A45C] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-[#101010]">
                      {pt.title}
                    </h3>
                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED LUXURY STATISTICS */}
      <StatsCounterSection />

      {/* 3. OUR SERVICES (ALL 8 SERVICES) */}
      <section className="py-16 md:py-24 bg-white border-y border-[#101010]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
                {t.home.servicesKicker}
              </p>
              <GoldTextReveal
                as="h2"
                tone="light"
                text={t.home.servicesTitle}
                className="font-serif text-3xl sm:text-4xl font-semibold"
              />
              <p className="text-base text-[#1C1C1C]/75">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('services')}
              className="text-sm font-semibold text-[#101010] border-b border-[#C9A45C] pb-1 hover:text-[#C9A45C] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              {t.hero.secondaryCta}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, index) => (
              <article
                key={srv.id}
                className="group bg-[#F7F6F3] border border-[#101010]/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#C9A45C]/60"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#1C1C1C]">
                    <ResilientImage
                      src={srv.imageUrl}
                      alt={srv.title[language]}
                      fallbackTitle={srv.title[language]}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#1C1C1C]/60">
                      <span className="font-mono tabular-nums">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      {srv.startingPriceMad && (
                        <span className="tabular-nums">
                          {t.home.startingFrom} {formatMad(srv.startingPriceMad, language)}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#101010]">
                      {srv.title[language]}
                    </h3>
                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed line-clamp-3">
                      {srv.shortDescription[language]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[#101010]/5">
                  <button
                    type="button"
                    onClick={() => navigate('services', { focusServiceId: srv.id })}
                    className="text-xs font-medium text-[#1C1C1C] hover:text-[#C9A45C] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.home.discoverMore}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('booking', {
                        preselect: { eventType: srv.title.fr },
                      })
                    }
                    className="px-3.5 py-2 bg-[#101010] text-white text-xs font-medium rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.home.bookService}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE EVENT PRO & HOW IT WORKS */}
      <section className="py-16 md:py-24 bg-[#101010] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
          {/* Why choose us */}
          <div>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
                {t.home.whyKicker}
              </p>
              <GoldTextReveal
                as="h2"
                tone="dark"
                text={t.home.whyTitle}
                className="font-serif text-3xl sm:text-4xl font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.home.whyItems.map((item) => (
                <div
                  key={item.number}
                  className="bg-[#1C1C1C] border border-white/10 rounded-xl p-6 space-y-4"
                >
                  <span className="font-mono text-sm text-[#C9A45C] tabular-nums block">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div className="pt-14 border-t border-white/10">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
                {t.home.howKicker}
              </p>
              <GoldTextReveal
                as="h2"
                tone="dark"
                text={t.home.howTitle}
                className="font-serif text-3xl sm:text-4xl font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.home.howSteps.map((st) => (
                <div key={st.step} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full border border-[#C9A45C] text-[#D9BC82] font-mono text-xs flex items-center justify-center tabular-nums shrink-0">
                      {st.step}
                    </span>
                    <div className="h-px flex-1 bg-white/15" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-white pt-1">
                    {st.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL RECEPTION VENUES CAROUSEL */}
      <VenuesCarouselSection />

      {/* MASONRY GALLERY SHOWCASE */}
      <MasonryGallerySection />

      {/* INTERACTIVE BEFORE & AFTER GALLERY */}
      <BeforeAfterSection />

      {/* EVENT PREPARATION TIMELINE */}
      <EventTimelineSection />

      {/* 5. FEATURED PACKAGES */}
      <section className="py-16 md:py-24 bg-[#F7F6F3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
              {t.home.packagesKicker}
            </p>
            <GoldTextReveal
              as="h2"
              tone="light"
              text={t.home.packagesTitle}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
            <p className="text-sm text-[#1C1C1C]/75">
              {t.home.packagesNote}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {activePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-xl p-8 flex flex-col justify-between border transition-colors ${
                  pkg.highlighted
                    ? 'bg-[#101010] text-white border-[#C9A45C]'
                    : 'bg-white text-[#101010] border-[#101010]/10'
                }`}
              >
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-serif text-2xl font-semibold">
                        {pkg.name[language]}
                      </h3>
                      {pkg.highlighted && (
                        <span className="text-xs font-medium text-[#D9BC82]">
                          {t.packagesPage.recommended}
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${pkg.highlighted ? 'text-white/70' : 'text-[#1C1C1C]/70'}`}>
                      {pkg.audience[language]}
                    </p>
                  </div>

                  <div className={`py-4 border-y ${pkg.highlighted ? 'border-white/10' : 'border-[#101010]/10'}`}>
                    <span className={`text-xs block mb-1 ${pkg.highlighted ? 'text-white/60' : 'text-[#1C1C1C]/60'}`}>
                      {t.home.startingFrom}
                    </span>
                    <span className="font-serif text-3xl font-semibold text-[#C9A45C] tabular-nums">
                      {formatMad(pkg.startingPriceMad, language)}
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm">
                    {pkg.features[language].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                        <span className={pkg.highlighted ? 'text-white/85' : 'text-[#1C1C1C]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('booking', { preselect: { packageId: pkg.id } })
                    }
                    className={`w-full py-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                      pkg.highlighted
                        ? 'bg-[#C9A45C] text-[#101010] hover:bg-[#D9BC82]'
                        : 'bg-[#101010] text-white hover:bg-[#1C1C1C]'
                    }`}
                  >
                    {t.home.choosePackage}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => navigate('packages')}
              className="text-sm font-semibold text-[#101010] border-b border-[#C9A45C] pb-1 hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              {t.home.viewAllPackages}
            </button>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (CLEARLY MARKED AS DEMO CONTENT) */}
      <section className="py-16 md:py-24 bg-white border-t border-[#101010]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
                {t.home.testimonialsKicker}
              </p>
              <GoldTextReveal
                as="h2"
                tone="light"
                text={t.home.testimonialsTitle}
                className="font-serif text-3xl sm:text-4xl font-semibold"
              />
            </div>
            <p className="text-xs text-[#1C1C1C]/65 max-w-md">
              {t.home.testimonialsDemoNotice}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#F7F6F3] border border-[#101010]/10 rounded-xl p-7 flex flex-col justify-between space-y-6"
              >
                <p className="font-serif text-lg text-[#101010] leading-relaxed">
                  « {item.quote[language]} »
                </p>
                <footer className="pt-4 border-t border-[#101010]/10 space-y-1">
                  <div className="text-sm font-semibold text-[#101010]">{item.author}</div>
                  <div className="text-xs text-[#1C1C1C]/65 flex flex-wrap items-center gap-1.5">
                    <span>{item.role[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C9A45C]">{item.eventType[language]}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 bg-[#1C1C1C] text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <GoldTextReveal
            as="h2"
            tone="dark"
            text={t.home.finalCtaTitle}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/75 max-w-2xl mx-auto">
            {t.home.finalCtaSub}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('booking')}
              className="px-8 py-4 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors cursor-pointer"
            >
              {t.home.finalCtaBtn}
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-8 py-4 border border-white/25 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
