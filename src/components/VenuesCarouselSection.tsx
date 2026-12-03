import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Users } from 'lucide-react';
import { GoldTextReveal } from './GoldTextReveal';
import { ResilientImage } from './ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { Language } from '../types/eventpro';

interface VenueSlide {
  id: string;
  imageUrl: string;
  district: string;
  capacity: string;
  suggestedEventTypeFr: string;
  styleTag: Record<Language, string>;
  name: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

const VENUE_SLIDES: VenueSlide[] = [
  {
    id: 'venue-corniche',
    imageUrl: GENERATED_IMAGES.heroGala,
    district: 'Casablanca · Corniche',
    capacity: '120 – 350',
    suggestedEventTypeFr: 'Galas et événements VIP',
    styleTag: {
      fr: 'Salon Panoramique · Vue Océan',
      en: 'Panoramic Ballroom · Ocean View',
      ar: 'قاعة بانورامية · إطلالة بحرية',
    },
    name: {
      fr: 'Grand Salon Panoramique Corniche',
      en: 'Corniche Panoramic Grand Ballroom',
      ar: 'القاعة البانورامية الكبرى بالكورنيش',
    },
    description: {
      fr: 'Hauteur sous plafond majestueuse, lustres en cristal et baies vitrées ouvrant sur le front de mer de Casablanca.',
      en: 'Soaring ceilings, crystal chandeliers, and floor-to-ceiling windows overlooking Casablanca’s Atlantic coastline.',
      ar: 'أسقف عالية وثريات كريستال مع واجهات زجاجية بانورامية مطلة على ساحل الدار البيضاء.',
    },
    highlights: {
      fr: ['Voiturier & protocole VIP', 'Acoustique orchestrale', 'Cuisine traiteur intégrée'],
      en: ['VIP valet & protocol', 'Orchestral acoustics', 'Dedicated banquet kitchen'],
      ar: ['خدمة ركن السيارات وكبار الشخصيات', 'صوتيات متكاملة', 'مطبخ ضيافة مجهز'],
    },
  },
  {
    id: 'venue-anfa',
    imageUrl: GENERATED_IMAGES.wedding,
    district: 'Casablanca · Anfa',
    capacity: '100 – 450',
    suggestedEventTypeFr: 'Mariages',
    styleTag: {
      fr: 'Palais & Patio Architectural',
      en: 'Palace Courtyard & Pavilion',
      ar: 'قصر وفناء معماري أصيل',
    },
    name: {
      fr: 'Palais & Patio Floral d’Anfa',
      en: 'Anfa Palace Courtyard & Pavilion',
      ar: 'قصر وفناء أنفا الملكي',
    },
    description: {
      fr: 'Arcades marocaines sculptées, marbre blanc et grande nef modulable idéale pour les cérémonies de mariage et réceptions familiales.',
      en: 'Carved Moroccan arches, white marble floors, and a grand adaptable hall ideal for timeless wedding receptions.',
      ar: 'أقواس مغربية منحوتة وأرضيات رخامية رحبة مثالية لحفلات الزفاف والاستقبالات العائلية.',
    },
    highlights: {
      fr: ['Salon des mariés privé', 'Arches florales grand format', 'Accès privé sécurisé'],
      en: ['Private bridal suite', 'Monumental floral rigging', 'Gated private arrival'],
      ar: ['جناح خاص للعروسين', 'تجهيز لأقواس الزهور الكبرى', 'مدخل خاص ومؤمّن'],
    },
  },
  {
    id: 'venue-dar-bouazza',
    imageUrl: GENERATED_IMAGES.engagement,
    district: 'Casablanca · Dar Bouazza',
    capacity: '40 – 160',
    suggestedEventTypeFr: 'Fiançailles',
    styleTag: {
      fr: 'Terrasse Jardin au Crépuscule',
      en: 'Twilight Garden Terrace',
      ar: 'شرفة حديقة عند الغروب',
    },
    name: {
      fr: 'Terrasse & Jardins de Dar Bouazza',
      en: 'Dar Bouazza Garden & Sunset Terrace',
      ar: 'حدائق وشرفة دار بوعزة',
    },
    description: {
      fr: 'Cadre lumineux en plein air entouré d’oliviers et d’arcades en pierre, parfait pour des fiançailles intimistes et dîners d’été.',
      en: 'Luminous open-air stone terrace framed by olive trees, crafted for intimate engagements and twilight dinners.',
      ar: 'فضاء مفتوح محاط بأشجار الزيتون والأقواس الحجرية، مثالي لحفلات الخطوبة وعشاء الغروب.',
    },
    highlights: {
      fr: ['Éclairage lanternes & guirlandes', 'Espace cocktail en plein air', 'Solution couverte de repli'],
      en: ['Lantern & string lighting', 'Open-air cocktail lawn', 'Covered weather backup'],
      ar: ['إضاءة فوانيس دافئة', 'حديقة لحفل الكوكتيل', 'فضاء داخلي بديل'],
    },
  },
  {
    id: 'venue-californie',
    imageUrl: GENERATED_IMAGES.privateSoiree,
    district: 'Casablanca · Californie',
    capacity: '30 – 120',
    suggestedEventTypeFr: 'Soirées privées',
    styleTag: {
      fr: 'Salon Privé & Lounge Feutré',
      en: 'Private Villa Lounge',
      ar: 'صالون خاص ولاونج مسائي',
    },
    name: {
      fr: 'Salon Privé & Lounge Californie',
      en: 'Californie Private Lounge & Dining',
      ar: 'صالون كاليفورنيا الخاص',
    },
    description: {
      fr: 'Atmosphère confidentielle aux matériaux sombres et dorés, équipée d’un bar en marbre noir et d’un éclairage d’ambiance ambré.',
      en: 'Confidential dark-stone and gold salon featuring a black marble bar and warm architectural uplighting.',
      ar: 'أجواء خاصة من الرخام الأسود والذهبي مع ركن ضيافة وإضاءة مسائية راقية.',
    },
    highlights: {
      fr: ['Privatisation totale', 'Mixologie & chef privé', 'Sonorisation lounge acoustique'],
      en: ['Full venue buyout', 'Bespoke mixology & chef', 'Acoustic lounge audio'],
      ar: ['حجز حصري بالكامل', 'مشروبات مبتكرة وطاهٍ خاص', 'صوتيات موسيقية هادئة'],
    },
  },
  {
    id: 'venue-cfc',
    imageUrl: GENERATED_IMAGES.corporate,
    district: 'Casablanca · Finance City',
    capacity: '80 – 500',
    suggestedEventTypeFr: 'Conférences et séminaires',
    styleTag: {
      fr: 'Auditorium Exécutif & Congrès',
      en: 'Executive Auditorium',
      ar: 'قاعة مؤتمرات تنفيذية',
    },
    name: {
      fr: 'Auditorium Exécutif Casablanca Finance City',
      en: 'Casablanca Finance City Executive Auditorium',
      ar: 'قاعة المؤتمرات بالقطب المالي',
    },
    description: {
      fr: 'Scène équipée d’un écran LED grand format, cabines de traduction simultanée et foyers dédiés au networking corporate.',
      en: 'Tiered seating auditorium equipped with panoramic LED screen, interpretation booths, and executive networking foyers.',
      ar: 'مدرج مجهز بشاشة عرض ضخمة وغرف ترجمة فورية وفضاءات للتواصل المهني.',
    },
    highlights: {
      fr: ['Régie AV & streaming 4K', '3 salles de sous-commission', 'Accueil badges & presse'],
      en: ['4K AV & livestream control', '3 breakout meeting suites', 'Delegate badging foyer'],
      ar: ['تجهيز سمعي بصري وبث مباشر', '3 قاعات ورشات جانبية', 'مكتب تسجيل واستقبال'],
    },
  },
  {
    id: 'venue-racine',
    imageUrl: GENERATED_IMAGES.productLaunch,
    district: 'Casablanca · Quartier Racine',
    capacity: '50 – 200',
    suggestedEventTypeFr: 'Lancements de produits',
    styleTag: {
      fr: 'Galerie Travertin & Showroom',
      en: 'Travertine Gallery & Showroom',
      ar: 'معرض رخام الترافرتين وصالة عرض',
    },
    name: {
      fr: 'Galerie Travertin Quartier Racine',
      en: 'Racine District Travertine Gallery',
      ar: 'معرض حي راسين المعماري',
    },
    description: {
      fr: 'Espace d’exposition épuré en pierre naturelle et éclairage muséal directionnel pour lancements de produits et expositions de marques.',
      en: 'Minimalist natural stone exhibition hall with museum-grade spotlighting tailored for luxury brand reveals.',
      ar: 'فضاء عرض بسيط من الحجر الطبيعي بإضاءة متحفية موجهة لإطلاق المنتجات الفاخرة.',
    },
    highlights: {
      fr: ['Socles & vitrines modulables', 'Éclairage directionnel CRI 95+', 'Espace presse & cocktail'],
      en: ['Modular display plinths', 'CRI 95+ gallery lighting', 'Press & cocktail lounge'],
      ar: ['منصات عرض قابلة للتعديل', 'إضاءة معارض احترافية', 'ركن للصحافة والضيافة'],
    },
  },
];

export const VenuesCarouselSection: React.FC = () => {
  const { language, t, navigate, isRtl } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeVenue = VENUE_SLIDES[activeIndex];

  const selectSlide = (nextIdx: number) => {
    const normalized = (nextIdx + VENUE_SLIDES.length) % VENUE_SLIDES.length;
    setDirection(normalized >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  useEffect(() => {
    const btn = cardRefs.current[activeIndex];
    if (btn && trackRef.current) {
      btn.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      selectSlide(isRtl ? activeIndex - 1 : activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      selectSlide(isRtl ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      aria-labelledby="venues-carousel-title"
      onKeyDown={handleKeyDown}
      className="py-16 md:py-24 bg-[#F7F6F3]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Section Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
              {t.home.venues.kicker}
            </p>
            <GoldTextReveal
              as="h2"
              id="venues-carousel-title"
              tone="light"
              text={t.home.venues.title}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
            <p className="text-sm sm:text-base text-[#1C1C1C]/75">
              {t.home.venues.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-xs text-[#1C1C1C]/70 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(VENUE_SLIDES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectSlide(activeIndex - 1)}
                aria-label={t.home.venues.prevLabel}
                className="w-11 h-11 rounded-full border border-[#101010]/20 bg-white text-[#101010] hover:bg-[#101010] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => selectSlide(activeIndex + 1)}
                aria-label={t.home.venues.nextLabel}
                className="w-11 h-11 rounded-full border border-[#101010]/20 bg-white text-[#101010] hover:bg-[#101010] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Panoramic Stage */}
        <div className="relative rounded-2xl overflow-hidden bg-[#101010] border border-[#101010]/15 min-h-[440px] md:min-h-[540px] flex items-end">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeVenue.id}
              initial={{ opacity: 0, x: direction * (isRtl ? -28 : 28), scale: 1.015 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * (isRtl ? 28 : -28) }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ResilientImage
                src={activeVenue.imageUrl}
                alt={activeVenue.name[language]}
                fallbackTitle={activeVenue.name[language]}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-[#101010]/20"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeVenue.id}-content`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D9BC82]">
                  <span>{activeVenue.styleTag[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-white/85">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                    {activeVenue.district}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-white/85 tabular-nums">
                    <Users className="w-3.5 h-3.5 text-[#C9A45C]" />
                    {t.home.venues.capacityLabel} : {activeVenue.capacity}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-white">
                  {activeVenue.name[language]}
                </h3>

                <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                  {activeVenue.description[language]}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-white/75">
                  {activeVenue.highlights[language].map((hl, i) => (
                    <span key={hl} className="inline-flex items-center gap-2">
                      {i > 0 && <span aria-hidden="true" className="text-[#C9A45C]">·</span>}
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    navigate('booking', {
                      preselect: {
                        eventType: activeVenue.suggestedEventTypeFr,
                        location: activeVenue.name.fr,
                      },
                    })
                  }
                  className="px-6 py-3.5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.home.venues.bookVenueBtn}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Horizontal Scrollable Venue Strip */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          role="tablist"
          aria-label={t.home.venues.title}
        >
          {VENUE_SLIDES.map((venue, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={venue.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectSlide(idx)}
                className={`snap-center shrink-0 w-[260px] sm:w-[290px] text-start rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer bg-white ${
                  active
                    ? 'border-[#C9A45C] ring-1 ring-[#C9A45C]'
                    : 'border-[#101010]/10 opacity-75 hover:opacity-100 hover:border-[#101010]/30'
                }`}
              >
                <div className="aspect-[16/10] bg-[#1C1C1C] overflow-hidden relative">
                  <ResilientImage
                    src={venue.imageUrl}
                    alt={venue.name[language]}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2 start-2 px-2 py-0.5 bg-[#101010]/85 text-[#D9BC82] font-mono text-[11px] rounded tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-[11px] text-[#C9A45C] truncate">
                    {venue.district} · {venue.capacity}
                  </div>
                  <div className="font-serif text-base font-semibold text-[#101010] truncate">
                    {venue.name[language]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
