import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BeforeAfterSection } from '../components/BeforeAfterSection';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { GalleryCategory } from '../types/eventpro';

const CATEGORIES: GalleryCategory[] = [
  'Mariages',
  'Fiançailles',
  'Anniversaires',
  'Événements professionnels',
  'Soirées privées',
  'Événements VIP',
];

export const GalleryPage: React.FC = () => {
  const { gallery, language, t, navigate } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | GalleryCategory>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'ALL'
      ? gallery
      : gallery.filter((g) => g.category === selectedCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div className="bg-[#F7F6F3] min-h-screen">
      <DemoNoticeBar />

      <section className="bg-[#101010] text-white py-16 md:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
            EVENT PRO · PORTFOLIO
          </p>
          <GoldTextReveal
            as="h1"
            tone="dark"
            immediate
            text={t.galleryPage.title}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/80 leading-relaxed">
            {t.galleryPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Catégories galerie">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setLightboxIdx(null);
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#101010] text-white'
                : 'bg-white text-[#1C1C1C] border border-[#101010]/15 hover:border-[#C9A45C]'
            }`}
          >
            {t.galleryPage.filterAll}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#101010] text-white'
                  : 'bg-white text-[#1C1C1C] border border-[#101010]/15 hover:border-[#C9A45C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Staggered Masonry Gallery */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => {
            const aspectClasses = [
              'aspect-[3/4]',
              'aspect-[4/3]',
              'aspect-[4/5]',
              'aspect-square',
              'aspect-[5/4]',
              'aspect-[3/4]',
            ];
            const aspectClass = aspectClasses[idx % aspectClasses.length];
            return (
              <figure
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="break-inside-avoid group cursor-pointer bg-white border border-[#101010]/10 rounded-xl overflow-hidden flex flex-col"
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-[#1C1C1C]`}>
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.title[language]}
                    fallbackTitle={item.title[language]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity p-3 rounded-full bg-[#101010]/85 text-[#D9BC82]">
                      <Maximize2 className="w-5 h-5" />
                    </span>
                  </div>
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <div className="text-xs text-[#C9A45C] flex items-center gap-1.5">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1C1C1C]/60">{item.location}</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#101010]">
                    {item.title[language]}
                  </h2>
                  <p className="text-sm text-[#1C1C1C]/75 line-clamp-2">
                    {item.description[language]}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Interactive Before & After Comparison */}
      <BeforeAfterSection />

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 end-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label={t.galleryPage.close}
          >
            <X className="w-6 h-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                className="absolute start-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Précédent"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                className="absolute end-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Suivant"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-[#1C1C1C] border border-white/15 rounded-xl overflow-hidden">
            <div className="lg:col-span-8 bg-[#101010] max-h-[70vh] flex items-center justify-center">
              <ResilientImage
                src={activeItem.imageUrl}
                alt={activeItem.title[language]}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
            <div className="lg:col-span-4 p-6 sm:p-8 text-white flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-[#D9BC82]">
                  {activeItem.category} · {activeItem.location}
                </p>
                <h3 className="font-serif text-2xl font-semibold">
                  {activeItem.title[language]}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {activeItem.description[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(null);
                  navigate('booking');
                }}
                className="w-full py-3 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors cursor-pointer"
              >
                {t.galleryPage.organizeSimilar}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
