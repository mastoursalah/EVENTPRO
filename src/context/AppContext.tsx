import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_DEMO_BOOKINGS,
  INITIAL_DEMO_MESSAGES,
  INITIAL_DEMO_USERS,
  INITIAL_GALLERY,
  INITIAL_PACKAGES,
  INITIAL_SETTINGS,
  INITIAL_SERVICES,
  INITIAL_TEAM,
  INITIAL_TESTIMONIALS,
} from '../data/seedData';
import { TRANSLATIONS, Translations } from '../i18n/translations';
import {
  AgencySettings,
  BookingRecord,
  BookingStatus,
  ContactMessage,
  GalleryItem,
  Language,
  PackageItem,
  PageRoute,
  ServiceItem,
  TeamMember,
  TestimonialItem,
  UserAccount,
} from '../types/eventpro';

const STORAGE_KEY = 'eventpro_casablanca_demo_v1';

interface PersistedState {
  language: Language;
  services: ServiceItem[];
  packages: PackageItem[];
  bookings: BookingRecord[];
  users: UserAccount[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  settings: AgencySettings;
  currentUserId: string | null;
}

interface BookingPreselect {
  eventType?: string;
  packageId?: string;
  location?: string;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRtl: boolean;
  route: PageRoute;
  navigate: (route: PageRoute, options?: { preselect?: BookingPreselect; focusServiceId?: string }) => void;
  focusServiceId: string | null;
  bookingPreselect: BookingPreselect;
  clearBookingPreselect: () => void;
  firebaseGuideOpen: boolean;
  setFirebaseGuideOpen: (open: boolean) => void;
  introReady: boolean;
  markIntroReady: () => void;

  services: ServiceItem[];
  packages: PackageItem[];
  bookings: BookingRecord[];
  users: UserAccount[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  settings: AgencySettings;
  currentUser: UserAccount | null;

  // Auth actions
  loginWithEmail: (email: string) => { ok: boolean; error?: string };
  registerCustomer: (data: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    city: string;
  }) => { ok: boolean; error?: string };
  loginAsDemoCustomer: () => void;
  loginAsDemoAdmin: () => void;
  logout: () => void;
  updateCurrentUserProfile: (patch: Partial<UserAccount>) => void;

  // Booking actions
  createBooking: (
    payload: Omit<BookingRecord, 'bookingId' | 'customerId' | 'status' | 'createdAt' | 'updatedAt'>
  ) => { ok: boolean; booking?: BookingRecord; error?: string };
  requestBookingModification: (bookingId: string, note: string) => void;
  cancelCustomerBooking: (bookingId: string) => void;
  adminUpdateBooking: (bookingId: string, patch: Partial<BookingRecord>) => void;
  adminUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  adminDeleteBooking: (bookingId: string) => void;

  // Contact actions
  submitContactMessage: (payload: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>) => ContactMessage;
  adminUpdateMessage: (id: string, patch: Partial<ContactMessage>) => void;

  // Services CRUD
  adminSaveService: (service: ServiceItem) => void;
  adminDeleteService: (id: string) => void;

  // Packages CRUD
  adminSavePackage: (pkg: PackageItem) => void;

  // Gallery CRUD
  adminSaveGalleryItem: (item: GalleryItem) => void;
  adminDeleteGalleryItem: (id: string) => void;

  // Team & Settings
  adminSaveTeamMember: (member: TeamMember) => void;
  adminUpdateSettings: (patch: Partial<AgencySettings>) => void;

