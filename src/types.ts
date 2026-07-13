export type ActiveTab = 'home' | 'about' | 'services' | 'gallery' | 'testimonials' | 'faq' | 'contact' | 'whatsapp-order';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
  details?: string[];
}

export interface MedicineCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  count?: string;
  popularItems?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatarUrl?: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: 'store' | 'products' | 'equipment' | 'customers' | 'all';
  description: string;
}

export interface HealthTip {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  imageUrl: string;
  author: string;
}

export interface OfferItem {
  id: string;
  title: string;
  code: string;
  discount: string;
  description: string;
  validUntil: string;
  iconName: string;
}

export interface MedicineSearchItem {
  id: string;
  name: string;
  category: string;
  dosage: string;
  manufacturer: string;
  requiresPrescription: boolean;
  priceEstimate?: string;
  availability: 'In Stock' | 'Limited Stock' | 'Out of Stock';
  description?: string;
}
