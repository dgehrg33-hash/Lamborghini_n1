export type VehicleCategory = 'V12 Hybrid' | 'Track Series' | 'Open Cockpit';

export interface VehicleMetric {
  label: string;
  value: string;
  unit: string;
}

export interface TechnicalSpecGroup {
  category: string;
  items: { label: string; value: string }[];
}

export interface VehicleModelSpec {
  slug: string;
  name: string;
  subtitle: string;
  category: VehicleCategory;
  year: string;
  powertrain: string;
  horsepower: string;
  acceleration: string;
  topSpeed: string;
  dryWeight: string;
  basePrice: string;
  shortDescription: string;
  overview: string;
  designStory: string;
  heroImage: string;
  galleryImages: string[];
  accentColor: string;
  telemetry: VehicleMetric[];
  specs: TechnicalSpecGroup[];
}

export interface StoryChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  scrollStart: number;
  scrollEnd: number;
}

export interface NewsArticle {
  id: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
}

export type CameraPresetId = 'hero' | 'profile' | 'rear' | 'engine';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  azimuth: number;
  elevation: number;
  distance: number;
  targetY: number;
}

export interface PaintFinish {
  id: string;
  name: string;
  code: string;
  hex: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
}

export interface ContactSubmissionInput {
  fullName: string;
  email: string;
  phone?: string;
  preferredModel: string;
  enquiryType: 'Private Commission' | 'Atelier Viewing' | 'Track Experience' | 'Press & Media';
  region: string;
  message: string;
  website?: string; // Honeypot field for spam protection
}

export interface ContactApiResponse {
  success: boolean;
  referenceId?: string;
  timestamp?: string;
  persistedTo?: 'memory' | 'supabase';
  message: string;
  errors?: Record<string, string>;
}
