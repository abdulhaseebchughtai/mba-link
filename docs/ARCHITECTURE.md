# MBA Link — Architecture Documentation

## Overview

MBA Link is a premium SaaS mobile application for PowerSchool plugin discovery, professional services, demo scheduling, and district support. Built with a modular architecture optimized for scalability and interview presentation.

> **Viewing diagrams**
> - **markdowntorichtext.com / Word / Google Docs:** copy the full contents of [`ARCHITECTURE.export.md`](./ARCHITECTURE.export.md) — text-based diagrams, no images required.
> - **GitHub / VS Code:** this file uses hosted [mermaid.ink](https://mermaid.ink) image URLs. PNG sources in [`docs/diagrams/`](./diagrams/).

## Implementation Status

| Area | Status | Notes |
|------|--------|-------|
| Bottom tab navigation (5 tabs) | ✅ Built | Home, Plugins, Services, Schedule Demo, Profile |
| Root modals | ✅ Built | `PluginDetail`, `Testimonials` |
| Profile stack | ✅ Built | ProfileMain, SavedPlugins, DemoRequests, Settings |
| Demo wizard | ✅ Built | 3-step flow (About you → Your needs → Review) |
| Sentry monitoring | ✅ Built | `mba-link-mobile` — errors, session replay, EAS source maps |
| EAS production builds | ✅ Built | `.eas/workflows/create-production-builds.yml` |
| Premium UI design system | ✅ Built | Gradients, floating tab bar, `EmptyState`, elevated cards |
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

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

---

## User Flow Diagrams

### Authentication Flow (Planned)

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

### Plugin Discovery Flow

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

### Demo Scheduling Flow (Current — 3 Steps)

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

### Admin Flow (Planned)

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

---

## Navigation Architecture

### Current Implementation

Floating pill tab bar with iOS blur (`MainNavigator`). Modals: `PluginDetail` (bottom sheet), `Testimonials` (right slide).

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

### Target Architecture (Full App)

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

---

## App Bootstrap

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

Sentry initializes in `index.ts` via `src/config/sentry.ts` (DSN from `EXPO_PUBLIC_SENTRY_DSN`). The navigation container registers for performance tracing. Production builds upload source maps through the `@sentry/react-native/expo` plugin and EAS secrets.

---

## Monitoring & Builds

| Concern | Location | Notes |
|---------|----------|-------|
| Error tracking | `src/config/sentry.ts` | Project: `abdulhaseebchughtai/mba-link-mobile` |
| Source maps | `app.json` Sentry plugin, `metro.config.js` | Requires `SENTRY_AUTH_TOKEN` on EAS |
| Production builds | `.eas/workflows/create-production-builds.yml` | Android + iOS via EAS Build |

---

## Component Hierarchy

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

**Screen pattern:** each screen is a thin container; UI lives in feature components; logic lives in hooks (e.g. `useScheduleDemoForm`, `usePlugins`).

---

## State & Data Flow

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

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

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

### Target (Production)

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

All target services include mock implementations for offline demo. Connect to `EXPO_PUBLIC_API_URL` for production.

---

## Project Structure

![Project structure — mba-link-app src folder layout](https://mermaid.ink/img/Zmxvd2NoYXJ0IFRCCiAgICBSb290WyJtYmEtbGluay1hcHAvIl0KICAgIFJvb3QgLS0+IEVudHJ5WyJBcHAudHN4IC0gaW5kZXgudHMgLSBnbG9iYWwuY3NzIl0KICAgIFJvb3QgLS0+IERvY3NbImRvY3MvQVJDSElURUNUVVJFLm1kIl0KICAgIFJvb3QgLS0+IFNyY1sic3JjLyJdCiAgICBzdWJncmFwaCBTcmNUcmVlWyJzcmMvIl0KICAgICAgICBOYXZbIm5hdmlnYXRpb24vIl0KICAgICAgICBTY3JlZW5zWyJzY3JlZW5zLyJdCiAgICAgICAgQ29tcFsiY29tcG9uZW50cy8iXQogICAgICAgIFN0b3Jlc1sic3RvcmVzLyJdCiAgICAgICAgSG9va3NbImhvb2tzLyJdCiAgICAgICAgRGVzaWduWyJkZXNpZ24vIl0KICAgICAgICBEYXRhWyJkYXRhLyJdCiAgICAgICAgQ29uZmlnWyJjb25maWcvIl0KICAgIGVuZAogICAgU3JjIC0tPiBOYXYKICAgIFNyYyAtLT4gU2NyZWVucwogICAgU3JjIC0tPiBDb21wCiAgICBTcmMgLS0+IFN0b3JlcwogICAgU3JjIC0tPiBIb29rcwogICAgU3JjIC0tPiBEZXNpZ24KICAgIFNyYyAtLT4gRGF0YQogICAgU3JjIC0tPiBDb25maWcK)

---

## Design System Components

Styling uses React Native `StyleSheet` with tokens from `src/design/tokens.ts` (`expo-linear-gradient` for hero surfaces and buttons). No NativeWind classes in components.

| Component | Location | Purpose |
|-----------|----------|---------|
| `AppButton` | `components/core` | Gradient primary/secondary actions, haptics |
| `AppInput` | `components/core` | Form fields with focus states |
| `AppCard` | `components/core` | Elevated content containers |
| `PluginCard` | `components/core` | Plugin list / carousel item |
| `ScreenContainer` | `components/core` | Gradient background + safe area scroll |
| `AppHeader` | `components/core` | Branded / back navigation header |
| `EmptyState` | `components/core` | Empty lists with icon + CTA |
| `ExpertButton` | `components/core` | Animated header CTA |
| `ChoiceChip` | `components/demo` | Filter / selection pills |
| `MobileHeroCard` | `components/mobile` | Gradient home hero |

Design tokens live in `src/design/tokens.ts`:

| Token | Value / notes |
|-------|----------------|
| Primary | `#0F4C81` |
| Secondary | `#2E86DE` |
| Background | `#F8FAFC` (soft gradient via `gradients.heroSoft`) |
| Surface | `#FFFFFF` |
| Text | `#0F172A` |
| Gradients | `primary`, `hero`, `peach`, `dark`, `accent` |
| Radius | `sm` 8px → `xxl` 24px |
| Shadows | `sm`, `md`, `lg`, `card`, `tabBar` |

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
