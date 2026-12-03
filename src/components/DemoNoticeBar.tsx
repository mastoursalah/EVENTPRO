import React from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DemoNoticeBar: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const { t, setFirebaseGuideOpen, resetDemoData } = useApp();

  return (
    <div
      className={`border-b text-xs ${
        dark
          ? 'bg-[#1C1C1C] border-white/10 text-white/80'
          : 'bg-[#FFFFFF] border-[#101010]/10 text-[#1C1C1C]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Info className="w-4 h-4 text-[#C9A45C] shrink-0" />
          <p className="leading-snug">
            <strong className={dark ? 'text-white' : 'text-[#101010]'}>{t.demoBanner.label}</strong>
            <span className="mx-1.5 opacity-50" aria-hidden="true">·</span>
            <span className="opacity-80">{t.demoBanner.detail}</span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setFirebaseGuideOpen(true)}
            className="font-medium text-[#C9A45C] hover:underline whitespace-nowrap cursor-pointer"
          >
            {t.demoBanner.guideBtn}
          </button>
          <span className="opacity-30" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1 opacity-75 hover:opacity-100 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.demoBanner.resetBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
