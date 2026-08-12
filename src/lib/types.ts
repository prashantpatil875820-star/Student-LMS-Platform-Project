export interface Material {
  id: string;
  title: string;
  semester: number; // 1 to 8
  subject: string;
  unit: string;
  description?: string | null;
  type: 'FREE' | 'PAID';
  price: number;
  materialUrl: string;
  thumbnail?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string | Date;
  updatedAt?: string | Date;
}

export interface News {
  id: string;
  title: string;
  description: string;
  content?: string;
  category?: string;
  isBreaking?: boolean;
  publishedAt?: string | Date;
  imageUrl?: string;
  externalLink?: string;
  date: string | Date;
  status: 'PUBLISHED' | 'DRAFT';
  createdAt: string | Date;
}

export interface Advertisement {
  id: string;
  title: string;
  imageUrl: string;
  bannerImage?: string;
  redirectUrl?: string | null;
  targetUrl?: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string | Date;
}

export interface PaymentRequest {
  id: string;
  materialId: string;
  studentName: string;
  studentEmail: string;
  paymentReference: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string | Date;
  verifiedAt?: string | Date | null;
  material?: Material;
}

export interface Settings {
  id: string;
  logoUrl: string;
  websiteName: string;
  tagline: string;
  youtubeUrl: string;
  telegramUrl: string;
  instagramUrl: string;
  contactInfo: string;
  upiId: string;
  paymentQrUrl: string;
  updatedAt?: string | Date;
}

export type MaterialItem = Material;
export type NewsItem = News;
export type AdvertisementItem = Advertisement;
export type AdPosition = 'HOMEPAGE_BANNER' | 'SIDEBAR' | 'FOOTER' | 'TOP_HEADER';
export type MaterialWithDetails = Material & { downloadsCount?: number };

