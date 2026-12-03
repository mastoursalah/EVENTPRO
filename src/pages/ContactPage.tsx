import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { GoldTextReveal } from '../components/GoldTextReveal';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { settings, submitContactMessage, t } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Veuillez renseigner tous les champs obligatoires.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    submitContactMessage({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-[#F7F6F3] min-h-screen">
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
            text={t.contactPage.title}
            className="font-serif text-3xl sm:text-5xl font-semibold"
          />
          <p className="text-base text-white/80 leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#101010]/10 rounded-xl p-7 sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-[#101010] mb-6">
              {t.contactPage.formTitle}
            </h2>

            {submitted && (
              <div className="mb-6 p-4 rounded-lg bg-[#F7F6F3] border border-[#C9A45C] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#101010]">
                    {t.contactPage.sentTitle}
                  </p>
                  <p className="text-xs text-[#1C1C1C]/75 mt-1">
                    {t.contactPage.sentDesc}
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.contactPage.fullName} *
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
                    {t.contactPage.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.contactPage.phone}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6XX-XX-XX-XX"
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                    {t.contactPage.subject} *
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1C1C1C] mb-1.5">
                  {t.contactPage.message} *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm focus:outline-none focus:border-[#C9A45C]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors cursor-pointer"
              >
                {t.contactPage.send}
              </button>
            </form>
          </div>

          {/* Info & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101010] text-white rounded-xl p-7 space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  {t.contactPage.infoTitle}
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  {t.contactPage.placeholderNotice}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                  <div>
                    <p>{settings.officeAddress}</p>
                    <p className="text-white/65">{settings.cityCountry}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <span className="font-mono text-xs">{settings.phonePlaceholder}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <span className="font-mono text-xs">{settings.emailPlaceholder}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <span className="font-mono text-xs">{settings.whatsappPlaceholder}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${settings.whatsappPlaceholder.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#101010] text-xs font-semibold rounded-md hover:bg-[#D9BC82] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contactPage.whatsappCta}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-5 text-xs">
                <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                  Instagram
                </a>
                <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                  Facebook
                </a>
                <a href={settings.linkedinUrl} target="_blank" rel="noreferrer" className="text-[#D9BC82] hover:underline">
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Casablanca Architectural Map Placeholder */}
            <div className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold text-[#101010]">
                  {t.contactPage.mapTitle}
                </h3>
                <span className="font-mono text-xs text-[#C9A45C] tabular-nums">
                  33.5731° N · 7.5898° W
                </span>
              </div>
              <div className="h-48 rounded-lg bg-[#1C1C1C] text-white/80 flex flex-col items-center justify-center p-5 text-center border border-[#101010]/10">
                <MapPin className="w-6 h-6 text-[#C9A45C] mb-2" />
                <p className="text-sm font-medium text-white">Casablanca, Maroc</p>
                <p className="text-xs text-white/65 max-w-xs mt-1">
                  {t.contactPage.mapDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
