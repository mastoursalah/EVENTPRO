import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  CalendarCheck,
  Check,
  Database,
  Download,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Package as PackageIcon,
  Plus,
  Search,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { DemoNoticeBar } from '../components/DemoNoticeBar';
import { FirebaseGuideContent } from '../components/FirebaseGuideModal';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/seedData';
import { formatMad } from '../i18n/translations';
import {
  BookingRecord,
  BookingStatus,
  GalleryCategory,
  GalleryItem,
  PackageItem,
  ServiceItem,
} from '../types/eventpro';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'customers'
  | 'services'
  | 'packages'
  | 'gallery'
  | 'messages'
  | 'reports'
  | 'settings'
  | 'firebase';

const BOOKING_STATUSES: BookingStatus[] = [
  'En attente',
  'Confirmée',
  'En cours de préparation',
  'Terminée',
  'Annulée',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Mariages',
  'Fiançailles',
  'Anniversaires',
  'Événements professionnels',
  'Soirées privées',
  'Événements VIP',
];

export const AdminDashboardPage: React.FC = () => {
  const {
    currentUser,
    loginAsDemoAdmin,
    logout,
    navigate,
    language,
    t,
    bookings,
    users,
    services,
    packages,
    gallery,
    messages,
    team,
    settings,
    adminUpdateBooking,
    adminUpdateBookingStatus,
    adminDeleteBooking,
    adminSaveService,
    adminDeleteService,
    adminSavePackage,
    adminSaveGalleryItem,
    adminDeleteGalleryItem,
    adminUpdateMessage,
    adminSaveTeamMember,
    adminUpdateSettings,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');

  // Bookings filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterDate, setFilterDate] = useState('');
  const [inspectBooking, setInspectBooking] = useState<BookingRecord | null>(null);
  const [editBooking, setEditBooking] = useState<BookingRecord | null>(null);
  const [deleteBookingId, setDeleteBookingId] = useState<string | null>(null);

  // Customers state
  const [customerSearch, setCustomerSearch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  // Service form state
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  // Package edit state
  const [editingPackage, setEditingPackage] = useState<PackageItem | null>(null);

  // Gallery form state
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);

  // Message reply state
  const [replyingMessageId, setReplyingMessageId] = useState<string | null>(null);
  const [replyNote, setReplyNote] = useState('');

  // Settings saved toast
  const [settingsSaved, setSettingsSaved] = useState(false);

  const metrics = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === 'En attente').length;
    const confirmed = bookings.filter(
      (b) => b.status === 'Confirmée' || b.status === 'En cours de préparation'
    ).length;
    const completed = bookings.filter((b) => b.status === 'Terminée').length;
    const cancelled = bookings.filter((b) => b.status === 'Annulée').length;
    const estimatedRevenue = bookings
      .filter((b) => b.status !== 'Annulée')
      .reduce((acc, b) => acc + (Number(b.budget) || 0), 0);
    return { total, pending, confirmed, completed, cancelled, estimatedRevenue };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        b.bookingId.toLowerCase().includes(q) ||
        b.fullName.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) ||
        b.eventTitle.toLowerCase().includes(q);
      const matchesType = filterType === 'ALL' || b.eventType === filterType;
      const matchesStatus = filterStatus === 'ALL' || b.status === filterStatus;
      const matchesDate = !filterDate || b.eventDate === filterDate;
      return matchesQ && matchesType && matchesStatus && matchesDate;
    });
  }, [bookings, searchQuery, filterType, filterStatus, filterDate]);

  const customers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    return users
      .filter((u) => u.role === 'customer')
      .filter(
        (u) =>
          !q ||
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.city.toLowerCase().includes(q)
      );
  }, [users, customerSearch]);

  // Enforce RBAC role check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="bg-[#F7F6F3] min-h-screen">
        <DemoNoticeBar />
        <div className="max-w-lg mx-auto px-4 py-20">
          <div className="bg-white border border-[#101010]/10 rounded-xl p-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-full bg-[#101010] text-[#C9A45C] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-[#101010]">
              {t.admin.accessDeniedTitle}
            </h1>
            <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">
              {t.admin.accessDeniedDesc}
            </p>
            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={loginAsDemoAdmin}
                className="w-full py-3 bg-[#101010] text-[#D9BC82] text-xs font-semibold rounded-md hover:bg-[#1C1C1C] transition-colors cursor-pointer"
              >
                {t.admin.switchDemoAdmin}
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="w-full py-3 border border-[#101010]/20 text-xs font-medium text-[#101010] rounded-md cursor-pointer"
              >
                {t.admin.backHome}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const exportBookingsCsv = () => {
    const headers = [
      'BookingID',
      'Client',
      'Email',
      'Phone',
      'EventType',
      'EventTitle',
      'Date',
      'Time',
      'Location',
      'City',
      'Guests',
      'Package',
      'BudgetMAD',
      'Status',
      'CreatedAt',
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = bookings.map((b) =>
      [
        b.bookingId,
        b.fullName,
        b.email,
        b.phone,
        b.eventType,
        b.eventTitle,
        b.eventDate,
        b.eventTime,
        b.location,
        b.city,
        b.guestCount,
        b.packageName,
        b.budget,
        b.status,
        b.createdAt,
      ]
        .map(escapeCell)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `eventpro-reservations-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: t.admin.navOverview, icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: 'bookings',
      label: t.admin.navBookings,
      icon: <CalendarCheck className="w-4 h-4" />,
      badge: metrics.pending,
    },
    { id: 'customers', label: t.admin.navCustomers, icon: <Users className="w-4 h-4" /> },
    { id: 'services', label: t.admin.navServices, icon: <Briefcase className="w-4 h-4" /> },
    { id: 'packages', label: t.admin.navPackages, icon: <PackageIcon className="w-4 h-4" /> },
    { id: 'gallery', label: t.admin.navGallery, icon: <ImageIcon className="w-4 h-4" /> },
    {
      id: 'messages',
      label: t.admin.navMessages,
      icon: <Mail className="w-4 h-4" />,
      badge: messages.filter((m) => m.status === 'Nouveau').length,
    },
    { id: 'reports', label: t.admin.navReports, icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: t.admin.navSettings, icon: <Settings className="w-4 h-4" /> },
    { id: 'firebase', label: t.admin.navFirebase, icon: <Database className="w-4 h-4" /> },
  ];

  const statusTone = (status: string) => {
    if (status === 'Confirmée') return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (status === 'En cours de préparation') return 'text-sky-700 bg-sky-50 border-sky-200';
    if (status === 'Terminée') return 'text-[#101010] bg-[#F7F6F3] border-[#101010]/20';
    if (status === 'Annulée') return 'text-red-700 bg-red-50 border-red-200';
    return 'text-amber-800 bg-amber-50 border-amber-200';
  };

  return (
    <div className="bg-[#F7F6F3] min-h-screen flex flex-col">
      <DemoNoticeBar dark />

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        {/* Dark Sidebar */}
        <aside className="lg:w-64 bg-[#101010] text-white shrink-0 border-b lg:border-b-0 lg:border-e border-white/10">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <span className="font-serif text-lg font-semibold text-white block">
                {t.admin.title}
              </span>
              <span className="text-xs text-[#D9BC82]">{currentUser.fullName}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('home');
              }}
              className="p-2 text-white/65 hover:text-white cursor-pointer"
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C9A45C] text-[#101010] font-semibold'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#101010]' : 'text-[#D9BC82]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 p-5 sm:p-8 space-y-8 overflow-x-hidden">
          {/* A. OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navOverview}
                </h1>
                <button
                  type="button"
                  onClick={exportBookingsCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md hover:bg-[#1C1C1C] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C9A45C]" />
                  <span>{t.admin.exportCsv}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                {[
                  { label: t.admin.kpiTotal, val: metrics.total },
                  { label: t.admin.kpiPending, val: metrics.pending },
                  { label: t.admin.kpiConfirmed, val: metrics.confirmed },
                  { label: t.admin.kpiCompleted, val: metrics.completed },
                  { label: t.admin.kpiCancelled, val: metrics.cancelled },
                  {
                    label: t.admin.kpiRevenue,
                    val: formatMad(metrics.estimatedRevenue, language),
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="bg-white border border-[#101010]/10 rounded-xl p-4 space-y-1.5"
                  >
                    <span className="text-xs text-[#1C1C1C]/65 block">{kpi.label}</span>
                    <span className="font-serif text-2xl font-semibold text-[#101010] tabular-nums block">
                      {kpi.val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-8 bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl font-semibold text-[#101010]">
                      Demandes récentes
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab('bookings')}
                      className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                    >
                      Tout gérer
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-start">
                      <thead>
                        <tr className="border-b border-[#101010]/10 text-[#1C1C1C]/60">
                          <th className="py-2.5 text-start">Réf</th>
                          <th className="py-2.5 text-start">Client</th>
                          <th className="py-2.5 text-start">Événement</th>
                          <th className="py-2.5 text-start">Date</th>
                          <th className="py-2.5 text-end">Budget</th>
                          <th className="py-2.5 text-end">Statut</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#101010]/10">
                        {bookings.slice(0, 6).map((b) => (
                          <tr key={b.bookingId} className="hover:bg-[#F7F6F3]/60">
                            <td className="py-3 font-mono tabular-nums">{b.bookingId}</td>
                            <td className="py-3 font-medium text-[#101010]">{b.fullName}</td>
                            <td className="py-3">{b.eventType}</td>
                            <td className="py-3 font-mono tabular-nums">{b.eventDate}</td>
                            <td className="py-3 text-end tabular-nums">
                              {formatMad(b.budget, language)}
                            </td>
                            <td className="py-3 text-end">
                              <span
                                className={`inline-block px-2 py-0.5 rounded border text-[11px] font-medium ${statusTone(
                                  b.status
                                )}`}
                              >
                                {t.statuses[b.status] || b.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="xl:col-span-4 bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl font-semibold text-[#101010]">
                      Messages récents
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab('messages')}
                      className="text-xs font-medium text-[#C9A45C] hover:underline cursor-pointer"
                    >
                      Ouvrir
                    </button>
                  </div>
                  <div className="space-y-3">
                    {messages.slice(0, 4).map((m) => (
                      <div key={m.id} className="p-3 bg-[#F7F6F3] rounded-lg space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#101010]">{m.fullName}</span>
                          <span className="text-[#C9A45C]">{m.status}</span>
                        </div>
                        <p className="text-xs text-[#1C1C1C]/75 line-clamp-2">{m.subject}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* B. BOOKINGS MANAGEMENT */}
          {tab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navBookings}
                </h1>
                <button
                  type="button"
                  onClick={exportBookingsCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C9A45C]" />
                  <span>{t.admin.exportCsv}</span>
                </button>
              </div>

              {/* Filter Bar */}
              <div className="bg-white border border-[#101010]/10 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#1C1C1C]/45 absolute start-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher réf, client, titre..."
                    className="w-full ps-9 pe-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs"
                >
                  <option value="ALL">Tous les types d’événements</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title.fr}>
                      {s.title[language]}
                    </option>
                  ))}
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs"
                >
                  <option value="ALL">Tous les statuts</option>
                  {BOOKING_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {t.statuses[st] || st}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs"
                />
              </div>

              {/* Table */}
              <div className="bg-white border border-[#101010]/10 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start">
                    <thead>
                      <tr className="bg-[#F7F6F3] border-b border-[#101010]/10 text-[#1C1C1C]/70">
                        <th className="py-3 px-4 text-start">Référence</th>
                        <th className="py-3 px-4 text-start">Client</th>
                        <th className="py-3 px-4 text-start">Événement</th>
                        <th className="py-3 px-4 text-start">Date</th>
                        <th className="py-3 px-4 text-end">Budget</th>
                        <th className="py-3 px-4 text-start">Statut</th>
                        <th className="py-3 px-4 text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#101010]/10">
                      {filteredBookings.map((b) => (
                        <tr key={b.bookingId} className="hover:bg-[#F7F6F3]/50">
                          <td className="py-3 px-4 font-mono tabular-nums font-medium">
                            {b.bookingId}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-[#101010]">{b.fullName}</div>
                            <div className="text-[11px] text-[#1C1C1C]/60">{b.email}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium">{b.eventTitle}</div>
                            <div className="text-[11px] text-[#1C1C1C]/60">
                              {b.eventType} · {b.packageName} · {b.guestCount} inv.
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono tabular-nums">{b.eventDate}</td>
                          <td className="py-3 px-4 text-end font-medium tabular-nums">
                            {formatMad(b.budget, language)}
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={b.status}
                              onChange={(e) =>
                                adminUpdateBookingStatus(
                                  b.bookingId,
                                  e.target.value as BookingStatus
                                )
                              }
                              className={`px-2 py-1 rounded border text-[11px] font-semibold ${statusTone(
                                b.status
                              )}`}
                            >
                              {BOOKING_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {t.statuses[st] || st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4 text-end space-x-2 whitespace-nowrap">
                            {b.status === 'En attente' && (
                              <button
                                type="button"
                                onClick={() =>
                                  adminUpdateBookingStatus(b.bookingId, 'Confirmée')
                                }
                                className="px-2.5 py-1 bg-emerald-700 text-white rounded text-[11px] font-medium cursor-pointer"
                              >
                                Accepter
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setInspectBooking(b)}
                              className="px-2.5 py-1 border border-[#101010]/20 rounded text-[11px] cursor-pointer"
                            >
                              Détails
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditBooking({ ...b })}
                              className="px-2.5 py-1 border border-[#101010]/20 rounded text-[11px] cursor-pointer"
                            >
                              Éditer
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteBookingId(b.bookingId)}
                              className="p-1 text-red-700 hover:bg-red-50 rounded cursor-pointer align-middle"
                              title="Supprimer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredBookings.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-[#1C1C1C]/60">
                            Aucune réservation ne correspond à vos filtres.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* C. CUSTOMERS MANAGEMENT */}
          {tab === 'customers' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navCustomers}
                </h1>
                <input
                  type="text"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="Rechercher un client..."
                  className="px-3.5 py-2 bg-white border border-[#101010]/15 rounded-md text-xs w-64"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-white border border-[#101010]/10 rounded-xl overflow-hidden">
                  <table className="w-full text-xs text-start">
                    <thead>
                      <tr className="bg-[#F7F6F3] border-b border-[#101010]/10">
                        <th className="py-3 px-4 text-start">Client</th>
                        <th className="py-3 px-4 text-start">Ville</th>
                        <th className="py-3 px-4 text-end">Réservations</th>
                        <th className="py-3 px-4 text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#101010]/10">
                      {customers.map((c) => {
                        const count = bookings.filter(
                          (b) =>
                            b.customerId === c.id ||
                            b.email.toLowerCase() === c.email.toLowerCase()
                        ).length;
                        return (
                          <tr key={c.id} className="hover:bg-[#F7F6F3]/60">
                            <td className="py-3 px-4">
                              <div className="font-medium text-[#101010]">{c.fullName}</div>
                              <div className="text-[11px] text-[#1C1C1C]/60">{c.email}</div>
                            </td>
                            <td className="py-3 px-4">{c.city}</td>
                            <td className="py-3 px-4 text-end font-mono tabular-nums">{count}</td>
                            <td className="py-3 px-4 text-end">
                              <button
                                type="button"
                                onClick={() => setSelectedCustomerId(c.id)}
                                className="text-[#C9A45C] font-medium hover:underline cursor-pointer"
                              >
                                Historique
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#101010]">
                    Historique Client
                  </h2>
                  {(() => {
                    const c = customers.find((u) => u.id === selectedCustomerId) || customers[0];
                    if (!c) return <p className="text-xs text-[#1C1C1C]/60">Aucun client.</p>;
                    const cBookings = bookings.filter(
                      (b) =>
                        b.customerId === c.id ||
                        b.email.toLowerCase() === c.email.toLowerCase()
                    );
                    return (
                      <div className="space-y-4 text-xs">
                        <div className="p-3 bg-[#F7F6F3] rounded-lg space-y-1">
                          <p className="font-semibold text-sm text-[#101010]">{c.fullName}</p>
                          <p>{c.email} · {c.phone}</p>
                          <p className="text-[#1C1C1C]/65">{c.city}</p>
                        </div>
                        <div className="space-y-2">
                          {cBookings.map((b) => (
                            <div
                              key={b.bookingId}
                              className="p-3 border border-[#101010]/10 rounded-lg flex items-center justify-between gap-2"
                            >
                              <div>
                                <span className="font-mono text-[#C9A45C]">{b.bookingId}</span>
                                <p className="font-medium text-[#101010]">{b.eventTitle}</p>
                                <p className="text-[11px] text-[#1C1C1C]/60">{b.eventDate}</p>
                              </div>
                              <span className="font-semibold">{t.statuses[b.status]}</span>
                            </div>
                          ))}
                          {cBookings.length === 0 && (
                            <p className="text-[#1C1C1C]/60">Aucune réservation pour ce client.</p>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* D. SERVICES MANAGEMENT */}
          {tab === 'services' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navServices}
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      id: `srv-${Date.now()}`,
                      slug: `service-${Date.now()}`,
                      title: { fr: '', ar: '', en: '' },
                      shortDescription: { fr: '', ar: '', en: '' },
                      detailedDescription: { fr: '', ar: '', en: '' },
                      options: { fr: ['Coordination complète'], ar: ['تنسيق شامل'], en: ['Full coordination'] },
                      planningSupport: { fr: 'Chef de projet dédié', ar: 'منسق مخصص', en: 'Dedicated producer' },
                      decorationPossibilities: { fr: 'Décoration sur mesure', ar: 'ديكور مخصص', en: 'Custom styling' },
                      startingPriceMad: 5000,
                      imageUrl: GENERATED_IMAGES.heroGala,
                      galleryCategory: 'Événements professionnels',
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#C9A45C]" />
                  <span>Nouveau service</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white border border-[#101010]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-[#1C1C1C]">
                        <ResilientImage
                          src={srv.imageUrl}
                          alt={srv.title[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="font-serif text-xl font-semibold text-[#101010]">
                          {srv.title[language]}
                        </h3>
                        <p className="text-xs text-[#1C1C1C]/75 line-clamp-2">
                          {srv.shortDescription[language]}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingService(JSON.parse(JSON.stringify(srv)))}
                        className="px-3.5 py-1.5 bg-[#F7F6F3] border border-[#101010]/15 rounded text-xs font-medium cursor-pointer"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => adminDeleteService(srv.id)}
                        className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* E. PACKAGES MANAGEMENT */}
          {tab === 'packages' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                {t.admin.navPackages}
              </h1>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white border border-[#101010]/10 rounded-xl p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="font-serif text-2xl font-semibold text-[#101010]">
                          {pkg.name[language]}
                        </h2>
                        <button
                          type="button"
                          onClick={() =>
                            adminSavePackage({ ...pkg, active: !pkg.active })
                          }
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                            pkg.active
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-neutral-100 text-neutral-600 border-neutral-300'
                          }`}
                        >
                          {pkg.active ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                      <div className="font-serif text-2xl font-semibold text-[#C9A45C] tabular-nums">
                        {formatMad(pkg.startingPriceMad, language)}
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#1C1C1C]/80">
                        {pkg.features[language].map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#C9A45C] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEditingPackage(JSON.parse(JSON.stringify(pkg)))}
                      className="w-full py-2.5 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                    >
                      Modifier prix &amp; prestations
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* F. GALLERY MANAGEMENT */}
          {tab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navGallery}
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingGallery({
                      id: `gal-${Date.now()}`,
                      title: { fr: '', ar: '', en: '' },
                      category: 'Mariages',
                      location: 'Casablanca',
                      imageUrl: GENERATED_IMAGES.wedding,
                      description: { fr: '', ar: '', en: '' },
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#C9A45C]" />
                  <span>Ajouter une photo</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#101010]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-[#1C1C1C]">
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.title[language]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[11px] text-[#C9A45C]">
                          {item.category} · {item.location}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-[#101010]">
                          {item.title[language]}
                        </h3>
                      </div>
                    </div>
                    <div className="px-4 pb-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setEditingGallery(JSON.parse(JSON.stringify(item)))}
                        className="px-3 py-1.5 bg-[#F7F6F3] border border-[#101010]/15 rounded text-xs font-medium cursor-pointer"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => adminDeleteGalleryItem(item.id)}
                        className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* G. MESSAGES MANAGEMENT */}
          {tab === 'messages' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                {t.admin.navMessages}
              </h1>
              <div className="space-y-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#101010]">
                          {m.subject}
                        </h3>
                        <p className="text-xs text-[#1C1C1C]/70">
                          {m.fullName} · {m.email} {m.phone ? `· ${m.phone}` : ''}
                        </p>
                      </div>
                      <select
                        value={m.status}
                        onChange={(e) =>
                          adminUpdateMessage(m.id, {
                            status: e.target.value as 'Nouveau' | 'Répondu' | 'Archivé',
                          })
                        }
                        className="px-2.5 py-1 bg-[#F7F6F3] border border-[#101010]/15 rounded text-xs font-medium"
                      >
                        <option value="Nouveau">Nouveau</option>
                        <option value="Répondu">Répondu</option>
                        <option value="Archivé">Archivé</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#1C1C1C]/85 leading-relaxed">{m.message}</p>

                    {m.replyNote && (
                      <div className="p-3 bg-[#F7F6F3] rounded-md text-xs text-[#1C1C1C]">
                        <strong>Réponse enregistrée :</strong> {m.replyNote}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={`mailto:${m.email}?subject=${encodeURIComponent(
                          `Re: ${m.subject} — EVENT PRO`
                        )}`}
                        onClick={() => adminUpdateMessage(m.id, { status: 'Répondu' })}
                        className="px-4 py-2 bg-[#101010] text-white text-xs font-semibold rounded-md hover:bg-[#C9A45C] hover:text-[#101010] transition-colors"
                      >
                        Répondre par e-mail
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingMessageId(m.id);
                          setReplyNote(m.replyNote || '');
                        }}
                        className="px-4 py-2 border border-[#101010]/20 text-xs font-medium rounded-md cursor-pointer"
                      >
                        Journaliser une note
                      </button>
                    </div>

                    {replyingMessageId === m.id && (
                      <div className="pt-3 space-y-2">
                        <textarea
                          rows={2}
                          value={replyNote}
                          onChange={(e) => setReplyNote(e.target.value)}
                          placeholder="Résumé de votre réponse client..."
                          className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md text-xs"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              adminUpdateMessage(m.id, {
                                replyNote,
                                status: 'Répondu',
                              });
                              setReplyingMessageId(null);
                            }}
                            className="px-4 py-1.5 bg-[#C9A45C] text-[#101010] text-xs font-semibold rounded cursor-pointer"
                          >
                            Enregistrer
                          </button>
                          <button
                            type="button"
                            onClick={() => setReplyingMessageId(null)}
                            className="px-3 py-1.5 text-xs cursor-pointer"
                          >
                            Annuler
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* H. REPORTS & CSV */}
          {tab === 'reports' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                  {t.admin.navReports}
                </h1>
                <button
                  type="button"
                  onClick={exportBookingsCsv}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#101010] text-xs font-semibold rounded-md cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.admin.exportCsv}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#101010]">
                    Répartition par Statut
                  </h2>
                  <div className="space-y-3">
                    {BOOKING_STATUSES.map((st) => {
                      const count = bookings.filter((b) => b.status === st).length;
                      const pct = bookings.length
                        ? Math.round((count / bookings.length) * 100)
                        : 0;
                      return (
                        <div key={st} className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span>{t.statuses[st] || st}</span>
                            <span className="font-mono tabular-nums">
                              {count} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 bg-[#F7F6F3] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#C9A45C]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white border border-[#101010]/10 rounded-xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#101010]">
                    Budget Estimé par Type d’Événement
                  </h2>
                  <div className="space-y-3 text-xs">
                    {services.map((srv) => {
                      const matching = bookings.filter(
                        (b) => b.eventType === srv.title.fr && b.status !== 'Annulée'
                      );
                      const sum = matching.reduce((acc, b) => acc + (b.budget || 0), 0);
                      return (
                        <div
                          key={srv.id}
                          className="flex items-center justify-between py-1.5 border-b border-[#101010]/10"
                        >
                          <span>{srv.title[language]}</span>
                          <span className="font-mono tabular-nums font-medium">
                            {matching.length} doss. · {formatMad(sum, language)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* I. SETTINGS */}
          {tab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                {t.admin.navSettings}
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSettingsSaved(true);
                  setTimeout(() => setSettingsSaved(false), 3000);
                }}
                className="bg-white border border-[#101010]/10 rounded-xl p-7 space-y-4 text-xs"
              >
                <div>
                  <label className="block font-medium mb-1">Téléphone public (placeholder)</label>
                  <input
                    type="text"
                    value={settings.phonePlaceholder}
                    onChange={(e) =>
                      adminUpdateSettings({ phonePlaceholder: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Numéro WhatsApp</label>
                  <input
                    type="text"
                    value={settings.whatsappPlaceholder}
                    onChange={(e) =>
                      adminUpdateSettings({ whatsappPlaceholder: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Adresse e-mail de contact</label>
                  <input
                    type="email"
                    value={settings.emailPlaceholder}
                    onChange={(e) =>
                      adminUpdateSettings({ emailPlaceholder: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Adresse bureau Casablanca</label>
                  <input
                    type="text"
                    value={settings.officeAddress}
                    onChange={(e) =>
                      adminUpdateSettings({ officeAddress: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-medium mb-1">Instagram URL</label>
                    <input
                      type="url"
                      value={settings.instagramUrl}
                      onChange={(e) =>
                        adminUpdateSettings({ instagramUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Facebook URL</label>
                    <input
                      type="url"
                      value={settings.facebookUrl}
                      onChange={(e) =>
                        adminUpdateSettings({ facebookUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      value={settings.linkedinUrl}
                      onChange={(e) =>
                        adminUpdateSettings({ linkedinUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#101010]/15 rounded-md"
                    />
                  </div>
                </div>
                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#101010] text-white font-semibold rounded-md cursor-pointer"
                  >
                    Enregistrer les coordonnées
                  </button>
                  {settingsSaved && (
                    <span className="text-emerald-700 font-medium">
                      Modifications appliquées sur le site.
                    </span>
                  )}
                </div>
              </form>

              <div className="bg-white border border-[#101010]/10 rounded-xl p-7 space-y-5 text-xs">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#101010]">
                    Profils Équipe de Démonstration (Page À Propos)
                  </h2>
                  <p className="text-[#1C1C1C]/65 mt-0.5">
                    Modifiez les profils affichés sur la page À propos.
                  </p>
                </div>
                <div className="space-y-4">
                  {team.map((member) => (
                    <div
                      key={member.id}
                      className="p-4 bg-[#F7F6F3] border border-[#101010]/10 rounded-lg space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) =>
                            adminSaveTeamMember({ ...member, name: e.target.value })
                          }
                          className="px-3 py-2 bg-white border border-[#101010]/15 rounded"
                          placeholder="Nom"
                        />
                        <input
                          type="text"
                          value={member.role.fr}
                          onChange={(e) =>
                            adminSaveTeamMember({
                              ...member,
                              role: { ...member.role, fr: e.target.value },
                            })
                          }
                          className="px-3 py-2 bg-white border border-[#101010]/15 rounded"
                          placeholder="Poste (FR)"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={member.bio.fr}
                        onChange={(e) =>
                          adminSaveTeamMember({
                            ...member,
                            bio: { ...member.bio, fr: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 bg-white border border-[#101010]/15 rounded"
                        placeholder="Biographie (FR)"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* J. FIREBASE GUIDE */}
          {tab === 'firebase' && (
            <div className="space-y-6 max-w-3xl">
              <h1 className="font-serif text-3xl font-semibold text-[#101010]">
                {t.admin.navFirebase}
              </h1>
              <div className="bg-white border border-[#101010]/10 rounded-xl p-6 sm:p-8">
                <FirebaseGuideContent />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Inspect Booking Modal */}
      {inspectBooking && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs text-[#C9A45C]">{inspectBooking.bookingId}</span>
                <h3 className="font-serif text-2xl font-semibold text-[#101010]">
                  {inspectBooking.eventTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectBooking(null)}
                className="p-1.5 text-[#1C1C1C]/70 hover:text-[#101010] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#F7F6F3] p-4 rounded-lg">
              <div><strong>Client :</strong> {inspectBooking.fullName}</div>
              <div><strong>Email :</strong> {inspectBooking.email}</div>
              <div><strong>Téléphone :</strong> {inspectBooking.phone}</div>
              <div><strong>WhatsApp :</strong> {inspectBooking.whatsapp}</div>
              <div><strong>Type :</strong> {inspectBooking.eventType}</div>
              <div><strong>Formule :</strong> {inspectBooking.packageName}</div>
              <div><strong>Date :</strong> {inspectBooking.eventDate} à {inspectBooking.eventTime}</div>
              <div><strong>Lieu :</strong> {inspectBooking.location}, {inspectBooking.city}</div>
              <div><strong>Invités :</strong> {inspectBooking.guestCount}</div>
              <div><strong>Budget :</strong> {formatMad(inspectBooking.budget, language)}</div>
            </div>
            <div className="space-y-2 text-xs">
              <p><strong>Décoration :</strong> {inspectBooking.decorationPreferences || '—'}</p>
              <p><strong>Traiteur :</strong> {inspectBooking.cateringRequirements || '—'}</p>
              <p><strong>Photo/Vidéo :</strong> {inspectBooking.photographyRequirements || '—'}</p>
              <p><strong>Services + :</strong> {inspectBooking.additionalServices.join(', ') || '—'}</p>
              <p><strong>Commentaires :</strong> {inspectBooking.additionalRequirements || '—'}</p>
              {inspectBooking.modificationRequest && (
                <p className="p-2 bg-amber-50 border border-amber-200 rounded">
                  <strong>Demande client :</strong> {inspectBooking.modificationRequest}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {editBooking && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              adminUpdateBooking(editBooking.bookingId, editBooking);
              setEditBooking(null);
            }}
            className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 text-xs"
          >
            <h3 className="font-serif text-xl font-semibold">
              Modifier {editBooking.bookingId}
            </h3>
            <input
              type="text"
              value={editBooking.eventTitle}
              onChange={(e) => setEditBooking({ ...editBooking, eventTitle: e.target.value })}
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              placeholder="Intitulé"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={editBooking.eventDate}
                onChange={(e) => setEditBooking({ ...editBooking, eventDate: e.target.value })}
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              />
              <input
                type="number"
                value={editBooking.budget}
                onChange={(e) => setEditBooking({ ...editBooking, budget: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              />
            </div>
            <input
              type="text"
              value={editBooking.location}
              onChange={(e) => setEditBooking({ ...editBooking, location: e.target.value })}
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              placeholder="Lieu"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditBooking(null)}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#101010] text-white font-semibold rounded cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Booking Confirm Modal */}
      {deleteBookingId && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#101010]">
              Supprimer la réservation ?
            </h3>
            <p className="text-xs text-[#1C1C1C]/75">
              Confirmez-vous la suppression définitive du dossier <span className="font-mono">{deleteBookingId}</span> ?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteBookingId(null)}
                className="px-4 py-2 text-xs border rounded cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  adminDeleteBooking(deleteBookingId);
                  setDeleteBookingId(null);
                }}
                className="px-4 py-2 text-xs bg-red-700 text-white font-semibold rounded cursor-pointer"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Package Modal */}
      {editingPackage && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              adminSavePackage(editingPackage);
              setEditingPackage(null);
            }}
            className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 text-xs max-h-[90vh] overflow-y-auto"
          >
            <h3 className="font-serif text-xl font-semibold">
              Modifier {editingPackage.name.fr}
            </h3>
            <div>
              <label className="block font-medium mb-1">Nom (FR)</label>
              <input
                type="text"
                value={editingPackage.name.fr}
                onChange={(e) =>
                  setEditingPackage({
                    ...editingPackage,
                    name: { ...editingPackage.name, fr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Prix indicatif (MAD)</label>
              <input
                type="number"
                min={0}
                step={500}
                value={editingPackage.startingPriceMad}
                onChange={(e) =>
                  setEditingPackage({
                    ...editingPackage,
                    startingPriceMad: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Prestations incluses (une par ligne, FR)</label>
              <textarea
                rows={5}
                value={editingPackage.features.fr.join('\n')}
                onChange={(e) =>
                  setEditingPackage({
                    ...editingPackage,
                    features: {
                      ...editingPackage.features,
                      fr: e.target.value.split('\n').filter(Boolean),
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPackage(null)}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#101010] text-white font-semibold rounded cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit/Create Service Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingService.title.fr.trim()) return;
              const filled = {
                ...editingService,
                title: {
                  fr: editingService.title.fr,
                  en: editingService.title.en || editingService.title.fr,
                  ar: editingService.title.ar || editingService.title.fr,
                },
                shortDescription: {
                  fr: editingService.shortDescription.fr,
                  en: editingService.shortDescription.en || editingService.shortDescription.fr,
                  ar: editingService.shortDescription.ar || editingService.shortDescription.fr,
                },
                detailedDescription: {
                  fr: editingService.detailedDescription.fr || editingService.shortDescription.fr,
                  en: editingService.detailedDescription.en || editingService.shortDescription.fr,
                  ar: editingService.detailedDescription.ar || editingService.shortDescription.fr,
                },
              };
              adminSaveService(filled);
              setEditingService(null);
            }}
            className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 text-xs max-h-[90vh] overflow-y-auto"
          >
            <h3 className="font-serif text-xl font-semibold">Service Événementiel</h3>
            <input
              type="text"
              required
              placeholder="Titre (FR)"
              value={editingService.title.fr}
              onChange={(e) =>
                setEditingService({
                  ...editingService,
                  title: { ...editingService.title, fr: e.target.value },
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <textarea
              rows={2}
              placeholder="Description courte"
              value={editingService.shortDescription.fr}
              onChange={(e) =>
                setEditingService({
                  ...editingService,
                  shortDescription: { ...editingService.shortDescription, fr: e.target.value },
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <input
              type="number"
              placeholder="Prix indicatif MAD"
              value={editingService.startingPriceMad ?? 0}
              onChange={(e) =>
                setEditingService({
                  ...editingService,
                  startingPriceMad: Number(e.target.value) || null,
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <div className="space-y-2">
              <label className="block font-medium">Visuel du service</label>
              <select
                value={editingService.imageUrl}
                onChange={(e) =>
                  setEditingService({ ...editingService, imageUrl: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              >
                <option value={GENERATED_IMAGES.wedding}>Mariage Royal</option>
                <option value={GENERATED_IMAGES.engagement}>Fiançailles Terrasse</option>
                <option value={GENERATED_IMAGES.corporate}>Conférence Corporate</option>
                <option value={GENERATED_IMAGES.privateSoiree}>Soirée Privée Lounge</option>
                <option value={GENERATED_IMAGES.heroGala}>Gala VIP Casablanca</option>
                <option value={GENERATED_IMAGES.productLaunch}>Lancement Produit</option>
              </select>
              <label className="block text-[11px] text-[#1C1C1C]/70 pt-1">
                Ou importer une image locale :
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        setEditingService({ ...editingService, imageUrl: reader.result });
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="mt-1 block w-full text-[11px]"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#101010] text-white font-semibold rounded cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit/Add Gallery Modal */}
      {editingGallery && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingGallery.title.fr.trim()) return;
              adminSaveGalleryItem({
                ...editingGallery,
                title: {
                  fr: editingGallery.title.fr,
                  en: editingGallery.title.en || editingGallery.title.fr,
                  ar: editingGallery.title.ar || editingGallery.title.fr,
                },
                description: {
                  fr: editingGallery.description.fr,
                  en: editingGallery.description.en || editingGallery.description.fr,
                  ar: editingGallery.description.ar || editingGallery.description.fr,
                },
              });
              setEditingGallery(null);
            }}
            className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 text-xs"
          >
            <h3 className="font-serif text-xl font-semibold">Photographie Galerie</h3>
            <input
              type="text"
              required
              placeholder="Titre"
              value={editingGallery.title.fr}
              onChange={(e) =>
                setEditingGallery({
                  ...editingGallery,
                  title: { ...editingGallery.title, fr: e.target.value },
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <select
              value={editingGallery.category}
              onChange={(e) =>
                setEditingGallery({
                  ...editingGallery,
                  category: e.target.value as GalleryCategory,
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            >
              {GALLERY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Lieu (ex: Casablanca — Anfa)"
              value={editingGallery.location}
              onChange={(e) =>
                setEditingGallery({ ...editingGallery, location: e.target.value })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <div className="space-y-2">
              <label className="block font-medium">Photographie</label>
              <select
                value={editingGallery.imageUrl}
                onChange={(e) =>
                  setEditingGallery({ ...editingGallery, imageUrl: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
              >
                <option value={GENERATED_IMAGES.heroGala}>Gala VIP Casablanca</option>
                <option value={GENERATED_IMAGES.wedding}>Mariage Royal</option>
                <option value={GENERATED_IMAGES.engagement}>Fiançailles Terrasse</option>
                <option value={GENERATED_IMAGES.corporate}>Conférence Corporate</option>
                <option value={GENERATED_IMAGES.privateSoiree}>Soirée Privée</option>
                <option value={GENERATED_IMAGES.productLaunch}>Lancement Produit</option>
              </select>
              <label className="block text-[11px] text-[#1C1C1C]/70 pt-1">
                Ou téléverser une photo :
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        setEditingGallery({ ...editingGallery, imageUrl: reader.result });
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="mt-1 block w-full text-[11px]"
                />
              </label>
            </div>
            <textarea
              rows={2}
              placeholder="Description"
              value={editingGallery.description.fr}
              onChange={(e) =>
                setEditingGallery({
                  ...editingGallery,
                  description: { ...editingGallery.description, fr: e.target.value },
                })
              }
              className="w-full px-3 py-2 bg-[#F7F6F3] border rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingGallery(null)}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#101010] text-white font-semibold rounded cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
