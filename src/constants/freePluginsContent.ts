import { Ionicons } from '@expo/vector-icons';

/** Display order from mba-link.com/free-plugins */
export const FREE_PLUGIN_ORDER = [
  'ada-adm-audit',
  'ada-adm-by-student',
  'customization-reference',
  'grades-audit-report',
  'enrollment-summary',
  'eoy-validation-report',
  'soy-validation-report',
  'teacher-email',
  'scheduling-resources',
  'data-reference-resource',
  'p-ebt-attendance-report',
] as const;

export const FREE_PLUGIN_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'ada-adm-audit': 'shield-checkmark-outline',
  'ada-adm-by-student': 'person-outline',
  'customization-reference': 'options-outline',
  'grades-audit-report': 'bar-chart-outline',
  'enrollment-summary': 'people-outline',
  'eoy-validation-report': 'document-text-outline',
  'soy-validation-report': 'calendar-outline',
  'teacher-email': 'mail-outline',
  'scheduling-resources': 'time-outline',
  'data-reference-resource': 'library-outline',
  'p-ebt-attendance-report': 'restaurant-outline',
};

/** Website copy from free plugins page */
export const FREE_PLUGIN_COPY: Record<string, string> = {
  'ada-adm-audit': 'Identify attendance configuration problems',
  'ada-adm-by-student': 'Get details about grades or attendance for an individual student',
  'customization-reference': 'Customize PowerSchool to match your needs',
  'grades-audit-report': 'Audit grade data for accuracy and completeness',
  'enrollment-summary': 'Quick enrollment statistics and summaries',
  'eoy-validation-report': 'Validate end-of-year data before state submissions',
  'soy-validation-report': 'Validate start-of-year data for a clean school year',
  'teacher-email': 'Bulk email tool for teacher communications',
  'scheduling-resources': 'Free scheduling tools and reference materials',
  'data-reference-resource': 'Data dictionary and reference resources',
  'p-ebt-attendance-report': 'P-EBT eligibility attendance reporting',
};

export const FREE_PLUGIN_DISPLAY_NAMES: Record<string, string> = {
  'ada-adm-by-student': 'By Student',
  'customization-reference': 'Customization',
};
