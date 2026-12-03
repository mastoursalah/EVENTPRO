import React from 'react';
import { Check, Minus } from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { useApp } from '../context/AppContext';
import { formatMad } from '../i18n/translations';

export const PackagesPage: React.FC = () => {
  const { packages, language, t, navigate } = useApp();
  const activePackages = packages.filter((p) => p.active);

  const comparisonRows = [
    {
      label: {
        fr: 'Consultation & cadrage du projet',
        en: 'Project consultation & scoping',
        ar: 'الاستشارة وتحديد تصور المشروع',
      },
      values: [true, true, true],
    },
    {
      label: {
        fr: 'Rétroplanning & gestion budgétaire',
        en: 'Timeline & budget management',
        ar: 'الجدول الزمني وإدارة الميزانية',
      },
      values: [true, true, true],
    },
    {
      label: {
        fr: 'Coordination complète des prestataires',
        en: 'Full supplier & vendor coordination',
        ar: 'تنسيق كامل مع جميع الموردين',
      },
      values: [false, true, true],
    },
    {
      label: {
        fr: 'Coordination traiteur & arts de la table',
        en: 'Catering & tableware coordination',
        ar: 'تنسيق خدمات التموين والموائد',
      },
      values: [false, true, true],
    },
    {
      label: {
        fr: 'Concept artistique & scénographie haute couture',
        en: '100% bespoke concept & luxury scenography',
        ar: 'تصور فني مخصص وديكور فاخر',
      },
      values: [false, false, true],
    },
    {
      label: {
        fr: 'Supervision continue par équipe dédiée sur site',
        en: 'Multi-coordinator full on-site supervision',
        ar: 'إشراف ميداني متواصل لفريق متكامل',
      },
      values: [false, false, true],
    },
  ];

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
            text={t.packagesPage.title}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/80 leading-relaxed">
            {t.packagesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        <div className="bg-white border border-[#C9A45C]/40 rounded-xl p-5 text-sm text-[#1C1C1C]">
          {t.packagesPage.disclaimer}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {activePackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-xl p-8 flex flex-col justify-between border ${
                pkg.highlighted
                  ? 'bg-[#101010] text-white border-[#C9A45C]'
                  : 'bg-white text-[#101010] border-[#101010]/10'
              }`}
            >
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="font-serif text-2xl font-semibold">
                      {pkg.name[language]}
                    </h2>
                    {pkg.highlighted && (
                      <span className="text-xs font-medium text-[#D9BC82]">
                        {t.packagesPage.recommended}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm ${pkg.highlighted ? 'text-white/70' : 'text-[#1C1C1C]/70'}`}>
                    {pkg.audience[language]}
                  </p>
                </div>

                <div className={`py-4 border-y ${pkg.highlighted ? 'border-white/10' : 'border-[#101010]/10'}`}>
                  <span className={`text-xs block mb-1 ${pkg.highlighted ? 'text-white/60' : 'text-[#1C1C1C]/60'}`}>
                    {t.home.startingFrom}
                  </span>
                  <span className="font-serif text-4xl font-semibold text-[#C9A45C] tabular-nums">
                    {formatMad(pkg.startingPriceMad, language)}
                  </span>
                </div>

                <ul className="space-y-3 text-sm">
                  {pkg.features[language].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                      <span className={pkg.highlighted ? 'text-white/85' : 'text-[#1C1C1C]/85'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => navigate('booking', { preselect: { packageId: pkg.id } })}
                  className={`w-full py-3.5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                    pkg.highlighted
                      ? 'bg-[#C9A45C] text-[#101010] hover:bg-[#D9BC82]'
                      : 'bg-[#101010] text-white hover:bg-[#1C1C1C]'
                  }`}
                >
                  {t.packagesPage.selectPackage}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Matrix */}
        <div className="bg-white border border-[#101010]/10 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-[#101010]/10">
            <h2 className="font-serif text-2xl font-semibold text-[#101010]">
              {t.packagesPage.comparisonTitle}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead>
                <tr className="border-b border-[#101010]/10 bg-[#F7F6F3]">
                  <th className="py-4 px-6 text-start font-semibold text-[#101010]">
                    {t.packagesPage.colFeature}
                  </th>
                  <th className="py-4 px-6 text-center font-semibold text-[#101010]">Basic</th>
                  <th className="py-4 px-6 text-center font-semibold text-[#C9A45C]">Premium</th>
                  <th className="py-4 px-6 text-center font-semibold text-[#101010]">Luxury</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101010]/10">
                {comparisonRows.map((row) => (
                  <tr key={row.label.fr} className="hover:bg-[#F7F6F3]/60">
                    <td className="py-4 px-6 text-[#1C1C1C]">{row.label[language]}</td>
                    {row.values.map((included, idx) => (
                      <td key={idx} className="py-4 px-6 text-center">
                        {included ? (
                          <Check className="w-4 h-4 text-[#C9A45C] mx-auto" />
                        ) : (
                          <Minus className="w-4 h-4 text-[#1C1C1C]/30 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Quotation CTA */}
        <div className="bg-[#101010] text-white rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {t.packagesPage.customTitle}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {t.packagesPage.customDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('booking', { preselect: { packageId: 'custom' } })}
            className="px-6 py-3.5 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.packagesPage.customBtn}
          </button>
        </div>
      </section>
    </div>
  );
};
