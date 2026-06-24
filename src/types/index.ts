export type PluginCategory =
  | 'Scheduling'
  | 'Attendance'
  | 'Student Management'
  | 'Reporting'
  | 'Security'
  | 'Cafeteria'
  | 'Financial'
  | 'Behavior';

export interface Plugin {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: PluginCategory;
  isFree: boolean;
  features: string[];
}

export type TestimonialCategory = 'plugin' | 'academy' | 'support';

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  district?: string;
  rating?: number;
  category: TestimonialCategory;
  initials: string;
  highlights?: string[];
}
