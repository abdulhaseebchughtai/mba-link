# MBA Link — Architecture Documentation

## Overview

MBA Link is a premium SaaS mobile application for PowerSchool plugin discovery, professional services, demo scheduling, and district support. Built with a modular architecture optimized for scalability and interview presentation.

> **Export version:** Text-only diagrams for markdowntorichtext.com, Word, and Google Docs. For visual diagrams, open `ARCHITECTURE.md` on GitHub or view PNGs in `docs/diagrams/`.

## Implementation Status

| Area | Status | Notes |
|------|--------|-------|
| Bottom tab navigation (5 tabs) | Built | Home, Plugins, Services, Schedule Demo, Profile |
| Root modals | Built | PluginDetail, Testimonials |
| Profile stack | Built | ProfileMain, SavedPlugins, DemoRequests, Settings |
| Demo wizard | Built | 3-step flow (About you, Your needs, Review) |
| Sentry monitoring | Built | mba-link-mobile — errors, session replay, EAS source maps |
| EAS production builds | Built | .eas/workflows/create-production-builds.yml |
| Premium UI design system | Built | Gradients, floating tab bar, EmptyState, elevated cards |
| Auth flow (6 screens) | Planned | Splash, Onboarding, Login, Register, Password reset |
| Admin panel (8 screens) | Planned | Dashboard, Users, Plugins, Services, etc. |
| Service Detail / Contact modals | Planned | — |
| Axios API layer | Planned | Currently uses React Query + mock data |

---

## Screen List

### Implemented (12 screens)

| Screen | Route | Description |
|--------|-------|-------------|
| Home Dashboard | Main/Home | Hero, featured plugins, quick actions, testimonials |
| Plugin Catalog | Main/Plugins | Paid + free plugins with filters |
| Plugin Detail | PluginDetail/:pluginId | Modal — features, pricing, save |
| Services List | Main/Services | Professional services catalog |
| Demo Wizard (3 steps) | Main/ScheduleDemo | Contact, Needs, Review, Success |
| Testimonials | Testimonials | Modal — category testimonials |
| Profile Home | Main/Profile/ProfileMain | Account summary, navigation links |
| Saved Plugins | Main/Profile/SavedPlugins | Bookmarked plugins |
| Demo Requests | Main/Profile/DemoRequests | Submitted demo history |
| Settings | Main/Profile/Settings | App preferences |

### Planned — Authentication (6)

| Screen | Route | Description |
|--------|-------|-------------|
| Splash | Auth/Splash | Branded animated splash |
| Onboarding | Auth/Onboarding | 3-slide feature carousel |
| Login | Auth/Login | Email/password sign in |
| Register | Auth/Register | Account creation |
| Forgot Password | Auth/ForgotPassword | Email reset flow |
| Reset Password | Auth/ResetPassword | New password entry |

### Planned — Additional Main App

| Screen | Route | Description |
|--------|-------|-------------|
| Service Detail | ServiceDetail/:id | Modal |
| Contact Form | Contact | Modal |
| Scheduled Demos | Main/Profile/ScheduledDemos | Profile sub-screen |
| Support Tickets | Main/Profile/SupportTickets | Profile sub-screen |
| Notifications | Main/Profile/Notifications | Profile sub-screen |
| Help Center | Main/Profile/HelpCenter | Profile sub-screen |

### Planned — Admin Panel (8)

| Screen | Route |
|--------|-------|
| Dashboard | Admin/AdminDashboard |
| Users | Admin/AdminUsers |
| Plugins | Admin/AdminPlugins |
| Services | Admin/AdminServices |
| Demo Requests | Admin/AdminDemoRequests |
| Support Tickets | Admin/AdminTickets |
| Analytics | Admin/AdminAnalytics |
| Settings | Admin/AdminSettings |

---

## Screen Map

```
RootNavigator (Stack)
|
+-- MainNavigator (Bottom Tabs)
|   +-- Home  --------------------> PluginDetail (modal)
|   |                         \-> Testimonials (modal)
|   +-- Plugins  ---------------> PluginDetail (modal)
|   +-- Services
|   +-- ScheduleDemo
|   +-- ProfileNavigator (Stack)
|       +-- ProfileMain
|       +-- SavedPlugins
|       +-- DemoRequests
|       +-- Settings
|
+-- PluginDetail (modal)
+-- Testimonials (modal)

[Planned]
AuthNavigator: Splash -> Onboarding -> Login/Register -> Forgot/Reset Password
Modals: ServiceDetail, Contact
AdminNavigator: 8 admin screens
```

