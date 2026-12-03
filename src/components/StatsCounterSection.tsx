import React, { useEffect, useRef, useState } from 'react';
import { Award, CalendarCheck, Handshake, Sparkles } from 'lucide-react';
import { GoldTextReveal } from './GoldTextReveal';
import { useApp } from '../context/AppContext';

interface CounterCardProps {
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  active: boolean;
  durationMs?: number;
}

const AnimatedCounterCard: React.FC<CounterCardProps> = ({
  target,
  suffix,
  label,
  sublabel,
  icon,
  active,
  durationMs = 1700,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out cubic settling
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, durationMs]);

  return (
    <div className="bg-[#101010] p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-colors hover:bg-[#171717]">
      <div className="flex items-center justify-between">
        <div className="w-11 h-11 rounded-md border border-[#C9A45C]/40 bg-[#181818] flex items-center justify-center text-[#C9A45C]">
          {icon}
        </div>
        <span className="h-px w-10 bg-white/15" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <div className="font-serif text-4xl sm:text-5xl font-semibold text-white tracking-tight tabular-nums">
          {count}
          <span className="text-[#D9BC82]">{suffix}</span>
        </div>
        <h3 className="text-sm sm:text-base font-semibold text-white tracking-wide">
          {label}
        </h3>
        <p className="text-xs text-white/60 leading-relaxed">{sublabel}</p>
      </div>
    </div>
  );
};

export const StatsCounterSection: React.FC = () => {
  const { t, bookings } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const statsItems = [
    {
      key: 'events',
      target: 250,
      suffix: '+',
      label: t.home.stats.items[0].label,
      sublabel: t.home.stats.items[0].sublabel,
      icon: <CalendarCheck className="w-5 h-5" strokeWidth={1.6} />,
    },
    {
      key: 'clients',
      target: 98,
      suffix: '%',
      label: t.home.stats.items[1].label,
      sublabel: t.home.stats.items[1].sublabel,
      icon: <Award className="w-5 h-5" strokeWidth={1.6} />,
    },
    {
      key: 'partners',
      target: 85,
      suffix: '+',
      label: t.home.stats.items[2].label,
      sublabel: t.home.stats.items[2].sublabel,
      icon: <Handshake className="w-5 h-5" strokeWidth={1.6} />,
    },
    {
      key: 'bookings',
      target: 418 + bookings.length,
      suffix: '+',
      label: t.home.stats.items[3].label,
      sublabel: t.home.stats.items[3].sublabel,
      icon: <Sparkles className="w-5 h-5" strokeWidth={1.6} />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stats-section-title"
      className="bg-[#101010] text-white py-16 md:py-24 border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D9BC82]">
              {t.home.stats.kicker}
            </p>
            <GoldTextReveal
              as="h2"
              id="stats-section-title"
              tone="dark"
              text={t.home.stats.title}
              className="font-serif text-3xl sm:text-4xl font-semibold"
            />
          </div>
          <p className="text-xs sm:text-sm text-white/65 max-w-md">
            {t.home.stats.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15 rounded-xl overflow-hidden">
          {statsItems.map((item) => (
            <AnimatedCounterCard
              key={item.key}
              target={item.target}
              suffix={item.suffix}
              label={item.label}
              sublabel={item.sublabel}
              icon={item.icon}
              active={hasEntered}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
