import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Compass,
  Crown,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { GoldTextReveal } from './GoldTextReveal';
import { useApp } from '../context/AppContext';

const PHASE_ICONS = [
  CalendarCheck,
  Compass,
  Sparkles,
  Users,
  SlidersHorizontal,
  Crown,
];

export const EventTimelineSection: React.FC = () => {
  const { t, navigate, isRtl } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const phases = t.home.timeline.phases;

  return (
    <section
      aria-labelledby="event-timeline-title"
      className="py-16 md:py-24 bg-white border-y border-[#101010]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C] uppercase">
              {t.home.timeline.kicker}
            </p>
            <GoldTextReveal
              as="h2"
              id="event-timeline-title"
              tone="light"
              text={t.home.timeline.title}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
            <p className="text-sm sm:text-base text-[#1C1C1C]/75 leading-relaxed">
              {t.home.timeline.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('booking')}
            className="self-start lg:self-auto px-6 py-3.5 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>{t.home.timeline.ctaLabel}</span>
            <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Scroll-Driven Vertical Timeline */}
        <div ref={trackRef} className="relative max-w-5xl mx-auto">
          {/* Base Track Spine: mobile left/start rail, desktop centered spine */}
          <div
            className="absolute top-3 bottom-3 start-5 md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2 w-px bg-[#101010]/12"
            aria-hidden="true"
          />

          {/* Progressive Animated Gold Spine Fill */}
          <motion.div
            className="absolute top-3 bottom-3 start-5 md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2 w-[2px] bg-gradient-to-b from-[#D9BC82] via-[#C9A45C] to-[#8C6923] origin-top will-change-transform"
            style={{
              scaleY: shouldReduceMotion ? 1 : smoothProgress,
            }}
            aria-hidden="true"
          />

          <ol className="space-y-8 md:space-y-12">
            {phases.map((phase, idx) => {
              const Icon = PHASE_ICONS[idx % PHASE_ICONS.length];
              const isLeftColumn = idx % 2 === 0;
              const isGrandFinale = idx === phases.length - 1;

              return (
                <li
                  key={phase.step}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-start"
                >
                  {/* Timeline Step Node on Spine */}
                  <motion.div
                    initial={shouldReduceMotion ? false : { scale: 0.75, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute top-5 start-5 md:start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums border-2 transition-colors ${
                      isGrandFinale
                        ? 'bg-[#C9A45C] text-[#101010] border-[#101010] shadow-md'
                        : 'bg-[#101010] text-[#D9BC82] border-[#C9A45C]'
                    }`}
                  >
                    {phase.step}
                  </motion.div>

                  {/* Milestone Card positioned on alternating desktop column */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 28,
                          }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`ps-14 md:ps-0 ${
                      isLeftColumn
                        ? 'md:col-start-1 md:pe-12'
                        : 'md:col-start-2 md:ps-12'
                    }`}
                  >
                    <article
                      className={`rounded-xl p-6 sm:p-7 border transition-colors ${
                        isGrandFinale
                          ? 'bg-[#101010] text-white border-[#C9A45C]'
                          : 'bg-[#F7F6F3] text-[#101010] border-[#101010]/10 hover:border-[#C9A45C]/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="space-y-1">
                          <span
                            className={`text-xs font-mono tracking-[0.1em] uppercase tabular-nums block ${
                              isGrandFinale ? 'text-[#D9BC82]' : 'text-[#9A742B]'
                            }`}
                          >
                            {phase.timeframe}
                          </span>
                          <h3
                            className={`font-serif text-xl sm:text-2xl font-semibold leading-snug ${
                              isGrandFinale ? 'text-white' : 'text-[#101010]'
                            }`}
                          >
                            {phase.title}
                          </h3>
                        </div>

                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                            isGrandFinale
                              ? 'bg-[#1C1C1C] border-[#C9A45C]/50 text-[#D9BC82]'
                              : 'bg-[#101010] border-[#101010] text-[#D9BC82]'
                          }`}
                          aria-hidden="true"
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                      </div>

                      <p
                        className={`text-sm leading-relaxed mb-4 ${
                          isGrandFinale ? 'text-white/80' : 'text-[#1C1C1C]/75'
                        }`}
                      >
                        {phase.summary}
                      </p>

                      <ul
                        className={`pt-4 border-t space-y-2 text-xs sm:text-sm ${
                          isGrandFinale ? 'border-white/15' : 'border-[#101010]/10'
                        }`}
                      >
                        {phase.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                            <span
                              className={
                                isGrandFinale ? 'text-white/90' : 'text-[#1C1C1C]/85'
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
