# MBA Link Mobile App

Enterprise-grade React Native mobile application for MBA Plugins — enhancing the Power of PowerSchool.

## Tech Stack

- **React Native** + **Expo** (SDK 56)
- **TypeScript**
- **React Navigation** (Stack + Bottom Tabs)
- **Zustand** (state management)
- **React Query** (server state)
- **NativeWind** (Tailwind CSS)
- **React Native Reanimated** (animations)
- **React Hook Form** (forms)
- **Axios** (API layer)

## Quick Start

```bash
cd mba-link-app
npm install
./start.sh            # iOS Simulator only (default)
./start.sh ios        # same as default
./start.sh all        # iOS Simulator + QR + DevTools
./start.sh android    # Android Emulator only (optional)
./start.sh web        # Browser only
./stop.sh           # Stop everything
```

Or via npm:

```bash
npm run start:all
npm run stop
```

### Demo Login

Use any email + password (6+ chars) to sign in. Or tap **Continue as guest** on the login screen.

### Expo Go compatibility

This app runs in **Expo Go SDK 56**. Native module versions must match Expo Go — use `npx expo install <package>` if you add dependencies. If you see a Reanimated/Worklets crash, run:

```bash
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler @react-native-async-storage/async-storage
./stop.sh && ./start.sh all
```

## Project Structure

```
mba-link-app/
├── App.tsx                    # App entry point
├── global.css                 # NativeWind styles
├── tailwind.config.js         # Design tokens
├── docs/                      # Architecture documentation
└── src/
    ├── providers/               # App providers (QueryClient, SafeArea)
    ├── navigation/            # Navigators & types
    ├── screens/               # All screen components
    │   ├── auth/              # Splash, Onboarding, Login, Register
    │   ├── home/              # Home dashboard
    │   ├── plugins/           # Plugin catalog & details
    │   ├── services/          # Professional services
    │   ├── demo/              # Schedule demo wizard
    │   ├── contact/           # Contact form
    │   ├── profile/           # User profile & settings
    │   └── admin/             # Admin panel screens
    ├── components/
    │   ├── ui/                # Design system components
    │   ├── cards/             # Reusable card components
    │   └── demo/              # Demo wizard components
    ├── stores/                # Zustand stores
    ├── services/              # API service layer
    ├── hooks/                 # Custom React hooks
    ├── types/                 # TypeScript definitions
    ├── constants/             # App constants
    ├── data/                  # Mock data
    └── theme/                 # Design tokens
```

## Features

- Full authentication flow (splash, onboarding, login, register, password reset)
- Home dashboard with hero, featured plugins, stats, events, testimonials
- Plugin catalog with search, filters, and 27 plugins (paid + free)
- Professional services module
- 6-step demo scheduling wizard with calendar & time slots
- Contact support form
- Profile with saved plugins, demos, tickets, notifications, settings
- Admin panel (dashboard, users, plugins, services, demos, tickets, analytics)
- Dark mode support
- Loading, empty, error, and success states
- Skeleton loaders and Reanimated transitions

## Design System

| Token | Value |
|-------|-------|
| Primary | `#0F4C81` |
| Secondary | `#2E86DE` |
| Background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Text | `#0F172A` |

See `docs/ARCHITECTURE.md` for full documentation.
