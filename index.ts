import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { registerRootComponent } from 'expo';
import { Sentry, initSentry } from './src/config/sentry';
import App from './App';

initSentry();

registerRootComponent(Sentry.wrap(App));
