import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from './types';

type TabIconName = keyof typeof Ionicons.glyphMap;

export const MAIN_TAB_LABELS: Record<keyof MainTabParamList, string> = {
  Home: 'Home',
  Plugins: 'Plugins',
  Services: 'Services',
  ScheduleDemo: 'Demo',
  Profile: 'Profile',
};

export function getTabIcon(routeName: keyof MainTabParamList, focused: boolean): TabIconName {
  const icons: Record<keyof MainTabParamList, { active: TabIconName; inactive: TabIconName }> = {
    Home: { active: 'home', inactive: 'home-outline' },
    Plugins: { active: 'grid', inactive: 'grid-outline' },
    Services: { active: 'briefcase', inactive: 'briefcase-outline' },
    ScheduleDemo: { active: 'calendar', inactive: 'calendar-outline' },
    Profile: { active: 'person', inactive: 'person-outline' },
  };

  return focused ? icons[routeName].active : icons[routeName].inactive;
}
