export type Language = 'fr' | 'ar' | 'en';

export type PageRoute =
  | 'home'
  | 'services'
  | 'packages'
  | 'gallery'
  | 'about'
  | 'contact'
  | 'booking'
  | 'client'
  | 'admin';

export type BookingStatus =
  | 'En attente'
  | 'Confirmée'
  | 'En cours de préparation'
  | 'Terminée'
  | 'Annulée';

export type UserRole = 'customer' | 'admin';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface LocalizedList {
  fr: string[];
  ar: string[];
  en: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  detailedDescription: LocalizedText;
  options: LocalizedList;
  planningSupport: LocalizedText;
  decorationPossibilities: LocalizedText;
  startingPriceMad: number | null;
  imageUrl: string;
  galleryCategory: GalleryCategory;
}

export interface PackageItem {
  id: string;
  code: 'basic' | 'premium' | 'luxury' | string;
  name: LocalizedText;
  audience: LocalizedText;
  startingPriceMad: number;
  features: LocalizedList;
  active: boolean;
  highlighted?: boolean;
}

export interface BookingRecord {
  bookingId: string;
  customerId: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  eventType: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  location: string;
  city: string;
  guestCount: number;
  packageId: string;
  packageName: string;
  budget: number;
  decorationPreferences: string;
  cateringRequirements: string;
  photographyRequirements: string;
  additionalServices: string[];
  additionalRequirements: string;
  modificationRequest?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  city: string;
  role: UserRole;
  createdAt: string;
}

export type GalleryCategory =
  | 'Mariages'
  | 'Fiançailles'
  | 'Anniversaires'
  | 'Événements professionnels'
  | 'Soirées privées'
  | 'Événements VIP';

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  category: GalleryCategory;
  location: string;
  imageUrl: string;
  description: LocalizedText;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'Nouveau' | 'Répondu' | 'Archivé';
  replyNote?: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: LocalizedText;
  eventType: LocalizedText;
  quote: LocalizedText;
  isDemoSample: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  initials: string;
  isDemoSample: boolean;
}

export interface AgencySettings {
  phonePlaceholder: string;
  whatsappPlaceholder: string;
  emailPlaceholder: string;
  officeAddress: string;
  cityCountry: string;
  instagramUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
}
