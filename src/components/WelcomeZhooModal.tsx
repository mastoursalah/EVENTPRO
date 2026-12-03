import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { Language } from '../types/eventpro';

interface WelcomeZhooModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: string;
    enterBtn: string;
    bookBtn: string;
    closeLabel: string;
  }
> = {
  fr: {
    kicker: 'Maison Événementielle · Casablanca',
    title: 'Welcome Zhoo',
    subtitle:
      'Bienvenue sur EVENT PRO. Nous orchestrons vos mariages, galas VIP, fiançailles et événements d’entreprise avec rigueur, raffinement et sens du détail.',
    pillars: 'Scénographie sur mesure · Coordination complète · Réceptions d’exception',
    enterBtn: 'Découvrir le site',
    bookBtn: 'Réserver un événement',
    closeLabel: 'Fermer la fenêtre de bienvenue',
  },
  en: {
    kicker: 'Luxury Event House · Casablanca',
    title: 'Welcome Zhoo',
    subtitle:
      'Welcome to EVENT PRO. We curate and deliver unforgettable weddings, private celebrations, and executive galas across Casablanca and Morocco.',
    pillars: 'Bespoke Scenography · Full Coordination · Signature Venues',
    enterBtn: 'Explore Website',
    bookBtn: 'Book an Event',
    closeLabel: 'Close welcome popup',
  },
  ar: {
    kicker: 'دار تنظيم الفعاليات · الدار البيضاء',
    title: 'Welcome Zhoo',
    subtitle:
      'مرحباً بك في EVENT PRO. نبدع في تنظيم حفلات الزفاف الملكية، السهرات الخاصة والفعاليات المهنية بأعلى معايير الفخامة والدقة في المغرب.',
    pillars: 'تصميم وديكور فاخر · مواكبة متكاملة · قاعات استقبال راقية',
    enterBtn: 'استكشاف الموقع',
    bookBtn: 'احجز مناسبتك',
    closeLabel: 'إغلاق نافذة الترحيب',
  },
};

export const WelcomeZhooModal: React.FC<WelcomeZhooModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language, navigate, isRtl } = useApp();
  const content = COPY[language];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleBookClick = () => {
    onClose();
    navigate('booking');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="welcome-zhoo-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-zhoo-title"
        >
          <motion.div
            key="welcome-zhoo-card"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#101010] border border-[#C9A45C]/45 rounded-2xl overflow-hidden shadow-2xl text-white"
          >
            {/* Top Champagne Gold Accent */}
            <div
              className="h-1 w-full bg-gradient-to-r from-[#9A7835] via-[#E6CE9A] to-[#9A7835]"
              aria-hidden="true"
            />

            {/* Editorial Visual Header */}
            <div className="relative h-44 bg-[#1C1C1C] overflow-hidden">
              <ResilientImage
                src={GENERATED_IMAGES.heroGala}
                alt="EVENT PRO Casablanca Reception"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/45 to-black/30"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label={content.closeLabel}
                className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-[#101010]/80 border border-white/20 text-white/85 hover:text-[#D9BC82] hover:border-[#C9A45C] transition-colors flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Center Logo Emblem overlapping bottom edge of photo */}
              <div className="absolute inset-x-0 bottom-3 flex flex-col items-center text-center px-6">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#D9BC82] uppercase">
                  {content.kicker}
                </p>
              </div>
            </div>

            {/* Body Content */}
            <div className="px-6 sm:px-8 pt-4 pb-7 text-center space-y-5">
              <div className="space-y-2.5">
                <h2
                  id="welcome-zhoo-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-wide"
                >
                  {content.title}
                </h2>
                <div
                  className="mx-auto w-14 h-px bg-[#C9A45C]/60"
                  aria-hidden="true"
                />
                <p className="text-sm text-white/80 leading-relaxed pt-1">
                  {content.subtitle}
                </p>
              </div>

              <p className="text-xs text-[#D9BC82]/90 tracking-wide">
                {content.pillars}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 px-5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors cursor-pointer"
                >
                  {content.enterBtn}
                </button>
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="flex-1 py-3 px-5 bg-[#1C1C1C] border border-white/20 text-white text-sm font-medium rounded-md hover:border-[#C9A45C] hover:text-[#D9BC82] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{content.bookBtn}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