  resetDemoData: () => void;
}

const defaultState = (): PersistedState => ({
  language: 'fr',
  services: INITIAL_SERVICES,
  packages: INITIAL_PACKAGES,
  bookings: INITIAL_DEMO_BOOKINGS,
  users: INITIAL_DEMO_USERS,
  gallery: INITIAL_GALLERY,
  messages: INITIAL_DEMO_MESSAGES,
  testimonials: INITIAL_TESTIMONIALS,
  team: INITIAL_TEAM,
  settings: INITIAL_SETTINGS,
  currentUserId: null,
});

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      services: parsed.services?.length ? parsed.services : base.services,
      packages: parsed.packages?.length ? parsed.packages : base.packages,
      gallery: parsed.gallery?.length ? parsed.gallery : base.gallery,
      users: parsed.users?.length ? parsed.users : base.users,
      settings: parsed.settings ? { ...base.settings, ...parsed.settings } : base.settings,
    };
  } catch {
    return defaultState();
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<PageRoute>('home');
  const [focusServiceId, setFocusServiceId] = useState<string | null>(null);
  const [bookingPreselect, setBookingPreselect] = useState<BookingPreselect>({});
  const [firebaseGuideOpen, setFirebaseGuideOpen] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [lastBookingSignature, setLastBookingSignature] = useState<{ sig: string; ts: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [state]);

  useEffect(() => {
    const isRtl = state.language === 'ar';
    document.documentElement.lang = state.language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    const titles: Record<Language, string> = {
      fr: 'EVENT PRO — Organisation d’Événements & Réservation à Casablanca',
      en: 'EVENT PRO — Luxury Event Management & Booking in Casablanca',
      ar: 'EVENT PRO — تنظيم الفعاليات والحجز عبر الإنترنت في الدار البيضاء',
    };
    document.title = titles[state.language];
  }, [state.language]);

  const navigate = (
    nextRoute: PageRoute,
    options?: { preselect?: BookingPreselect; focusServiceId?: string }
  ) => {
    if (options?.preselect) {
      setBookingPreselect(options.preselect);
    }
    setFocusServiceId(options?.focusServiceId ?? null);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const setLanguage = (language: Language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const loginWithEmail = (email: string) => {
    const normalized = email.trim().toLowerCase();
    const found = state.users.find((u) => u.email.toLowerCase() === normalized);
    if (!found) {
      return {
        ok: false,
        error:
          state.language === 'ar'
            ? 'لم يتم العثور على حساب بهذا البريد الإلكتروني.'
            : state.language === 'en'
            ? 'No account found with this email address.'
            : 'Aucun compte trouvé avec cette adresse e-mail.',
      };
    }
    setState((prev) => ({ ...prev, currentUserId: found.id }));
    return { ok: true };
  };

  const registerCustomer = (data: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    city: string;
  }) => {
    const normalized = data.email.trim().toLowerCase();
    const exists = state.users.some((u) => u.email.toLowerCase() === normalized);
    if (exists) {
      return {
        ok: false,
        error:
          state.language === 'ar'
            ? 'هذا البريد الإلكتروني مسجل مسبقاً.'
            : state.language === 'en'
            ? 'An account with this email already exists.'
            : 'Un compte existe déjà avec cette adresse e-mail.',
      };
    }
    const newUser: UserAccount = {
      id: `cust-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: normalized,
      phone: data.phone.trim(),
      whatsapp: data.whatsapp.trim() || data.phone.trim(),
      city: data.city.trim() || 'Casablanca',
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id,
    }));
    return { ok: true };
  };

  const loginAsDemoCustomer = () => {
    setState((prev) => ({ ...prev, currentUserId: 'demo-customer-1' }));
  };

  const loginAsDemoAdmin = () => {
    setState((prev) => ({ ...prev, currentUserId: 'demo-admin-1' }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
  };

  const updateCurrentUserProfile = (patch: Partial<UserAccount>) => {
    if (!state.currentUserId) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId
          ? { ...u, ...patch, role: u.role } // role cannot be self-elevated
          : u
      ),
    }));
  };

  const createBooking = (
    payload: Omit<BookingRecord, 'bookingId' | 'customerId' | 'status' | 'createdAt' | 'updatedAt'>
  ) => {
    const signature = `${payload.email.toLowerCase()}|${payload.eventType}|${payload.eventDate}|${payload.eventTitle}`;
    const now = Date.now();
    if (lastBookingSignature && lastBookingSignature.sig === signature && now - lastBookingSignature.ts < 8000) {
      return {
        ok: false,
        error:
          state.language === 'ar'
            ? 'تم إرسال هذا الطلب للتو. يرجى الانتظار.'
            : state.language === 'en'
            ? 'This booking request was just submitted. Duplicate blocked.'
            : 'Cette demande vient d’être soumise. Envoi en double évité.',
      };
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const bookingId = `EP-2026-${randomCode}`;
    const timestamp = new Date().toISOString();

    // Link booking to current user or create/match customer record cleanly
    const normalizedEmail = payload.email.trim().toLowerCase();
    let customerId = state.currentUserId;
    let updatedUsers = state.users;

    if (!customerId || currentUser?.role === 'admin') {
      const existingCustomer = state.users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existingCustomer) {
        customerId = existingCustomer.id;
      } else {
        const createdCustomer: UserAccount = {
          id: `cust-${now}`,
          fullName: payload.fullName.trim(),
          email: normalizedEmail,
          phone: payload.phone.trim(),
          whatsapp: payload.whatsapp.trim() || payload.phone.trim(),
          city: payload.city.trim() || 'Casablanca',
          role: 'customer',
          createdAt: timestamp,
        };
        customerId = createdCustomer.id;
        updatedUsers = [...state.users, createdCustomer];
      }
    }

    const newBooking: BookingRecord = {
      ...payload,
      bookingId,
      customerId,
      status: 'En attente',
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setLastBookingSignature({ sig: signature, ts: now });
    setState((prev) => ({
      ...prev,
      users: updatedUsers,
      bookings: [newBooking, ...prev.bookings],
    }));

    return { ok: true, booking: newBooking };
  };

  const requestBookingModification = (bookingId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.bookingId === bookingId
          ? {
              ...b,
              modificationRequest: note.trim(),
              updatedAt: new Date().toISOString(),
            }
          : b
      ),
    }));
  };

  const cancelCustomerBooking = (bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.bookingId === bookingId && (b.status === 'En attente' || b.status === 'Confirmée')
          ? { ...b, status: 'Annulée', updatedAt: new Date().toISOString() }
          : b
      ),
    }));
  };

  const adminUpdateBooking = (bookingId: string, patch: Partial<BookingRecord>) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.bookingId === bookingId ? { ...b, ...patch, updatedAt: new Date().toISOString() } : b
      ),
    }));
  };

  const adminUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    adminUpdateBooking(bookingId, { status });
  };

  const adminDeleteBooking = (bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.bookingId !== bookingId),
    }));
  };

  const submitContactMessage = (payload: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>) => {
    const msg: ContactMessage = {
      ...payload,
      id: `msg-${Date.now()}`,
      status: 'Nouveau',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      messages: [msg, ...prev.messages],
    }));
    return msg;
  };

  const adminUpdateMessage = (id: string, patch: Partial<ContactMessage>) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const adminSaveService = (service: ServiceItem) => {
    setState((prev) => {
      const exists = prev.services.some((s) => s.id === service.id);
      return {
        ...prev,
        services: exists
          ? prev.services.map((s) => (s.id === service.id ? service : s))
          : [...prev.services, service],
      };
    });
  };

  const adminDeleteService = (id: string) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const adminSavePackage = (pkg: PackageItem) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.id === pkg.id ? pkg : p)),
    }));
  };

  const adminSaveGalleryItem = (item: GalleryItem) => {
    setState((prev) => {
      const exists = prev.gallery.some((g) => g.id === item.id);
      return {
        ...prev,
        gallery: exists
          ? prev.gallery.map((g) => (g.id === item.id ? item : g))
          : [item, ...prev.gallery],
      };
    });
  };

  const adminDeleteGalleryItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const adminSaveTeamMember = (member: TeamMember) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === member.id ? member : m)),
    }));
  };

  const adminUpdateSettings = (patch: Partial<AgencySettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const resetDemoData = () => {
    const fresh = defaultState();
    setState({ ...fresh, language: state.language });
  };

  const value: AppContextValue = {
    language: state.language,
    setLanguage,
    t: TRANSLATIONS[state.language],
    isRtl: state.language === 'ar',
    route,
    navigate,
    focusServiceId,
    bookingPreselect,
    clearBookingPreselect: () => setBookingPreselect({}),
    firebaseGuideOpen,
    setFirebaseGuideOpen,
    introReady,
    markIntroReady: () => setIntroReady(true),

    services: state.services,
    packages: state.packages,
    bookings: state.bookings,
    users: state.users,
    gallery: state.gallery,
    messages: state.messages,
    testimonials: state.testimonials,
    team: state.team,
    settings: state.settings,
    currentUser,

    loginWithEmail,
    registerCustomer,
    loginAsDemoCustomer,
    loginAsDemoAdmin,
    logout,
    updateCurrentUserProfile,

    createBooking,
    requestBookingModification,
    cancelCustomerBooking,
    adminUpdateBooking,
    adminUpdateBookingStatus,
    adminDeleteBooking,

    submitContactMessage,
    adminUpdateMessage,

    adminSaveService,
    adminDeleteService,
    adminSavePackage,
    adminSaveGalleryItem,
    adminDeleteGalleryItem,
    adminSaveTeamMember,
    adminUpdateSettings,

    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
