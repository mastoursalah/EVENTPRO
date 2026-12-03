import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, MoveHorizontal } from 'lucide-react';
import { GoldTextReveal } from './GoldTextReveal';
import { ResilientImage } from './ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { Language } from '../types/eventpro';

interface TransformationScene {
  id: string;
  beforeUrl: string;
  afterUrl: string;
  location: string;
  suggestedEventTypeFr: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  beforeSummary: Record<Language, string>;
  afterSummary: Record<Language, string>;
  interventions: Record<Language, string[]>;
}

const SCENES: TransformationScene[] = [
  {
    id: 'transform-gala-corniche',
    beforeUrl: GENERATED_IMAGES.beforeGala,
    afterUrl: GENERATED_IMAGES.heroGala,
    location: 'Casablanca · Corniche',
    suggestedEventTypeFr: 'Galas et événements VIP',
    category: {
      fr: 'Gala & Dîner Prestige',
      en: 'Gala & Prestige Dinner',
      ar: 'حفل غالا وعشاء فاخر',
    },
    title: {
      fr: 'Grand Salon Panoramique Corniche',
      en: 'Corniche Panoramic Grand Ballroom',
      ar: 'القاعة البانورامية الكبرى بالكورنيش',
    },
    beforeSummary: {
      fr: 'Volume brut en lumière naturelle sans habillage ni mise en scène.',
      en: 'Unstaged daylight ballroom prior to rigging, drapery, and table styling.',
      ar: 'قاعة فارغة بإضاءة طبيعية قبل تركيب الستائر والإضاءة وتنسيق الطاولات.',
    },
    afterSummary: {
      fr: 'Lustres en cristal, dorures chaudes, compositions florales hautes et art de la table.',
      en: 'Crystal chandeliers, warm amber uplighting, elevated florals, and bespoke tableware.',
      ar: 'ثريات كريستال، إضاءة دافئة فاخرة، تنسيقات زهور مرتفعة وموائد راقية.',
    },
    interventions: {
      fr: [
        'Suspension de lustres cristal & éclairage architectural chaud',
        'Centres de table floraux monumentaux sur pieds dorés',
        'Verrerie taillée, assiettes de présentation or et napperie sur mesure',
      ],
      en: [
        'Suspended crystal chandeliers & warm architectural uplighting',
        'Elevated floral centerpieces on brushed-brass stands',
        'Cut crystal stemware, gold charger plates, and custom linens',
      ],
      ar: [
        'تعليق ثريات الكريستال وتصميم إضاءة معمارية دافئة',
        'تنسيقات زهور فاخرة على حوامل نحاسية ذهبية',
        'أدوات مائدة فاخرة، أطباق ذهبية ومفارش مصممة خصيصاً',
      ],
    },
  },
  {
    id: 'transform-wedding-anfa',
    beforeUrl: GENERATED_IMAGES.beforeWedding,
    afterUrl: GENERATED_IMAGES.wedding,
    location: 'Casablanca · Anfa',
    suggestedEventTypeFr: 'Mariages',
    category: {
      fr: 'Mariage Royal & Patio',
      en: 'Royal Wedding & Courtyard',
      ar: 'زفاف ملكي وفناء أندلسي',
    },
    title: {
      fr: 'Palais & Patio Floral d’Anfa',
      en: 'Anfa Palace Courtyard & Pavilion',
      ar: 'قصر وفناء أنفا الملكي',
    },
    beforeSummary: {
      fr: 'Patio en marbre et arcades sculpturales à l’état architectural pur.',
      en: 'Architectural marble courtyard and carved Moroccan arches prior to staging.',
      ar: 'فناء رخامي وأقواس مغربية منحوتة في حالتها المعمارية الأصلية.',
    },
    afterSummary: {
      fr: 'Arches de roses blanches, allée aux chandelles et réception royale nocturne.',
      en: 'Monumental white rose arches, candlelit aisle, and luminous evening banquet.',
      ar: 'أقواس من الورود البيضاء، ممر بالشموع واستقبال مسائي ملكي.',
    },
    interventions: {
      fr: [
        'Arches fleuries de roses blanches & orchidées sur colonnades',
        'Allée bordée de photophores en laiton et bouquets au sol',
        'Mise en lumière dorée des arcades et dressage des tables royales',
      ],
      en: [
        'White rose & orchid floral arches framing sculpted columns',
        'Candlelit brass hurricane aisle and abundant meadow runners',
        'Warm amber arcade wash lighting and royal banquet seating',
      ],
      ar: [
        'أقواس ورود بيضاء وأوركيد تحيط بالأعمدة المنحوتة',
        'ممر مضاء بالشموع والفوانيس النحاسية وتنسيقات أرضية',
        'إضاءة ذهبية للأقواس وتجهيز موائد الاستقبال الملكي',
      ],
    },
  },
  {
    id: 'transform-terrace-dar-bouazza',
    beforeUrl: GENERATED_IMAGES.beforeTerrace,
    afterUrl: GENERATED_IMAGES.engagement,
    location: 'Casablanca · Dar Bouazza',
    suggestedEventTypeFr: 'Fiançailles',
    category: {
      fr: 'Fiançailles & Jardin Crépuscule',
      en: 'Engagement & Twilight Garden',
      ar: 'خطوبة وحديقة عند الغروب',
    },
    title: {
      fr: 'Terrasse & Jardins de Dar Bouazza',
      en: 'Dar Bouazza Garden & Sunset Terrace',
      ar: 'حدائق وشرفة دار بوعزة',
    },
    beforeSummary: {
      fr: 'Esplanade en pierre nue bordée d’oliviers avant aménagement.',
      en: 'Open stone terrace framed by olive trees before styling and table setting.',
      ar: 'شرفة حجرية مفتوحة محاطة بأشجار الزيتون قبل التجهيز والتزيين.',
    },
    afterSummary: {
      fr: 'Ciel de lanternes dorées, longues tables fleuries et ambiance intime au crépuscule.',
      en: 'Canopy of warm brass lanterns, candlelit banquet table, and twilight romance.',
      ar: 'سقف من الفوانيس الذهبية، مائدة طويلة مزينة بالزهور وأجواء غروب شاعرية.',
    },
    interventions: {
      fr: [
        'Canopée suspendue de lanternes marocaines et guirlandes ambrées',
        'Grande table impériale en lin ivoire, bougies effilées et verrerie or',
        'Chemins fleuris intégrés entre les oliviers centenaires',
      ],
      en: [
        'Overhead canopy of Moroccan brass lanterns and warm bistro lights',
        'Ivory linen imperial table with taper candles and gold glassware',
        'Integrated floral garlands weaving between heritage olive trees',
      ],
      ar: [
        'سقف معلّق من الفوانيس المغربية والأضواء الدافئة',
        'مائدة إمبراطورية بمفارش عاجية وشموع طويلة وأكواب ذهبية',
        'ممرات وتنسيقات زهور طبيعية مندمجة مع أشجار الزيتون',
      ],
    },
  },
];

