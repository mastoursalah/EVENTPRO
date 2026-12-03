import React, { useState } from 'react';
import { Calendar, LogOut, MapPin, Shield, User } from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { useApp } from '../context/AppContext';
import { formatMad } from '../i18n/translations';
import { BookingRecord } from '../types/eventpro';

export const ClientPortalPage: React.FC = () => {
  const {
    currentUser,
    bookings,
    loginWithEmail,
    registerCustomer,
    loginAsDemoCustomer,
    loginAsDemoAdmin,
    logout,
    updateCurrentUserProfile,
    requestBookingModification,
    cancelCustomerBooking,
    navigate,
    language,
    t,
  } = useApp();

  const [authTab, setAuthTab] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [authError, setAuthError] = useState('');
  const [resetNotice, setResetNotice] = useState('');

  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [modBookingId, setModBookingId] = useState<string | null>(null);
  const [modNote, setModNote] = useState('');
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);

  const [editingProfile, setEditingProfile] = useState(false);
  const [profName, setProfName] = useState(currentUser?.fullName || '');
  const [profPhone, setProfPhone] = useState(currentUser?.phone || '');
  const [profWhatsapp, setProfWhatsapp] = useState(currentUser?.whatsapp || '');
  const [profCity, setProfCity] = useState(currentUser?.city || '');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setResetNotice('');

    if (authTab === 'login') {
      const res = loginWithEmail(email);
      if (!res.ok) setAuthError(res.error || 'Connexion impossible.');
      return;
    }

    if (authTab === 'register') {
      if (!fullName.trim() || !email.trim() || !phone.trim()) {
        setAuthError('Veuillez remplir tous les champs obligatoires.');
        return;
      }
      const res = registerCustomer({ fullName, email, phone, whatsapp, city });
      if (!res.ok) setAuthError(res.error || 'Inscription impossible.');
      return;
    }

    if (authTab === 'reset') {
      setResetNotice(t.client.resetSuccess);
    }
  };

  if (!currentUser) {
    return (
      <div className="bg-[#F7F6F3] min-h-screen">
        <DemoNoticeBar />
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
          <div className="bg-white border border-[#101010]/10 rounded-xl p-7 sm:p-10 space-y-6">
            <div className="space-y-2">
              <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                {t.client.title}
              </h1>
              <p className="text-sm text-[#1C1C1C]/75">{t.client.subtitle}</p>
            </div>

            {/* Auth Tabs */}
            <div className="flex border-b border-[#101010]/10 gap-5 text-sm">
              {(['login', 'register', 'reset'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setAuthTab(tab);
                    setAuthError('');
                    setResetNotice('');
                  }}
                  className={`pb-3 font-medium border-b-2 transition-colors cursor-pointer ${
                    authTab === tab
                      ? 'border-[#C9A45C] text-[#101010]'
                      : 'border-transparent text-[#1C1C1C]/60 hover:text-[#101010]'
                  }`}
                >
                  {tab === 'login'
                    ? t.client.loginTab
                    : tab === 'register'
                    ? t.client.registerTab
                    : t.client.resetTab}
                </button>
              ))}
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {authError}
              </div>
            )}
            {resetNotice && (
              <div className="p-3 rounded-lg bg-[#F7F6F3] border border-[#C9A45C] text-xs text-[#101010]">
                {resetNotice}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-medium mb-1">{t.client.fullName} *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">{t.client.phone} *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">{t.client.city}</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium mb-1">{t.client.email} *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client.demo@eventpro.example"
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm"
                />
              </div>

              {authTab !== 'reset' && (
                <div>
                  <label className="block text-xs font-medium mb-1">{t.client.passwordDemo}</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-sm"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#101010] text-white text-sm font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors cursor-pointer"
              >
                {authTab === 'login'
                  ? t.client.signInBtn
                  : authTab === 'register'
                  ? t.client.registerBtn
                  : t.client.resetBtn}
              </button>
            </form>

            {/* Quick Demo Mode Switchers (No Hardcoded Admin Passwords) */}
            <div className="pt-5 border-t border-[#101010]/10 space-y-3">
              <p className="text-xs font-semibold text-[#1C1C1C]/70">
                {t.client.quickDemoTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={loginAsDemoCustomer}
                  className="py-2.5 px-4 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs font-medium text-[#101010] hover:border-[#C9A45C] transition-colors cursor-pointer"
                >
                  {t.client.quickDemoClient}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    loginAsDemoAdmin();
                    navigate('admin');
                  }}
                  className="py-2.5 px-4 bg-[#101010] text-[#D9BC82] rounded-md text-xs font-medium hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                >
                  {t.client.quickDemoAdmin}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Strictly isolate reservations to current authenticated customer
  const myBookings = bookings.filter(
    (b) =>
      b.customerId === currentUser.id ||
      b.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const statusTone = (status: string) => {
    if (status === 'Confirmée') return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (status === 'En cours de préparation') return 'text-sky-700 bg-sky-50 border-sky-200';
    if (status === 'Terminée') return 'text-[#101010] bg-[#F7F6F3] border-[#101010]/20';
    if (status === 'Annulée') return 'text-red-700 bg-red-50 border-red-200';
    return 'text-amber-800 bg-amber-50 border-amber-200';
  };

  return (
    <div className="bg-[#F7F6F3] min-h-screen">
      <DemoNoticeBar />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-8">
        {/* Header Bar */}
        <div className="bg-white border border-[#101010]/10 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#101010] text-[#D9BC82] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-[#101010]">
                {currentUser.fullName}
              </h1>
              <p className="text-xs text-[#1C1C1C]/70">
                {currentUser.email} · {currentUser.city}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentUser.role === 'admin' && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101010] text-[#D9BC82] text-xs font-semibold rounded-md hover:bg-[#1C1C1C] cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>{t.client.goToAdmin}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('booking')}
              className="px-4 py-2.5 bg-[#C9A45C] text-[#101010] text-xs font-semibold rounded-md hover:bg-[#D9BC82] cursor-pointer"
            >
              {t.client.newBookingBtn}
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#101010]/20 text-xs font-medium text-[#101010] rounded-md hover:border-red-400 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.client.logout}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Profile Column */}
          <div className="lg:col-span-4 bg-white border border-[#101010]/10 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#101010]">
                {t.client.profileTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setProfName(currentUser.fullName);
                  setProfPhone(currentUser.phone);
                  setProfWhatsapp(currentUser.whatsapp);
                  setProfCity(currentUser.city);
                  setEditingProfile((v) => !v);
                }}
                className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
              >
                {editingProfile ? t.galleryPage.close : 'Modifier'}
              </button>
            </div>

            {editingProfile ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateCurrentUserProfile({
                    fullName: profName,
                    phone: profPhone,
                    whatsapp: profWhatsapp,
                    city: profCity,
                  });
                  setEditingProfile(false);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  type="text"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  placeholder={t.client.fullName}
                />
                <input
                  type="tel"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  placeholder={t.client.phone}
                />
                <input
                  type="tel"
                  value={profWhatsapp}
                  onChange={(e) => setProfWhatsapp(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  placeholder={t.client.whatsapp}
                />
                <input
                  type="text"
                  value={profCity}
                  onChange={(e) => setProfCity(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  placeholder={t.client.city}
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#101010] text-white font-semibold rounded-md cursor-pointer"
                >
                  {t.client.saveProfile}
                </button>
              </form>
            ) : (
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[#1C1C1C]/60">{t.client.phone}</dt>
                  <dd className="font-mono text-xs mt-0.5">{currentUser.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#1C1C1C]/60">{t.client.whatsapp}</dt>
                  <dd className="font-mono text-xs mt-0.5">{currentUser.whatsapp}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#1C1C1C]/60">{t.client.city}</dt>
                  <dd className="mt-0.5">{currentUser.city}</dd>
                </div>
              </dl>
            )}
          </div>

          {/* Reservations Column */}
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#101010]">
              {t.client.reservationsTitle}
            </h2>

            {myBookings.length === 0 ? (
              <div className="bg-white border border-[#101010]/10 rounded-xl p-10 text-center space-y-4">
                <p className="text-sm text-[#1C1C1C]/75">{t.client.noReservations}</p>
                <button
                  type="button"
                  onClick={() => navigate('booking')}
                  className="px-6 py-2.5 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  {t.client.newBookingBtn}
                </button>
              </div>
            ) : (
              myBookings.map((b) => {
                const eligibleForCancel =
                  b.status === 'En attente' || b.status === 'Confirmée';
                return (
                  <div
                    key={b.bookingId}
                    className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs text-[#C9A45C] tabular-nums">
                          {b.bookingId}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#101010] mt-0.5">
                          {b.eventTitle}
                        </h3>
                        <p className="text-xs text-[#1C1C1C]/70 mt-1">
                          {b.eventType} · {b.packageName}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-md border ${statusTone(
                          b.status
                        )}`}
                      >
                        {t.statuses[b.status] || b.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#1C1C1C]/80 py-3 border-y border-[#101010]/10">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#C9A45C]" />
                        <span className="tabular-nums">
                          {b.eventDate} · {b.eventTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#C9A45C]" />
                        <span>
                          {b.location}, {b.city}
                        </span>
                      </div>
                      <div className="font-medium text-[#101010] tabular-nums">
                        {b.guestCount} invités · {formatMad(b.budget, language)}
                      </div>
                    </div>

                    {b.modificationRequest && (
                      <div className="p-3 bg-[#F7F6F3] rounded-md text-xs text-[#1C1C1C]">
                        <strong>Modification demandée :</strong> {b.modificationRequest}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedBooking(
                            selectedBooking?.bookingId === b.bookingId ? null : b
                          )
                        }
                        className="text-xs font-semibold text-[#101010] hover:text-[#C9A45C] cursor-pointer"
                      >
                        {selectedBooking?.bookingId === b.bookingId
                          ? 'Masquer les détails'
                          : 'Voir les détails'}
                      </button>

                      {eligibleForCancel && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setModBookingId(b.bookingId);
                              setModNote(b.modificationRequest || '');
                            }}
                            className="text-xs font-medium text-[#1C1C1C]/80 hover:text-[#101010] cursor-pointer"
                          >
                            {t.client.requestModBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setCancelConfirmId(b.bookingId)}
                            className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                          >
                            {t.client.cancelBtn}
                          </button>
                        </>
                      )}
                    </div>

                    {selectedBooking?.bookingId === b.bookingId && (
                      <div className="p-4 bg-[#F7F6F3] rounded-lg text-xs space-y-2 text-[#1C1C1C]/85">
                        {b.decorationPreferences && (
                          <p>
                            <strong>Décoration :</strong> {b.decorationPreferences}
                          </p>
                        )}
                        {b.cateringRequirements && (
                          <p>
                            <strong>Traiteur :</strong> {b.cateringRequirements}
                          </p>
                        )}
                        {b.photographyRequirements && (
                          <p>
                            <strong>Photo / Vidéo :</strong> {b.photographyRequirements}
                          </p>
                        )}
                        {b.additionalServices.length > 0 && (
                          <p>
                            <strong>Services additionnels :</strong>{' '}
                            {b.additionalServices.join(', ')}
                          </p>
                        )}
                        {b.additionalRequirements && (
                          <p>
                            <strong>Commentaires :</strong> {b.additionalRequirements}
                          </p>
                        )}
                      </div>
                    )}

                    {modBookingId === b.bookingId && (
                      <div className="p-4 bg-[#F7F6F3] border border-[#C9A45C]/50 rounded-lg space-y-3">
                        <label className="block text-xs font-medium text-[#101010]">
                          {t.client.modPrompt}
                        </label>
                        <textarea
                          rows={2}
                          value={modNote}
                          onChange={(e) => setModNote(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-[#101010]/15 rounded-md text-xs"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (modNote.trim()) {
                                requestBookingModification(b.bookingId, modNote);
                                setModBookingId(null);
                              }
                            }}
                            className="px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                          >
                            {t.client.sendModBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setModBookingId(null)}
                            className="px-4 py-2 text-xs text-[#1C1C1C] cursor-pointer"
                          >
                            Annuler
                          </button>
                        </div>
                      </div>
                    )}

                    {cancelConfirmId === b.bookingId && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-red-900">
                          {t.client.cancelConfirm}
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              cancelCustomerBooking(b.bookingId);
                              setCancelConfirmId(null);
                            }}
                            className="px-3.5 py-1.5 bg-red-700 text-white text-xs font-semibold rounded-md cursor-pointer"
                          >
                            Confirmer
                          </button>
                          <button
                            type="button"
                            onClick={() => setCancelConfirmId(null)}
                            className="px-3.5 py-1.5 bg-white border border-red-200 text-xs rounded-md cursor-pointer"
                          >
                            Retour
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
