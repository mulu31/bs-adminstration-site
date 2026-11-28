export interface StatItem {
  label: string;
  value: string | number;
  unit?: string;
  source?: string;
}

export interface LeadershipProfile {
  name: string;
  title: string;
  bio?: string;
  image?: string;
  imageAlt?: string;
  responsibilities?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'planned' | 'ongoing' | 'completed';
  image?: string;
  imageAlt?: string;
  location?: string;
  completionDate?: string;
  budget?: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  description: string;
  location: string;
  image?: string;
  imageAlt?: string;
  visitorInfo?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  type?: 'image' | 'video';
  youtubeId?: string;
}

export interface DevelopmentCategory {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface OrganizationUnit {
  name: string;
  description?: string;
  children?: OrganizationUnit[];
}

export interface StrategicPriority {
  title: string;
  description: string;
}

export interface InstitutionalResponsibility {
  title: string;
  description: string;
}

export interface InvestmentOpportunity {
  sector: string;
  description: string;
  details?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  image?: string;
  imageAlt?: string;
  location?: string;
  rating?: number;
}

export interface PartnerOrSponsor {
  id: string;
  name: string;
  type: 'partner' | 'sponsor';
  logo?: string;
  website?: string;
  description?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  description?: string;
  thumbnail?: string;
}

export interface Tour360Item {
  id: string;
  title: string;
  youtubeId: string;
  description?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  link?: { label: string; href: string };
}

export interface DirectoryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  highlights?: string[];
  contact?: string;
  image?: string;
  imageAlt?: string;
}

export interface PublicServiceItem {
  id: string;
  title: string;
  department: string;
  description: string;
  location: string;
  hours?: string;
  requirements?: string[];
}

export interface SafetyContactItem {
  id: string;
  label: string;
  number: string;
  availability: string;
  description: string;
}