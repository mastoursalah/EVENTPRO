import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GoldTextReveal } from './GoldTextReveal';
import { ResilientImage } from './ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { Language } from '../types/eventpro';

type MasonryFilter = 'ALL' | 'weddings' | 'decor' | 'soirees' | 'corporate';

interface MasonryTile {
  id: string;
  filter: Exclude<MasonryFilter, 'ALL'>;
  imageUrl: string;
  aspectClass: string;
  objectPosClass?: string;
  location: string;
  categoryLabel: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

const MASONRY_TILES: MasonryTile[] = [
  {
    id: 'ms-1',
    filter: 'weddings',
    imageUrl: GENERATED_IMAGES.wedding,
    aspectClass: 'aspect-[3/4]',
    objectPosClass: 'object-center',
    location: 'Casablanca · Anfa',
    categoryLabel: { fr: 'Mariages', en: 'Weddings', ar: 'حفلات الزفاف' },
    title: {
      fr: 'Arche Florale & Réception Palais',
      en: 'Floral Arch Palace Reception',
      ar: 'قوس الزهور واستقبال القصر',
    },
    description: {
      fr: 'Cérémonie et dîner assis sous une cascade de roses blanches et d’orchidées dans un patio marocain.',
      en: 'Seated reception framed by cascading white roses and orchids in a Moroccan courtyard.',
      ar: 'حفل استقبال فاخر تحت قوس من الورود البيضاء والأوركيد في فناء مغربي.',
    },
  },
  {
    id: 'ms-2',
    filter: 'decor',
    imageUrl: GENERATED_IMAGES.engagement,
    aspectClass: 'aspect-[4/3]',
    objectPosClass: 'object-center',
    location: 'Casablanca · Dar Bouazza',
    categoryLabel: { fr: 'Décorations', en: 'Decorations', ar: 'الديكور والتزيين' },
    title: {
      fr: 'Tables Dorées & Lanternes au Crépuscule',
      en: 'Golden Lanterns & Twilight Styling',
      ar: 'موائد ذهبية وفوانيس عند الغروب',
    },
    description: {
      fr: 'Composition florale pastel, porcelaine bordée d’or et éclairage chaleureux en terrasse face à la ville.',
      en: 'Pastel floral centerpieces, gold-rimmed porcelain, and warm terrace lantern lighting.',
      ar: 'تنسيقات زهور ناعمة وأوانٍ مذهبة وإضاءة فوانيس دافئة.',
    },
  },
  {
    id: 'ms-3',
    filter: 'corporate',
    imageUrl: GENERATED_IMAGES.corporate,
    aspectClass: 'aspect-[4/5]',
    objectPosClass: 'object-center',
    location: 'Casablanca · CFC',
    categoryLabel: {
      fr: 'Événements professionnels',
      en: 'Corporate Events',
      ar: 'فعاليات الشركات',
    },
    title: {
      fr: 'Sommet Dirigeants & Scène Architecturale',
      en: 'Executive Leadership Summit Stage',
      ar: 'قمة القادة والمنصة المعمارية',
    },
    description: {
      fr: 'Auditorium habillé de noir profond et lignes dorées avec régie LED et sonorisation conférence.',
      en: 'Obsidian architectural stage with brushed gold lighting, LED walls, and conference audio.',
      ar: 'مسرح معماري باللون الأسود والذهبي مع شاشات عرض وتجهيز صوتي متكامل.',
    },
  },
  {
    id: 'ms-4',
    filter: 'soirees',
    imageUrl: GENERATED_IMAGES.privateSoiree,
    aspectClass: 'aspect-square',
    objectPosClass: 'object-center',
    location: 'Casablanca · Californie',
    categoryLabel: { fr: 'Soirées', en: 'Soirées', ar: 'السهرات' },
    title: {
      fr: 'Soirée Privée & Bar Marbre Noir',
      en: 'Private Lounge & Black Marble Bar',
      ar: 'سهرة خاصة وركن رخام أسود',
    },
    description: {
      fr: 'Ambiance feutrée, éclairage ambré architectural et pièces florales sculpturales pour dîner confidentiel.',
      en: 'Candlelit evening reception featuring warm amber lighting and sculptural botanical arrangements.',
      ar: 'أجواء مسائية راقية بإضاءة دافئة وتنسيقات نباتية فنية.',
    },
  },
  {
    id: 'ms-5',
    filter: 'decor',
    imageUrl: GENERATED_IMAGES.heroGala,
    aspectClass: 'aspect-[4/3]',
    objectPosClass: 'object-bottom',
    location: 'Casablanca · Corniche',
    categoryLabel: { fr: 'Décorations', en: 'Decorations', ar: 'الديكور والتزيين' },
    title: {
      fr: 'Lustres Cristal & Arts de la Table',
      en: 'Crystal Chandeliers & Table Scenography',
      ar: 'ثريات الكريستال وفنون المائدة',
    },
    description: {
      fr: 'Vases dorés élancés, bouquets d’orchidées blanches et verrerie cristal pour 240 convives.',
      en: 'Tall gold trumpet vases, white orchid clouds, and crystal stemware for 240 guests.',
      ar: 'مزهريات ذهبية طويلة وأوركيد أبيض وأوانٍ كريستالية لـ 240 ضيفاً.',
    },
  },
  {
    id: 'ms-6',
    filter: 'corporate',
    imageUrl: GENERATED_IMAGES.productLaunch,
    aspectClass: 'aspect-[3/4]',
    objectPosClass: 'object-center',
    location: 'Casablanca · Racine',
    categoryLabel: {
      fr: 'Événements professionnels',
      en: 'Corporate Events',
      ar: 'فعاليات الشركات',
    },
    title: {
      fr: 'Lancement de Marque en Galerie Travertin',
      en: 'Luxury Brand Launch in Travertine Gallery',
      ar: 'إطلاق علامة فاخرة في معرض رخامي',
    },
    description: {
      fr: 'Vitrines muséales rétroéclairées et accueil presse VIP dans un écrin architectural épuré.',
      en: 'Museum-lit vitrines and VIP press reception inside a minimalist travertine exhibition space.',
      ar: 'منصات عرض مضيئة واستقبال إعلامي لكبار الشخصيات في فضاء معماري أنيق.',
    },
  },
  {
    id: 'ms-7',
    filter: 'soirees',
    imageUrl: GENERATED_IMAGES.heroGala,
    aspectClass: 'aspect-[5/4]',
    objectPosClass: 'object-top',
    location: 'Casablanca · Front de Mer',
    categoryLabel: { fr: 'Soirées', en: 'Soirées', ar: 'السهرات' },
    title: {
      fr: 'Gala de Prestige face à l’Océan',
      en: 'Oceanfront Black-Tie Evening Gala',
      ar: 'سهرة غالا مرموقة مطلة على المحيط',
    },
    description: {
      fr: 'Réception nocturne panoramique sous plafonds sculptés et lustres monumentaux.',
      en: 'Panoramic evening gala beneath carved architectural ceilings and grand crystal lighting.',
      ar: 'حفل مسائي بانورامي تحت أسقف معمارية وثريات فاخرة.',
    },
  },
  {
    id: 'ms-8',
    filter: 'weddings',
    imageUrl: GENERATED_IMAGES.wedding,
    aspectClass: 'aspect-[4/3]',
    objectPosClass: 'object-bottom',
    location: 'Casablanca · Oasis',
    categoryLabel: { fr: 'Mariages', en: 'Weddings', ar: 'حفلات الزفاف' },
    title: {
      fr: 'Table d’Honneur & Bougies Effilées',
      en: 'Head Table & Golden Taper Candles',
      ar: 'مائدة الشرف والشموع الذهبية',
    },
    description: {
      fr: 'Nappage lin ivoire, menus calligraphiés et couverts champagne dorés pour la table des mariés.',
      en: 'Ivory linen drapery, custom stationery, and brushed gold flatware for the wedding head table.',
      ar: 'أقمشة كتان عاجية وقوائم طعام مخصصة وأدوات مائدة ذهبية.',
    },
  },
];

export const MasonryGallerySection: React.FC = () => {
  const { language, t, navigate } = useApp();
  const [filter, setFilter] = useState<MasonryFilter>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filters: { id: MasonryFilter; label: string }[] = [
    { id: 'ALL', label: t.home.masonry.filterAll },
    { id: 'weddings', label: t.home.masonry.filterWeddings },
    { id: 'decor', label: t.home.masonry.filterDecor },
    { id: 'soirees', label: t.home.masonry.filterSoirees },
    { id: 'corporate', label: t.home.masonry.filterCorporate },
  ];

  const visibleTiles =
    filter === 'ALL'
      ? MASONRY_TILES
      : MASONRY_TILES.filter((item) => item.filter === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visibleTiles.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + visibleTiles.length) % visibleTiles.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleTiles.length]);

  const activeTile = lightboxIdx !== null ? visibleTiles[lightboxIdx] : null;

  return (
    <section
      aria-labelledby="masonry-gallery-title"
      className="py-16 md:py-24 bg-white border-y border-[#101010]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
              {t.home.masonry.kicker}
            </p>
            <GoldTextReveal
              as="h2"
              id="masonry-gallery-title"
              tone="light"
              text={t.home.masonry.title}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
            <p className="text-sm sm:text-base text-[#1C1C1C]/75">
              {t.home.masonry.subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={t.home.masonry.title}
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#101010] text-white'
                      : 'bg-[#F7F6F3] text-[#1C1C1C] border border-[#101010]/10 hover:border-[#C9A45C]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* True Staggered Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleTiles.map((tile, idx) => (
            <figure
              key={tile.id}
              onClick={() => setLightboxIdx(idx)}
              className="break-inside-avoid group relative overflow-hidden rounded-xl bg-[#101010] border border-[#101010]/10 cursor-pointer"
            >
              <div className={`relative w-full ${tile.aspectClass} overflow-hidden`}>
                <ResilientImage
                  src={tile.imageUrl}
                  alt={tile.title[language]}
                  fallbackTitle={tile.title[language]}
                  className={`w-full h-full object-cover ${tile.objectPosClass || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  aria-hidden="true"
                />
                <span className="absolute top-4 end-4 p-2.5 rounded-full bg-[#101010]/75 text-[#D9BC82] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
                  <div className="text-xs text-[#D9BC82] flex items-center gap-1.5">
                    <span>{tile.categoryLabel[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white/75">{tile.location}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {tile.title[language]}
                  </h3>
                  <p className="text-xs text-white/75 line-clamp-2">
                    {tile.description[language]}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#101010]/10">
          <p className="text-xs text-[#1C1C1C]/65">
            {t.home.masonry.captionNote}
          </p>
          <button
            type="button"
            onClick={() => navigate('gallery')}
            className="text-sm font-semibold text-[#101010] border-b border-[#C9A45C] pb-1 hover:text-[#C9A45C] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.home.masonry.viewAllBtn}
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeTile && lightboxIdx !== null && (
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

          {visibleTiles.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + visibleTiles.length) % visibleTiles.length)
                }
                className="absolute start-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Précédent"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % visibleTiles.length)}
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
                src={activeTile.imageUrl}
                alt={activeTile.title[language]}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
            <div className="lg:col-span-4 p-6 sm:p-8 text-white flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-[#D9BC82]">
                  {activeTile.categoryLabel[language]} · {activeTile.location}
                </p>
                <h3 className="font-serif text-2xl font-semibold">
                  {activeTile.title[language]}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {activeTile.description[language]}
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
    </section>
  );
};
