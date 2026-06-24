import { Testimonial, TestimonialCategory } from '../types';

export const TESTIMONIAL_CATEGORIES: Array<{
  id: TestimonialCategory;
  label: string;
  buttonLabel: string;
  icon: 'extension-puzzle-outline' | 'school-outline' | 'thumbs-up-outline';
}> = [
  { id: 'plugin', label: 'Plugin', buttonLabel: 'Plugin testimonials', icon: 'extension-puzzle-outline' },
  { id: 'academy', label: 'MBA Academy', buttonLabel: 'MBA Academy testimonials', icon: 'school-outline' },
  { id: 'support', label: 'Support', buttonLabel: 'Support testimonials', icon: 'thumbs-up-outline' },
];

/** Website copy from mba-link.com/testimonials */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'romy',
    category: 'plugin',
    initials: 'RB',
    author: 'Romy Backus',
    role: 'PowerSchool Administrator',
    quote:
      'When we needed a customized report for a unique state requirement, Report Creator delivered exactly what we needed — quickly and without custom code.',
    highlights: ['Report Creator'],
    rating: 5,
  },
  {
    id: 'theo',
    category: 'academy',
    initials: 'TS',
    author: 'Theo T. Smith',
    role: 'District Technology Lead',
    quote:
      "MBA's trainings have been invaluable. Our team is more confident and efficient with PowerSchool than ever before.",
    rating: 5,
  },
  {
    id: 'patricia',
    category: 'support',
    initials: 'PC',
    author: 'Patricia Clarke',
    role: 'Director of Student Services',
    quote:
      'I want to thank MBA for the wonderful support. Whenever we have a question, the team is there with answers we can trust.',
    rating: 5,
  },
  {
    id: 'kahrs',
    category: 'plugin',
    initials: 'MK',
    author: 'Michael A. Kahrs',
    role: 'Director of Student Information',
    district: 'K-12 District',
    quote:
      'Report Creator and Alert Creator have transformed how our district handles reporting and parent communications. We save hours every week.',
    highlights: ['Report Creator', 'Alert Creator'],
    rating: 5,
  },
  {
    id: 'sarah',
    category: 'plugin',
    initials: 'SJ',
    author: 'Sarah Johnson',
    role: 'Director of Technology',
    district: 'Metro Unified SD',
    quote:
      'Adaptive Scheduler changed how we build flex periods. What used to take weeks of manual work now takes days.',
    highlights: ['Adaptive Scheduler'],
    rating: 5,
  },
  {
    id: 'david',
    category: 'plugin',
    initials: 'DT',
    author: 'David Thompson',
    role: 'Data Analyst',
    district: 'Prairie State SD',
    quote:
      'Report Creator alone saved us hundreds of hours in custom report development. The ROI was immediate.',
    highlights: ['Report Creator'],
    rating: 5,
  },
];

export function getFeaturedByCategory(category: TestimonialCategory): Testimonial | undefined {
  return TESTIMONIALS.find((t) => t.category === category);
}

export function getTestimonialsByCategory(category: TestimonialCategory): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.category === category);
}
