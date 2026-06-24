export const DEMO_EXPERTS = [
  { id: 'chip', name: 'Chip Kling', role: 'Solutions Specialist', initials: 'CK', accent: '#2E86DE' },
  { id: 'raelyn', name: 'Raelyn Wallock', role: 'Client Success', initials: 'RW', accent: '#0F4C81' },
  { id: 'dj', name: 'DJ Coons', role: 'Demo Expert', initials: 'DJ', accent: '#E8567A' },
  { id: 'dan', name: 'Dan Yenchar', role: 'PowerSchool Advisor', initials: 'DY', accent: '#5A8F4A' },
  { id: 'marvin', name: 'Marvin Viegas', role: 'Implementation Lead', initials: 'MV', accent: '#7C3AED' },
] as const;

export const IMPLEMENTATION_TIMELINES = [
  { id: '3mo', label: 'In the next 3 months' },
  { id: '3-6mo', label: '3–6 months' },
  { id: '6-9mo', label: '6–9 months' },
  { id: 'exploring', label: 'Just exploring right now' },
] as const;

export const DEMO_STEPS = ['About you', 'Your needs', 'Review'] as const;