---

## User Flow Diagrams

### Authentication Flow (Planned)

```
Splash Screen
    |
    v
Onboarding Carousel
    |
    +-- Sign In -----> Login ----+-- Success -----> Main App
    |                            +-- Guest --------> Main App
    +-- Sign Up -----> Register -- Success --------> Main App
    +-- Skip ---------> Login
    |
    Login -- Forgot Password -- Email Sent -- Reset Password -- Success --> Login
```

### Plugin Discovery Flow

```
Home
 +-- Featured Carousel --------> Plugin Detail
 +-- Quick Action: Browse -----> Plugin Catalog --> Search/Filter --> Plugin Detail
                                           |
Plugin Detail -- Save Plugin
              -- Request Pricing --> Contact Form
              -- Schedule Demo ----> Demo Wizard
```

### Demo Scheduling Flow (Current — 3 Steps)

```
Schedule Demo Tab
    |
    v
Step 1: About You
    |
    v
Step 2: Your Needs
    |
    v
Step 3: Review
    |
    v
Submit --> Success Screen --> Profile > Demo Requests
```

### Admin Flow (Planned)

```
Profile --> Admin Panel
              +-- Dashboard Stats
              +-- Users Management
              +-- Plugin Management
              +-- Demo Requests
              +-- Support Tickets
              +-- Analytics
```

---

## Navigation Architecture

### Current Implementation

Floating pill tab bar with iOS blur (`MainNavigator`). Modals: `PluginDetail` (bottom sheet), `Testimonials` (right slide).

```
RootNavigator (Native Stack)
|
+-- MainNavigator (Bottom Tabs — floating pill + blur)
|   +-- HomeScreen
|   +-- PluginsScreen
|   +-- ServicesScreen
|   +-- ScheduleDemoScreen
|   +-- ProfileNavigator (Stack)
|       +-- ProfileScreen
|       +-- SavedPluginsScreen
|       +-- DemoRequestsScreen
|       +-- SettingsScreen
|
+-- PluginDetail (modal, slide_from_bottom)
+-- Testimonials (modal, slide_from_right)
```

### Target Architecture (Full App)

```
RootNavigator (Stack)
|
+-- AuthNavigator [unauthenticated]
|   +-- Splash -> Onboarding -> Login/Register
|   +-- ForgotPassword -> ResetPassword
|
+-- MainNavigator [authenticated/guest]
    +-- Home, Plugins, Services, ScheduleDemo (tabs)
    +-- ProfileNavigator (Stack)
    |   +-- ProfileMain, SavedPlugins, ScheduledDemos
    |   +-- SupportTickets, Notifications, Settings, HelpCenter
    +-- PluginDetail, ServiceDetail, Contact (modals)
    +-- AdminNavigator (Stack) — 8 admin screens
```

---

## App Bootstrap

```
index.ts
    |
    +-- initSentry()  (src/config/sentry.ts)
    +-- registerRootComponent(Sentry.wrap(App))
    |
    v
App.tsx
    |
    v
AppProviders
    +-- GestureHandlerRootView
    +-- SafeAreaProvider
    +-- QueryClientProvider
    +-- AppErrorBoundary
    +-- StatusBar
    |
    v
RootNavigator
```

Sentry uses `EXPO_PUBLIC_SENTRY_DSN`. Production builds upload source maps via the `@sentry/react-native/expo` plugin and EAS `SENTRY_AUTH_TOKEN`.

---

## Monitoring & Builds

| Concern | Location | Notes |
|---------|----------|-------|
| Error tracking | src/config/sentry.ts | Project: abdulhaseebchughtai/mba-link-mobile |
| Source maps | app.json, metro.config.js | SENTRY_AUTH_TOKEN on EAS |
| Production builds | .eas/workflows/create-production-builds.yml | Android + iOS |

---

## Component Hierarchy

```
App.tsx
  └── AppProviders
        └── RootNavigator -> Screens
              └── ScreenContainer
                    ├── AppHeader
                    ├── AppCard / PluginCard
                    └── AppButton / AppInput

Feature components (used by screens):
  components/core       ScreenContainer, AppHeader, AppButton, AppCard, PluginCard, EmptyState, ExpertButton
  components/mobile     MobileHeroCard, MobileQuickActions, TestimonialsSection, MobilePluginRow
  components/demo       DemoFormContent, DemoContactStep, DemoNeedsStep, DemoReviewStep
  components/plugin-detail   PluginDetailHero, PluginFeatureList
```

