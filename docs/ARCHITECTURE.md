# MBA Link — Architecture Documentation

## Overview

MBA Link is a premium SaaS mobile application for PowerSchool plugin discovery, professional services, demo scheduling, and district support. Built with a modular architecture optimized for scalability and interview presentation.

> **Viewing diagrams:** Diagrams are embedded as images below so they render in any Markdown viewer (GitHub, VS Code, Word/Google Docs exporters). Source files live in [`docs/diagrams/`](./diagrams/) (`.mmd` + `.png`). Regenerate with:
> `for f in docs/diagrams/*.mmd; do npx @mermaid-js/mermaid-cli -i "$f" -o "${f%.mmd}.png" -b white -w 1200; done`

## Implementation Status

| Area | Status | Notes |
|------|--------|-------|
| Bottom tab navigation (5 tabs) | ✅ Built | Home, Plugins, Services, Schedule Demo, Profile |
| Root modals | ✅ Built | `PluginDetail`, `Testimonials` |
| Profile stack | ✅ Built | ProfileMain, SavedPlugins, DemoRequests, Settings |
| Demo wizard | ✅ Built | 3-step flow (About you → Your needs → Review) |
| Auth flow (6 screens) | 🔜 Planned | Splash, Onboarding, Login, Register, Password reset |
| Admin panel (8 screens) | 🔜 Planned | Dashboard, Users, Plugins, Services, etc. |
| Service Detail / Contact modals | 🔜 Planned | — |
| Axios API layer | 🔜 Planned | Currently uses React Query + mock data |

---

## Screen List

### Implemented (12 screens)

| Screen | Route | Description |
|--------|-------|-------------|
| Home Dashboard | `Main/Home` | Hero, featured plugins, quick actions, testimonials |
| Plugin Catalog | `Main/Plugins` | Paid + free plugins with filters |
| Plugin Detail | `PluginDetail/:pluginId` | Modal — features, pricing, save |
| Services List | `Main/Services` | Professional services catalog |
| Demo Wizard (3 steps) | `Main/ScheduleDemo` | Contact → Needs → Review → Success |
| Testimonials | `Testimonials` | Modal — category testimonials |
| Profile Home | `Main/Profile/ProfileMain` | Account summary, navigation links |
| Saved Plugins | `Main/Profile/SavedPlugins` | Bookmarked plugins |
| Demo Requests | `Main/Profile/DemoRequests` | Submitted demo history |
| Settings | `Main/Profile/Settings` | App preferences |

### Planned — Authentication (6)

| Screen | Route | Description |
|--------|-------|-------------|
| Splash | `Auth/Splash` | Branded animated splash |
| Onboarding | `Auth/Onboarding` | 3-slide feature carousel |
| Login | `Auth/Login` | Email/password sign in |
| Register | `Auth/Register` | Account creation |
| Forgot Password | `Auth/ForgotPassword` | Email reset flow |
| Reset Password | `Auth/ResetPassword` | New password entry |

### Planned — Additional Main App

| Screen | Route | Description |
|--------|-------|-------------|
| Service Detail | `ServiceDetail/:id` | Modal |
| Contact Form | `Contact` | Modal |
| Scheduled Demos | `Main/Profile/ScheduledDemos` | Profile sub-screen |
| Support Tickets | `Main/Profile/SupportTickets` | Profile sub-screen |
| Notifications | `Main/Profile/Notifications` | Profile sub-screen |
| Help Center | `Main/Profile/HelpCenter` | Profile sub-screen |

### Planned — Admin Panel (8)

| Screen | Route |
|--------|-------|
| Dashboard | `Admin/AdminDashboard` |
| Users | `Admin/AdminUsers` |
| Plugins | `Admin/AdminPlugins` |
| Services | `Admin/AdminServices` |
| Demo Requests | `Admin/AdminDemoRequests` |
| Support Tickets | `Admin/AdminTickets` |
| Analytics | `Admin/AdminAnalytics` |
| Settings | `Admin/AdminSettings` |

