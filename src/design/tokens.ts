/** Website screenshot accents (mba-link.com) */
export const colors = {
  primary: '#0F4C81',
  primaryLight: '#1A6BB5',
  secondary: '#2E86DE',
  background: '#F8FAFC',
  backgroundAlt: '#EEF4FA',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  error: '#EF4444',
  success: '#22C55E',
  /** Screenshot: Talk to an Expert CTA */
  accentPink: '#E8567A',
  /** Screenshot: Go 1:1 banner background */
  accentPeach: '#FFD4A8',
  accentPeachDark: '#FFC078',
  /** Screenshot: hero yellow shape */
  accentYellow: '#F5C842',
  /** Screenshot: Beyond Plugins accent */
  accentGreen: '#5A8F4A',
  /** BASSIST promo banner */
  bassistDark: '#1E293B',
  bassistMid: '#334155',
  /** Button blue from plugin cards */
  buttonBlue: '#5B9BD5',
} as const;

export const gradients = {
  primary: ['#0F4C81', '#1A6BB5'] as const,
  hero: ['#0F4C81', '#2E86DE'] as const,
  heroSoft: ['#EEF4FA', '#F8FAFC', '#FFFFFF'] as const,
  peach: ['#FFD4A8', '#FFC078'] as const,
  dark: ['#1E293B', '#334155'] as const,
  accent: ['#E8567A', '#FF8FA3'] as const,
  cardShine: ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0)'] as const,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const shadows = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: '#0F4C81',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
  },
  card: {
    shadowColor: '#0F4C81',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  tabBar: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34, letterSpacing: -0.3 },
  h2: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28, letterSpacing: -0.2 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  section: { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodySm: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  label: { fontSize: 12, fontWeight: '600' as const, lineHeight: 16 },
  overline: { fontSize: 11, fontWeight: '600' as const, lineHeight: 14, letterSpacing: 0.8 },
} as const;
