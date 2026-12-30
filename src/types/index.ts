export type FaceDirection = 'left' | 'right' | 'center';

export type BusinessCategory =
  | 'Financial Services'
  | 'IT & Technology'
  | 'Automobile'
  | 'Poultry & Agriculture'
  | 'Food Retail'
  | 'Paper Distribution'
  | 'Manufacturing'
  | 'Transportation'
  | 'Battery Services';

export interface Founder {
  id: string;
  placeholder?: boolean;
  name: string;
  designation: string;
  tagline: string;
  hue: number;
  profileImage: string | null;
  faceDirection?: FaceDirection;
  introduction: string;
  biography: string;
  focusAreas: string[];
  journey: Array<{
    year: string;
    title: string;
    text: string;
  }>;
  skills: string[];
  highlights: string[];
  socialLinks?: {
    portfolio?: string;
    linkedin?: string;
    instagram?: string;
    email?: string;
    twitter?: string;
    github?: string;
  };
  businesses: string[];
}

export interface BusinessService {
  title: string;
  text: string;
}

export interface BusinessServiceGroup {
  title: string;
  subtitle?: string;
  items: string[];
}

export interface BusinessProcessStep {
  step: string;
  title: string;
  text: string;
}

export interface BusinessGalleryItem {
  title: string;
  caption: string;
  image: string;
  objectPosition?: string;
}

export interface Business {
  id: string;
  placeholder?: boolean;
  name: string;
  category: BusinessCategory;
  industryLabel: string;
  tagline: string;
  hue: number;
  logo: string | null;
  logoBg?: string;
  logoInitials: string;
  coverImage: string;
  description: string;
  overview: string;
  founderIds: string[];
  mission: string;
  vision: string;
  positioningNote?: string;
  brandAssociation?: string;
  serviceGroups?: BusinessServiceGroup[];
  services: BusinessService[];
  operations: string[];
  serviceProcess?: BusinessProcessStep[];
  gallery: BusinessGalleryItem[];
  strengths: string[];
  contact: {
    website?: string;
    location?: string;
    enquiryNote: string;
  };
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
}

export interface AboutContent {
  story: string;
  together: string;
  mission: string;
  vision: string;
  values: string[];
  future: string;
}

export interface MainLayoutOutletContext {
  onOpenInquiry: (targetId?: string) => void;
}
