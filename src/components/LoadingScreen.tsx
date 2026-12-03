import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';

interface LoadingScreenProps {
  durationMs?: number;
  onComplete?: () => void;
}

const RADIUS = 144;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  durationMs = 8000,
  onComplete,
}) => {
  const { language } = useApp();
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);

  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const dotGroupRef = useRef<SVGGElement | null>(null);
  const completedRef = useRef(false);

  const finishLoading = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setVisible(false);
    if (onComplete) {
      onComplete();
    }
  };

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    let rafId = 0;
    let closeTimeoutId: number | null = null;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (completedRef.current) return;

      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / durationMs);
      // Smooth sine-in-out curve over full 8 seconds so the golden arc draws steadily and finishes gracefully
      const eased = -(Math.cos(Math.PI * linear) - 1) / 2;

      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = String(
          CIRCUMFERENCE * (1 - eased)
        );
      }

      if (dotGroupRef.current) {
        dotGroupRef.current.style.transform = `rotate(${eased * 360}deg)`;
      }

      const nextPercent = Math.min(100, Math.round(eased * 100));
      setPercent((prev) => (prev === nextPercent ? prev : nextPercent));

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimeoutId = window.setTimeout(() => {
          finishLoading();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimeoutId !== null) {
        window.clearTimeout(closeTimeoutId);
      }
    };
  }, [durationMs]);

  const subtitle =
    language === 'ar'
      ? 'الدار البيضاء · فن تنظيم الفعاليات'
      : language === 'en'
      ? 'Casablanca · Luxury Events'
      : 'Casablanca · Haute Scénographie';

  const skipLabel =
    language === 'ar' ? 'تخطي' : language === 'en' ? 'Skip' : 'Passer';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="salah-event-pro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Chargement SALAH EVENT PRO"
          className="fixed inset-0 z-[100] bg-[#080808] text-white flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Subtle architectural vignette */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.07)_0%,rgba(8,8,8,0)_58%)]"
            aria-hidden="true"
          />

          {/* Centerpiece Golden Ring + SALAH EVENT PRO Wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[330px] sm:h-[330px]"
          >
            <svg
              viewBox="0 0 320 320"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="salahGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E6CE9A" />
                  <stop offset="50%" stopColor="#C9A45C" />
                  <stop offset="100%" stopColor="#9A7835" />
                </linearGradient>
              </defs>

              {/* Base Track Ring */}
              <circle
                cx="160"
                cy="160"
                r={RADIUS}
                fill="none"
                stroke="rgba(201, 164, 92, 0.14)"
                strokeWidth="1"
              />

              {/* Inner Architectural Hairline */}
              <circle
                cx="160"
                cy="160"
                r={RADIUS - 12}
                fill="none"
                stroke="rgba(217, 188, 130, 0.18)"
                strokeWidth="0.75"
              />

              {/* Cardinal Hairline Ticks */}
              <line x1="160" y1="8" x2="160" y2="15" stroke="rgba(201,164,92,0.45)" strokeWidth="1" />
              <line x1="160" y1="305" x2="160" y2="312" stroke="rgba(201,164,92,0.45)" strokeWidth="1" />
              <line x1="8" y1="160" x2="15" y2="160" stroke="rgba(201,164,92,0.45)" strokeWidth="1" />
              <line x1="305" y1="160" x2="312" y2="160" stroke="rgba(201,164,92,0.45)" strokeWidth="1" />

              {/* Progressive Golden Circle Drawn Over 8 Seconds */}
              <circle
                ref={progressCircleRef}
                cx="160"
                cy="160"
                r={RADIUS}
                fill="none"
                stroke="url(#salahGoldStroke)"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE}
                transform="rotate(-90 160 160)"
              />

              {/* Precision Leading Tip Following the Golden Arc */}
              <g
                ref={dotGroupRef}
                style={{ transformOrigin: '160px 160px', transform: 'rotate(0deg)' }}
              >
                <circle cx="160" cy={160 - RADIUS} r="3.2" fill="#E6CE9A" />
              </g>
            </svg>

            {/* Centered Brand Logo: SALAH EVENT PRO */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              {/* Minimal Architectural Diamond Emblem */}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mb-3 flex items-center gap-2"
                aria-hidden="true"
              >
                <span className="w-5 h-px bg-[#C9A45C]/50" />
                <span className="w-2 h-2 rotate-45 border border-[#D9BC82]" />
                <span className="w-5 h-px bg-[#C9A45C]/50" />
              </motion.div>

              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="text-xs sm:text-sm font-medium tracking-[0.42em] text-[#D9BC82] uppercase ps-[0.42em]"
              >
                SALAH
              </motion.span>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mt-1 font-serif text-2xl sm:text-[32px] font-semibold tracking-[0.14em] text-white uppercase leading-none"
              >
                EVENT PRO
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="mt-3.5 pt-3 border-t border-[#C9A45C]/25 w-36"
              >
                <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-white/55 uppercase">
                  {subtitle}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Progress Indicator & Discreet Skip Action */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <div className="font-mono text-xs tracking-[0.22em] text-[#D9BC82] tabular-nums">
              {String(percent).padStart(2, '0')}%
            </div>

            <button
              type="button"
              onClick={finishLoading}
              className="text-[11px] tracking-[0.18em] uppercase text-white/35 hover:text-[#D9BC82] transition-colors cursor-pointer py-1 px-3"
            >
              {skipLabel}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