---

## Screen Map

![Screen Map — navigation structure showing RootNavigator, bottom tabs, profile stack, and planned auth/admin flows](./diagrams/screen-map.png)

---

## User Flow Diagrams

### Authentication Flow (Planned)

![Authentication flow — splash, onboarding, login/register, password reset](./diagrams/auth-flow.png)

### Plugin Discovery Flow

![Plugin discovery flow — home, catalog, search, detail, save, demo, contact](./diagrams/plugin-flow.png)

### Demo Scheduling Flow (Current — 3 Steps)

![Demo scheduling flow — 3-step wizard through success and demo requests](./diagrams/demo-flow.png)

### Admin Flow (Planned)

![Admin flow — profile to admin panel and management screens](./diagrams/admin-flow.png)

---

## Navigation Architecture

### Current Implementation

![Current navigation — RootNavigator, MainNavigator tabs, ProfileNavigator stack, modals](./diagrams/nav-current.png)

### Target Architecture (Full App)

![Target navigation — auth stack, main tabs, profile, modals, and admin navigator](./diagrams/nav-target.png)

---

## App Bootstrap

![App bootstrap — index.ts through AppProviders to RootNavigator](./diagrams/app-bootstrap.png)

Sentry initializes via `src/config/sentry.ts` and registers the navigation container for performance tracing.

---

## Component Hierarchy

![Component hierarchy — core, mobile, demo, and plugin-detail component groups](./diagrams/component-hierarchy.png)

**Screen pattern:** each screen is a thin container; UI lives in feature components; logic lives in hooks (e.g. `useScheduleDemoForm`, `usePlugins`).

---

## State & Data Flow

![State and data flow — React Query hooks, Zustand stores, mock data, AsyncStorage](./diagrams/state-data-flow.png)

| Store / Hook | Purpose | Persistence |
|--------------|---------|-------------|
| `savedPluginsStore` | Saved plugin IDs | AsyncStorage |
| `demoRequestStore` | Wizard draft + submitted requests | AsyncStorage (requests only) |
| `usePlugins` / `useFreePlugins` | Plugin catalog data | React Query cache (mock) |
| `authStore` *(planned)* | User session, onboarding | AsyncStorage |
| `themeStore` *(planned)* | Light/dark mode | AsyncStorage |

---

## API Service Layer

### Current (Mock)

![Current API layer — React Query hooks reading mock data](./diagrams/api-mock.png)

### Target (Production)

![Target API layer — Axios services connected to EXPO_PUBLIC_API_URL](./diagrams/api-target.png)

All target services include mock implementations for offline demo. Connect to `EXPO_PUBLIC_API_URL` for production.

---

## Project Structure

![Project structure — mba-link-app src folder layout](./diagrams/project-structure.png)

---

## Design System Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `AppButton` | `components/core` | Primary actions |
| `AppInput` | `components/core` | Form fields |
| `AppCard` | `components/core` | Content containers |
| `PluginCard` | `components/core` | Plugin list item |
| `ScreenContainer` | `components/core` | Safe area + scroll wrapper |
| `AppHeader` | `components/core` | Branded screen header |
| `ChoiceChip` | `components/demo` | Filter / selection pills |
| `MobileHeroCard` | `components/mobile` | Home hero section |

Design tokens live in `src/design/tokens.ts`:

| Token | Value |
|-------|-------|
| Primary | `#0F4C81` |
| Secondary | `#2E86DE` |
| Background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Text | `#0F172A` |

---

## Accessibility

- All interactive elements have `accessibilityRole` and `accessibilityLabel`
- Form fields linked to error messages via `accessibilityRole="alert"`
- Switch components for settings with visible labels
- Sufficient color contrast (WCAG AA) on primary palette
- Touch targets minimum 44pt via padding

---

## Dark Mode (Planned)

Toggle in Profile → Settings. Theme tokens in `src/design/tokens.ts` with dark variants planned. NativeWind classes will adapt via a `useTheme` hook.
