export type ProductCategorySlug =
  | 'microbial-cultures'
  | 'dairy-enzymes'
  | 'food-processing-enzymes'
  | 'brewing-enzymes'
  | 'detergent-enzymes'
  | 'animal-feed-enzymes';

export type ResourceType =
  | 'Product Data Sheets'
  | 'Application Guides'
  | 'Technical Articles'
  | 'Frequently Asked Questions';

export type EnquiryIndustry =
  | 'Dairy & Fermented Foods'
  | 'Brewing & Beverage'
  | 'Food Processing & Bakery'
  | 'Detergent & Cleaning'
  | 'Animal Feed & Nutrition'
  | 'Other';

export type EnquiryProductInterest =
  | 'Microbial Cultures'
  | 'Dairy Enzymes'
  | 'Food Processing Enzymes'
  | 'Brewing Enzymes'
  | 'Detergent Enzymes'
  | 'Animal Feed Enzymes'
  | 'Other'
  | 'Not Sure Yet';

export type EnquiryStatus = 'new' | 'in_review' | 'responded' | 'archived';

export type NotificationStatus = 'pending_email_config' | 'sent' | 'failed';

export interface SiteSettings {
  companyName: string;
  tagline: string;
  introDescription: string;
  mission: string;
  vision: string;
  telephone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  publicEmail: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface AdminNotificationConfig {
  destinationEmail: string;
  emailEnabled: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categorySlug: ProductCategorySlug;
  description: string;
  applications: string[];
  specifications: string;
  packaging: string;
  storage: string;
  dataSheetUrl?: string;
  visualKey: string;
  imageUrl?: string;
  displayOrder: number;
  isPublished: boolean;
  updatedAt?: unknown;
}

export interface IndustrySection {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  applications: string[];
  relatedCategories: string[];
  visualKey: string;
  imageUrl?: string;
  displayOrder: number;
  updatedAt?: unknown;
}

export interface ResourceItem {
  id: string;
  title: string;
  slug: string;
  type: ResourceType;
  summary: string;
  content: string;
  pdfUrl?: string;
  pdfFileName?: string;
  readingTime: string;
  isPublished: boolean;
  updatedAt?: unknown;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  industry: EnquiryIndustry;
  productInterest: EnquiryProductInterest;
  subject: string;
  message: string;
  status: EnquiryStatus;
  notificationStatus: NotificationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const ENQUIRY_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ENQUIRY_PHONE_REGEX = /^[0-9+\-\s()]+$/;
export const SLUG_REGEX = /^[a-z0-9-]+$/;

export const FIELD_LIMITS = {
  fullName: { min: 2, max: 120 },
  companyName: { min: 2, max: 160 },
  businessEmail: { min: 5, max: 160 },
  phoneNumber: { min: 6, max: 40 },
  country: { min: 2, max: 100 },
  subject: { min: 3, max: 200 },
  message: { min: 10, max: 4000 }
} as const;