**Screen pattern:** each screen is a thin container; UI lives in feature components; logic lives in hooks (e.g. `useScheduleDemoForm`, `usePlugins`).

Styling: React Native StyleSheet + `src/design/tokens.ts` (gradients via expo-linear-gradient).

---

## State and Data Flow

```
Screens                    Hooks / Stores              Data
--------                   --------------              ----
HomeScreen          -->    usePlugins / useFeaturedPlugins  -->  data/mockData.ts
PluginsScreen       -->    usePlugins, useFreePlugins       -->  data/plugins/*
PluginDetailScreen  -->    usePlugin, savedPluginsStore     -->  AsyncStorage
ScheduleDemoScreen  -->    demoRequestStore                 -->  AsyncStorage
```

| Store / Hook | Purpose | Persistence |
|--------------|---------|-------------|
| savedPluginsStore | Saved plugin IDs | AsyncStorage |
| demoRequestStore | Wizard draft + submitted requests | AsyncStorage (requests only) |
| usePlugins / useFreePlugins | Plugin catalog data | React Query cache (mock) |
| authStore (planned) | User session, onboarding | AsyncStorage |
| themeStore (planned) | Light/dark mode | AsyncStorage |

---

## API Service Layer

### Current (Mock)

```
hooks/usePlugins.ts, useFreePlugins.ts
            |
            v
data/mockData.ts, data/plugins/*
            |
            v
React Query Cache
```

### Target (Production)

```
EXPO_PUBLIC_API_URL
            |
            v
api.ts (Axios + interceptors)
            |
            +-- authService.ts
            +-- pluginService.ts
            +-- serviceService.ts
            +-- demoService.ts
            +-- contactService.ts
            +-- adminService.ts
```

All target services include mock implementations for offline demo. Connect to `EXPO_PUBLIC_API_URL` for production.

---

## Project Structure

```
mba-link-app/
├── App.tsx, index.ts, global.css
├── .eas/workflows/        production build workflow
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ARCHITECTURE.export.md
│   ├── scripts/embed-diagrams.mjs
│   └── diagrams/          (.mmd source + .png images)
└── src/
    ├── navigation/        navigators, types, tabConfig
    ├── screens/           home, plugins, services, demo, profile, testimonials
    ├── components/        core, mobile, demo, plugin-detail
    ├── stores/            savedPluginsStore, demoRequestStore
    ├── hooks/             usePlugins, useScheduleDemoForm
    ├── design/            tokens (colors, gradients, shadows, typography)
    ├── data/              mockData, plugins/
    └── config/            sentry.ts
```

---

## Design System Components

| Component | Location | Purpose |
|-----------|----------|---------|
| AppButton | components/core | Gradient actions, haptics |
| AppInput | components/core | Form fields with focus states |
| AppCard | components/core | Elevated containers |
| PluginCard | components/core | Plugin list item |
| ScreenContainer | components/core | Gradient background + scroll |
| AppHeader | components/core | Branded screen header |
| EmptyState | components/core | Empty lists with CTA |
| ExpertButton | components/core | Animated header CTA |
| ChoiceChip | components/demo | Filter / selection pills |
| MobileHeroCard | components/mobile | Gradient home hero |

Design tokens in `src/design/tokens.ts`:

| Token | Value / notes |
|-------|----------------|
| Primary | #0F4C81 |
| Secondary | #2E86DE |
| Background | #F8FAFC (gradient via heroSoft) |
| Surface | #FFFFFF |
| Text | #0F172A |
| Gradients | primary, hero, peach, dark, accent |
| Radius | sm 8px to xxl 24px |
| Shadows | sm, md, lg, card, tabBar |

---

## Accessibility

- All interactive elements have accessibilityRole and accessibilityLabel
- Form fields linked to error messages via accessibilityRole="alert"
- Switch components for settings with visible labels
- Sufficient color contrast (WCAG AA) on primary palette
- Touch targets minimum 44pt via padding

---

## Dark Mode (Planned)

Toggle in Profile > Settings. Theme tokens in `src/design/tokens.ts` with dark variants planned. NativeWind classes will adapt via a useTheme hook.