export const BeforeAfterSection: React.FC = () => {
  const { language, t, navigate, isRtl } = useApp();
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  // splitPercent represents the divider position from physical left (0% = full After, 100% = full Before)
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isPresetTransitioning, setIsPresetTransitioning] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const hasAutoSweptRef = useRef(false);
  const sweepTimerRef = useRef<number | null>(null);

  const activeScene = SCENES[activeSceneIndex];

  const clearSweepTimer = useCallback(() => {
    if (sweepTimerRef.current !== null) {
      window.clearTimeout(sweepTimerRef.current);
      sweepTimerRef.current = null;
    }
  }, []);

  // Subtle first-view reveal sweep when section enters viewport (respects reduced motion)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || hasAutoSweptRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasAutoSweptRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoSweptRef.current) {
          hasAutoSweptRef.current = true;
          clearSweepTimer();
          setIsPresetTransitioning(true);
          setSplitPercent(72);
          sweepTimerRef.current = window.setTimeout(() => {
            setSplitPercent(44);
            sweepTimerRef.current = null;
          }, 260);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearSweepTimer();
    };
  }, [clearSweepTimer]);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    clearSweepTimer();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPresetTransitioning(false);
    setIsDragging(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handlePresetClick = (targetPercent: number) => {
    clearSweepTimer();
    setIsDragging(false);
    setIsPresetTransitioning(true);
    setSplitPercent(targetPercent);
  };

  const handleSelectScene = (idx: number) => {
    if (idx === activeSceneIndex) return;
    clearSweepTimer();
    setActiveSceneIndex(idx);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPresetTransitioning(false);
      setSplitPercent(50);
      return;
    }
    setIsPresetTransitioning(true);
    setSplitPercent(74);
    sweepTimerRef.current = window.setTimeout(() => {
      setSplitPercent(48);
      sweepTimerRef.current = null;
    }, 180);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      clearSweepTimer();
      setIsPresetTransitioning(true);
      setSplitPercent((prev) => Math.max(0, prev - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      clearSweepTimer();
      setIsPresetTransitioning(true);
      setSplitPercent((prev) => Math.min(100, prev + 6));
    } else if (e.key === 'Home') {
      e.preventDefault();
      handlePresetClick(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      handlePresetClick(100);
    }
  };

  const afterShare = Math.round(100 - splitPercent);
  const transitionClass =
    isDragging || !isPresetTransitioning
      ? ''
      : 'transition-[clip-path,left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

  return (
    <section className="py-16 md:py-24 bg-[#101010] text-white border-y border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82] uppercase">
              {t.home.beforeAfter.kicker}
            </p>
            <GoldTextReveal
              as="h2"
              tone="dark"
              text={t.home.beforeAfter.title}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              {t.home.beforeAfter.subtitle}
            </p>
          </div>

          {/* Preset comparison controls + live percentage readout */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handlePresetClick(100)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                splitPercent >= 95
                  ? 'bg-[#C9A45C] text-[#101010] border-[#C9A45C] font-semibold'
                  : 'bg-[#1C1C1C] text-white/80 border-white/15 hover:border-[#C9A45C]/60'
              }`}
            >
              {t.home.beforeAfter.presetBefore}
            </button>
            <button
              type="button"
              onClick={() => handlePresetClick(50)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                splitPercent > 35 && splitPercent < 65
                  ? 'bg-[#C9A45C] text-[#101010] border-[#C9A45C] font-semibold'
                  : 'bg-[#1C1C1C] text-white/80 border-white/15 hover:border-[#C9A45C]/60'
              }`}
            >
              {t.home.beforeAfter.presetSplit}
            </button>
            <button
              type="button"
              onClick={() => handlePresetClick(0)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                splitPercent <= 5
                  ? 'bg-[#C9A45C] text-[#101010] border-[#C9A45C] font-semibold'
                  : 'bg-[#1C1C1C] text-white/80 border-white/15 hover:border-[#C9A45C]/60'
              }`}
            >
              {t.home.beforeAfter.presetAfter}
            </button>
          </div>
        </div>

        {/* Main Interactive Stage + Transformation Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive Before & After Viewport (Physical LTR coordinates for pointer accuracy) */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={stageRef}
              dir="ltr"
              role="slider"
              tabIndex={0}
              aria-label={t.home.beforeAfter.sliderAriaLabel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={afterShare}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-[#1C1C1C] select-none touch-none cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScene.id}
                  initial={{ opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {/* Base Layer: AFTER (Fully Decorated Room, revealed on the right side of divider) */}
                  <ResilientImage
                    src={activeScene.afterUrl}
                    alt={`${activeScene.title[language]} — ${t.home.beforeAfter.afterLabel}`}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />

                  {/* Clipped Overlay Layer: BEFORE (Raw Undecorated Room, left side from 0% to splitPercent%) */}
                  <div
                    className={`absolute inset-0 ${transitionClass}`}
                    style={{
                      clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                      willChange: 'clip-path',
                    }}
                  >
                    <ResilientImage
                      src={activeScene.beforeUrl}
                      alt={`${activeScene.title[language]} — ${t.home.beforeAfter.beforeLabel}`}
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                    {/* Subtle desaturating scrim on raw room to heighten architectural contrast */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Soft Scrim on After Layer edges for crisp corner label contrast */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none"
                    aria-hidden="true"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Corner Labels (Positioned cleanly over respective visual sides) */}
              <div
                className={`absolute top-4 left-4 z-10 px-3 py-1.5 rounded bg-[#101010]/85 border border-white/20 text-[11px] font-medium tracking-[0.12em] uppercase text-white/90 pointer-events-none transition-opacity duration-200 ${
                  splitPercent < 12 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {t.home.beforeAfter.beforeLabel}
              </div>

              <div
                className={`absolute top-4 right-4 z-10 px-3 py-1.5 rounded bg-[#C9A45C] text-[#101010] text-[11px] font-semibold tracking-[0.12em] uppercase pointer-events-none transition-opacity duration-200 ${
                  splitPercent > 88 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {t.home.beforeAfter.afterLabel}
              </div>

              {/* Reveal Seam Glow & Champagne Gold Divider + Circular Handle */}
              <div
                className={`absolute top-0 bottom-0 z-20 pointer-events-none -translate-x-1/2 ${transitionClass}`}
                style={{ left: `${splitPercent}%`, willChange: 'left' }}
              >
                {/* Luminous reveal aura along the divider */}
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-transparent via-[#D9BC82]/25 to-transparent"
                  aria-hidden="true"
                />
                {/* Crisp 2px Champagne Gold hairline */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-[#D9BC82]" />

                {/* Interactive Handle Knob */}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#101010] border-2 border-[#D9BC82] text-[#D9BC82] flex items-center justify-center shadow-lg transition-transform duration-150 ${
                    isDragging ? 'scale-110 bg-[#C9A45C] text-[#101010]' : ''
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Bottom Caption Bar inside Comparison Frame */}
              <div
                dir={isRtl ? 'rtl' : 'ltr'}
                className="absolute inset-x-0 bottom-0 z-10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/85 pointer-events-none"
              >
                <span className="truncate">{t.home.beforeAfter.dragHint}</span>
                <span className="font-mono tabular-nums text-[#D9BC82]">
                  {afterShare}% {t.home.beforeAfter.afterLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Detail Panel */}
          <div className="lg:col-span-4 bg-[#1C1C1C] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#D9BC82] flex flex-wrap items-center gap-1.5">
                    <span>{activeScene.category[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white/60">{activeScene.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    {activeScene.title[language]}
                  </h3>
                </div>

                {/* Before vs After concise comparison notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 border-y border-white/10 py-4">
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium tracking-wider uppercase text-white/50">
                      {t.home.beforeAfter.beforeLabel}
                    </p>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {activeScene.beforeSummary[language]}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium tracking-wider uppercase text-[#D9BC82]">
                      {t.home.beforeAfter.afterLabel}
                    </p>
                    <p className="text-xs text-white/90 leading-relaxed">
                      {activeScene.afterSummary[language]}
                    </p>
                  </div>
                </div>

                {/* Staging Transformation Checklist */}
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-white/60">
                    {t.home.beforeAfter.scopeLabel}
                  </p>
                  <ul className="space-y-2.5">
                    {activeScene.interventions[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 mt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() =>
                  navigate('booking', {
                    preselect: {
                      eventType: activeScene.suggestedEventTypeFr,
                      location: activeScene.title.fr,
                    },
                  })
                }
                className="w-full py-3.5 px-5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.home.beforeAfter.bookTransformBtn}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Venue Scene Selector Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {SCENES.map((scene, idx) => {
            const isSelected = idx === activeSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => handleSelectScene(idx)}
                className={`text-start p-3 rounded-xl border transition-all flex items-center gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1C1C] border-[#C9A45C] text-white'
                    : 'bg-[#101010] border-white/10 text-white/75 hover:border-white/30 hover:bg-[#1C1C1C]/60'
                }`}
              >
                <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0 bg-[#1C1C1C] relative">
                  <ResilientImage
                    src={scene.afterUrl}
                    alt={scene.title[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[11px] font-medium text-[#D9BC82] truncate">
                    {scene.category[language]} · {scene.location}
                  </p>
                  <p className="font-serif text-base font-semibold text-white truncate">
                    {scene.title[language]}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-white/40 shrink-0">
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
