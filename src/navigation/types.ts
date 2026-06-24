import { NavigatorScreenParams } from '@react-navigation/native';
import { TestimonialCategory } from '../types';

export type ProfileStackParamList = {
  ProfileMain: undefined;
  SavedPlugins: undefined;
  DemoRequests: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Plugins: undefined;
  Services: undefined;
  ScheduleDemo: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList> | undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  PluginDetail: { pluginId: string };
  Testimonials: { category?: TestimonialCategory } | undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
