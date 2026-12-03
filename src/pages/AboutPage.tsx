import React from 'react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';

export const AboutPage: React.FC = () => {
  const { team, language, t, navigate } = useApp();

  return (
    <div className="bg-[#F7F6F3]">
      <DemoNoticeBar />

      <section className="bg-[#101010] text-white py-16 md:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
            EVENT PRO · {t.brand.location}
          </p>
          <GoldTextReveal
            as="h1"
            tone="dark"
            immediate
            text={t.aboutPage.title}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/80 leading-relaxed">
            {t.aboutPage.subtitle}
          </p>
        </div>
      </section>

      {/* Story, Mission, Vision */}
      <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden bg-[#1C1C1C] min-h-[320px]">
            <ResilientImage
              src={GENERATED_IMAGES.wedding}
              alt="EVENT PRO Casablanca Scenography"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            <div className="space-y-3">
              <GoldTextReveal
                as="h2"
                tone="light"
                text={t.aboutPage.storyTitle}
                className="font-serif text-3xl font-semibold"
              />
              <p className="text-base text-[#1C1C1C]/80 leading-relaxed">
                {t.aboutPage.storyBody}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#101010]/10">
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-[#101010]">
                  {t.aboutPage.missionTitle}
                </h3>
                <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                  {t.aboutPage.missionBody}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-[#101010]">
                  {t.aboutPage.visionTitle}
                </h3>
                <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                  {t.aboutPage.visionBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="space-y-8">
          <GoldTextReveal
            as="h2"
            tone="light"
            text={t.aboutPage.valuesTitle}
            className="font-serif text-3xl font-semibold"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.aboutPage.values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#C9A45C] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#101010]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Profiles (Editable Demo) */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <GoldTextReveal
              as="h2"
              tone="light"
              text={t.aboutPage.teamTitle}
              className="font-serif text-3xl font-semibold"
            />
            <span className="text-xs text-[#1C1C1C]/65">
              {t.aboutPage.teamDemoBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-[#101010]/10 rounded-xl p-7 space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#101010] text-[#D9BC82] font-serif text-lg font-semibold flex items-center justify-center">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#101010]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#C9A45C] mt-0.5">
                    {member.role[language]}
                  </p>
                </div>
                <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
                  {member.bio[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            type="button"
            onClick={() => navigate('booking')}
            className="px-8 py-4 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors cursor-pointer"
          >
            {t.hero.primaryCta}
          </button>
        </div>
      </section>
    </div>
  );
};
