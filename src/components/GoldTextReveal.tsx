import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface GoldTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  tone?: 'dark' | 'light';
  className?: string;
  id?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  ready?: boolean;
}

export const GoldTextReveal: React.FC<GoldTextRevealProps> = ({
  text,
  as = 'h2',
  tone = 'dark',
  className = '',
  id,
  stagger = 0.05,
  delay = 0,
  immediate = false,
  ready = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);

  // Subtle gold gradient tailored for dark obsidian vs light ivory backgrounds for crisp legibility
  const gradientClass =
    tone === 'dark'
      ? 'bg-[linear-gradient(120deg,#FFFFFF_10%,#F6E7C3_52%,#C9A45C_94%)] bg-clip-text text-transparent'
      : 'bg-[linear-gradient(120deg,#101010_18%,#4A3713_62%,#A87E30_96%)] bg-clip-text text-transparent';

  const Tag = as;

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={`${className} ${gradientClass}`}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} aria-label={text} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const wordDelay = delay + Math.min(index, 14) * stagger;
          return (
            <span
              key={`${text}-${index}-${word}`}
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] me-[0.26em] last:me-0"
            >
              <motion.span
                initial={{ y: '115%', opacity: 0 }}
                animate={
                  immediate
                    ? ready
                      ? { y: '0%', opacity: 1 }
                      : { y: '115%', opacity: 0 }
                    : undefined
                }
                whileInView={
                  !immediate && ready ? { y: '0%', opacity: 1 } : undefined
                }
                viewport={!immediate ? { once: true, amount: 0.25 } : undefined}
                transition={{
                  duration: 0.68,
                  delay: wordDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block will-change-transform ${gradientClass}`}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
};
