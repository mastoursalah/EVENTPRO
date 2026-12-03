import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { useApp } from '../context/AppContext';
import { formatMad } from '../i18n/translations';
import { BookingRecord } from '../types/eventpro';

export const BookingPage: React.FC = () => {
  const {
    services,
    packages,
    currentUser,
    bookingPreselect,
    clearBookingPreselect,
    createBooking,
    loginWithEmail,
    navigate,
    language,
    t,
  } = useApp();

  const activePackages = packages.filter((p) => p.active);

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Step 1
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  // Step 2
  const [eventType, setEventType] = useState(services[0]?.title.fr || 'Mariages');
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('19:00');
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [guestCount, setGuestCount] = useState<number>(100);

  // Step 3
  const [packageId, setPackageId] = useState<string>(activePackages[1]?.id || activePackages[0]?.id || 'custom');

  // Step 4
  const [budget, setBudget] = useState<number>(15000);
  const [decorationPreferences, setDecorationPreferences] = useState('');
  const [cateringRequirements, setCateringRequirements] = useState('');
  const [photographyRequirements, setPhotographyRequirements] = useState('');
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  // Step 5
  const [privacyConsent, setPrivacyConsent] = useState(false);

  // Sync user profile or preselected service/package
  useEffect(() => {
    if (currentUser && currentUser.role === 'customer') {
      setFullName((prev) => prev || currentUser.fullName);
      setEmail((prev) => prev || currentUser.email);
      setPhone((prev) => prev || currentUser.phone);
      setWhatsapp((prev) => prev || currentUser.whatsapp);
      setCity((prev) => prev || currentUser.city);
    }
  }, [currentUser]);

  useEffect(() => {
    if (bookingPreselect.eventType) {
      setEventType(bookingPreselect.eventType);
    }
    if (bookingPreselect.packageId) {
      setPackageId(bookingPreselect.packageId);
    }
    if (bookingPreselect.location) {
      setLocation(bookingPreselect.location);
    }
    if (bookingPreselect.eventType || bookingPreselect.packageId || bookingPreselect.location) {
      clearBookingPreselect();
    }
  }, [bookingPreselect, clearBookingPreselect]);

  const selectedPackage = activePackages.find((p) => p.id === packageId);
  const selectedPackageName =
    packageId === 'custom'
      ? t.booking.customPackageLabel
      : selectedPackage?.name[language] || t.booking.customPackageLabel;

  const validateStep = (targetStep: number): boolean => {
    setError('');
    if (targetStep === 1) {
      if (!fullName.trim() || !email.trim() || !phone.trim()) {
        setError('Veuillez compléter votre nom, e-mail et numéro de téléphone.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Veuillez saisir une adresse e-mail valide.');
        return false;
      }
    }
    if (targetStep === 2) {
      if (!eventType.trim() || !eventTitle.trim() || !eventDate || !eventTime || !location.trim() || !city.trim()) {
        setError('Veuillez renseigner tous les détails de votre événement.');
        return false;
      }
      if (guestCount < 1) {
        setError('Le nombre d’invités doit être supérieur à 0.');
        return false;
      }
    }
    if (targetStep === 4) {
      if (!budget || budget < 500) {
        setError('Veuillez indiquer un budget estimatif en MAD.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const toggleExtra = (item: string) => {
    setAdditionalServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    if (!validateStep(1) || !validateStep(2) || !validateStep(4)) return;
    if (!privacyConsent) {
      setError('Veuillez accepter la mention de confidentialité avant d’envoyer votre demande.');
      return;
    }

    setSubmitting(true);
    const res = createBooking({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim() || phone.trim(),
      eventType,
      eventTitle: eventTitle.trim(),
      eventDate,
      eventTime,
      location: location.trim(),
      city: city.trim(),
      guestCount: Number(guestCount),
      packageId,
      packageName: selectedPackage?.name.fr || 'Formule Sur Mesure',
      budget: Number(budget),
      decorationPreferences: decorationPreferences.trim(),
      cateringRequirements: cateringRequirements.trim(),
      photographyRequirements: photographyRequirements.trim(),
      additionalServices,
      additionalRequirements: additionalRequirements.trim(),
    });

    setSubmitting(false);
    if (!res.ok || !res.booking) {
      setError(res.error || 'Une erreur est survenue.');
      return;
    }

    setConfirmedBooking(res.booking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setConfirmedBooking(null);
    setStep(1);
    setEventTitle('');
    setEventDate('');
    setLocation('');
    setDecorationPreferences('');
    setCateringRequirements('');
    setPhotographyRequirements('');
    setAdditionalServices([]);
    setAdditionalRequirements('');
    setPrivacyConsent(false);
  };

  if (confirmedBooking) {
    return (
      <div className="bg-[#F7F6F3] min-h-screen">
        <DemoNoticeBar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <div className="bg-white border border-[#101010]/10 rounded-xl p-8 sm:p-12 space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#101010] text-[#C9A45C] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.booking.confirmedTitle}
                </h1>
                <p className="text-sm text-[#1C1C1C]/80 leading-relaxed">
                  {t.booking.confirmedSubtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F7F6F3] border border-[#101010]/10 rounded-lg">
              <div>
                <span className="text-xs text-[#1C1C1C]/65 block mb-1">
                  {t.booking.referenceLabel}
                </span>
                <span className="font-mono text-lg font-semibold text-[#101010] tabular-nums">
                  {confirmedBooking.bookingId}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#1C1C1C]/65 block mb-1">
                  {t.booking.statusLabel}
                </span>
                <span className="text-sm font-semibold text-[#9A6B16]">
                  {t.statuses[confirmedBooking.status]}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-sm border-t border-[#101010]/10 pt-6">
              <div className="flex justify-between gap-4">
                <span className="text-[#1C1C1C]/65">{t.booking.eventTitle}</span>
                <span className="font-medium text-[#101010]">{confirmedBooking.eventTitle}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#1C1C1C]/65">{t.booking.eventType}</span>
                <span className="font-medium text-[#101010]">{confirmedBooking.eventType}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#1C1C1C]/65">{t.booking.eventDate}</span>
                <span className="font-mono text-xs text-[#101010] tabular-nums">
                  {confirmedBooking.eventDate} · {confirmedBooking.eventTime}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#1C1C1C]/65">{t.booking.budgetMad}</span>
                <span className="font-medium text-[#101010] tabular-nums">
                  {formatMad(confirmedBooking.budget, language)}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#101010] text-white/85 text-xs leading-relaxed">
              {t.booking.demoSaveNotice}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (!currentUser || currentUser.role === 'admin') {
                    loginWithEmail(confirmedBooking.email);
                  }
                  navigate('client');
                }}
                className="px-6 py-3 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors cursor-pointer"
              >
                {t.booking.viewInPortal}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 border border-[#101010]/20 text-[#101010] text-sm font-medium rounded-md hover:border-[#C9A45C] transition-colors cursor-pointer"
              >
                {t.booking.newRequest}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F6F3] min-h-screen">
      <DemoNoticeBar />

      <section className="bg-[#101010] text-white py-12 md:py-16 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D9BC82]">
            EVENT PRO · {t.brand.location}
          </p>
          <GoldTextReveal
            as="h1"
            tone="dark"
            immediate
            text={t.booking.title}
            className="font-serif text-3xl sm:text-4xl font-semibold"
          />
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            {t.booking.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* Stepper */}
        <nav aria-label="Étapes de réservation" className="mb-8">
          <ol className="grid grid-cols-5 gap-2">
            {t.booking.steps.map((label, idx) => {
              const num = idx + 1;
              const active = step === num;
              const done = step > num;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (num < step) setStep(num);
                    }}
                    disabled={num > step}
                    className={`w-full text-start p-3 rounded-lg border transition-colors ${
                      active
                        ? 'bg-[#101010] text-white border-[#101010]'
                        : done
                        ? 'bg-white text-[#101010] border-[#C9A45C] cursor-pointer'
                        : 'bg-white/60 text-[#1C1C1C]/45 border-[#101010]/10 cursor-not-allowed'
                    }`}
                  >
                    <span className="font-mono text-xs block tabular-nums text-[#C9A45C]">
                      0{num}
                    </span>
                    <span className="text-xs font-medium truncate block mt-0.5">{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <form onSubmit={handleSubmit} className="bg-white border border-[#101010]/10 rounded-xl p-6 sm:p-10 space-y-8">
          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                01. {t.booking.step1Title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6XX-XX-XX-XX"
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.whatsapp}
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+212 6XX-XX-XX-XX"
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                02. {t.booking.step2Title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.eventType} *
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title.fr}>
                        {s.title[language]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.eventTitle} *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="Ex: Réception Mariage / Séminaire Annuel"
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.eventDate} *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.eventTime} *
                  </label>
                  <input
                    type="time"
                    required
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.location} *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Villa privée, Hôtel, Domaine..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                      {t.booking.city} *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                      {t.booking.guestCount} *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5000}
                      required
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                  03. {t.booking.step3Title}
                </h2>
                <p className="text-sm text-[#1C1C1C]/75 mt-1">{t.booking.selectPkgPrompt}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePackages.map((pkg) => {
                  const selected = packageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPackageId(pkg.id)}
                      className={`text-start p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between space-y-4 ${
                        selected
                          ? 'bg-[#101010] text-white border-[#C9A45C]'
                          : 'bg-[#F7F6F3] text-[#101010] border-[#101010]/15 hover:border-[#C9A45C]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-xl font-semibold">
                            {pkg.name[language]}
                          </span>
                          <span className="font-mono text-sm font-semibold text-[#C9A45C] tabular-nums">
                            {formatMad(pkg.startingPriceMad, language)}
                          </span>
                        </div>
                        <p className={`text-xs ${selected ? 'text-white/75' : 'text-[#1C1C1C]/70'}`}>
                          {pkg.audience[language]}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs">
                        {pkg.features[language].slice(0, 4).map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                            <span className={selected ? 'text-white/85' : 'text-[#1C1C1C]/80'}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setPackageId('custom')}
                  className={`text-start p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between space-y-3 ${
                    packageId === 'custom'
                      ? 'bg-[#101010] text-white border-[#C9A45C]'
                      : 'bg-[#F7F6F3] text-[#101010] border-[#101010]/15 hover:border-[#C9A45C]'
                  }`}
                >
                  <div>
                    <span className="font-serif text-xl font-semibold block">
                      {t.booking.customPackageLabel}
                    </span>
                    <p className={`text-xs mt-1.5 ${packageId === 'custom' ? 'text-white/75' : 'text-[#1C1C1C]/70'}`}>
                      {t.booking.customPackageDesc}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#C9A45C]">
                    {t.servicesPage.quoteOnRequest}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                04. {t.booking.step4Title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.budgetMad} *
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={500}
                    required
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm tabular-nums focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.decorPrefs}
                  </label>
                  <input
                    type="text"
                    value={decorationPreferences}
                    onChange={(e) => setDecorationPreferences(e.target.value)}
                    placeholder="Palette, fleurs, style..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.cateringReqs}
                  </label>
                  <input
                    type="text"
                    value={cateringRequirements}
                    onChange={(e) => setCateringRequirements(e.target.value)}
                    placeholder="Dîner assis, cocktail, allergies..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.booking.photoReqs}
                  </label>
                  <input
                    type="text"
                    value={photographyRequirements}
                    onChange={(e) => setPhotographyRequirements(e.target.value)}
                    placeholder="Photographe, vidéo, drone..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1C1C1C] mb-2.5">
                  {t.booking.additionalServicesLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {t.booking.additionalServicesList.map((item) => {
                    const active = additionalServices.includes(item);
                    return (
                      <label
                        key={item}
                        className={`flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#101010] text-white border-[#C9A45C]'
                            : 'bg-[#F7F6F3] text-[#1C1C1C] border-[#101010]/15'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleExtra(item)}
                          className="accent-[#C9A45C]"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                  {t.booking.comments}
                </label>
                <textarea
                  rows={3}
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                />
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                  05. {t.booking.summaryTitle}
                </h2>
              </div>

              <div className="divide-y divide-[#101010]/10 border border-[#101010]/10 rounded-xl bg-[#F7F6F3] text-sm">
                <div className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#C9A45C]">
                      {t.booking.step1Title}
                    </span>
                    <p className="font-medium text-[#101010]">{fullName}</p>
                    <p className="text-xs text-[#1C1C1C]/75">
                      {email} · {phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                  >
                    Modifier
                  </button>
                </div>

                <div className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#C9A45C]">
                      {t.booking.step2Title}
                    </span>
                    <p className="font-medium text-[#101010]">
                      {eventTitle} ({eventType})
                    </p>
                    <p className="text-xs text-[#1C1C1C]/75 tabular-nums">
                      {eventDate} · {eventTime} · {location}, {city} · {guestCount} invités
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                  >
                    Modifier
                  </button>
                </div>

                <div className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#C9A45C]">
                      {t.booking.step3Title} &amp; {t.booking.step4Title}
                    </span>
                    <p className="font-medium text-[#101010]">
                      {selectedPackageName} · {formatMad(budget, language)}
                    </p>
                    {additionalServices.length > 0 && (
                      <p className="text-xs text-[#1C1C1C]/75">
                        {additionalServices.join(' · ')}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                  >
                    Modifier
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#101010] text-white/85 text-xs leading-relaxed">
                {t.booking.validationNotice}
              </div>

              <label className="flex items-start gap-3 text-xs sm:text-sm text-[#1C1C1C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 accent-[#C9A45C]"
                />
                <span>{t.booking.privacyConsent}</span>
              </label>
            </div>
          )}

          {/* Actions */}
          <div className="pt-6 border-t border-[#101010]/10 flex items-center justify-between gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-5 py-2.5 border border-[#101010]/20 text-[#101010] text-sm font-medium rounded-md hover:border-[#C9A45C] transition-colors cursor-pointer"
              >
                {t.booking.prev}
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-7 py-3 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors cursor-pointer"
              >
                {t.booking.next}
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 bg-[#C9A45C] text-[#101010] text-sm font-semibold rounded-md hover:bg-[#D9BC82] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting ? t.booking.submitting : t.booking.submit}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
