import { Ionicons } from '@expo/vector-icons';

/** Floating icon on plugin cards — matched to mba-link.com */
export const PLUGIN_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'adaptive-scheduler': 'calendar-outline',
  'after-school-care': 'school-outline',
  'alert-creator': 'notifications-outline',
  'attendance-monitor': 'people-outline',
  'auto-tardy': 'time-outline',
  behavior: 'pulse-outline',
  cafe: 'cafe-outline',
  'data-encryption': 'lock-closed-outline',
  'device-manager-plus': 'phone-portrait-outline',
  fees: 'cash-outline',
  'incident-creator': 'bar-chart-outline',
  'log-migration': 'document-text-outline',
  'report-creator': 'document-outline',
  'student-schedule-creator': 'calendar-outline',
};

/** Website copy from mba-link.com screenshots */
export const WEBSITE_PLUGIN_COPY: Record<string, string> = {
  'adaptive-scheduler':
    'Build a schedule for Flex Periods to accommodate your remediation and enrichment offerings.',
  'after-school-care': 'Effortlessly manage after school care',
  'alert-creator': 'Eliminate the need to create and maintain your own alerts',
  'attendance-monitor':
    'Engage and alert administration of attendance patterns, and parents can easily update attendance',
  'auto-tardy': 'Speed up check-ins, print passes, and track tardies automatically',
  behavior: 'Easily spot trends and send notifications to respond to behavior',
  cafe: 'Food Service Directors and lunchroom cashiers have access to streamlined cafeteria tools',
  'data-encryption': 'Keep student data protected where it lives: inside PowerSchool',
  'device-manager-plus':
    'Easily create, track and manage student and staff devices from district or by school.',
  fees: 'Eliminate managing transactions in DDA and solve the mystery of SOY balances.',
  'incident-creator': 'Develop insights on incident management data and student data.',
  'log-migration': 'Migrate historical data with confidence and minimal disruption.',
  'report-creator': 'Streamline and customize report cards and much more.',
};

/** Display order matching website grid */
export const WEBSITE_PLUGIN_ORDER = [
  'adaptive-scheduler',
  'after-school-care',
  'alert-creator',
  'attendance-monitor',
  'auto-tardy',
  'behavior',
  'cafe',
  'data-encryption',
  'device-manager-plus',
  'fees',
  'incident-creator',
  'log-migration',
  'report-creator',
];
