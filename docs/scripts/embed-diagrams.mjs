#!/usr/bin/env node
/**
 * Regenerates mermaid.ink image URLs in ARCHITECTURE.md.
 * ARCHITECTURE.export.md is maintained separately (text diagrams for paste tools).
 *
 * Usage: node docs/scripts/embed-diagrams.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const docsDir = join(__dirname, '..');
const diagramsDir = join(docsDir, 'diagrams');
const mdPath = join(docsDir, 'ARCHITECTURE.md');

const DIAGRAMS = [
  { stem: 'screen-map', alt: 'Screen Map — navigation structure showing RootNavigator, bottom tabs, profile stack, and planned auth/admin flows' },
  { stem: 'auth-flow', alt: 'Authentication flow — splash, onboarding, login/register, password reset' },
  { stem: 'plugin-flow', alt: 'Plugin discovery flow — home, catalog, search, detail, save, demo, contact' },
  { stem: 'demo-flow', alt: 'Demo scheduling flow — 3-step wizard through success and demo requests' },
  { stem: 'admin-flow', alt: 'Admin flow — profile to admin panel and management screens' },
  { stem: 'nav-current', alt: 'Current navigation — RootNavigator, MainNavigator tabs, ProfileNavigator stack, modals' },
  { stem: 'nav-target', alt: 'Target navigation — auth stack, main tabs, profile, modals, and admin navigator' },
  { stem: 'app-bootstrap', alt: 'App bootstrap — index.ts through AppProviders to RootNavigator' },
  { stem: 'component-hierarchy', alt: 'Component hierarchy — core, mobile, demo, and plugin-detail component groups' },
  { stem: 'state-data-flow', alt: 'State and data flow — React Query hooks, Zustand stores, mock data, AsyncStorage' },
  { stem: 'api-mock', alt: 'Current API layer — React Query hooks reading mock data' },
  { stem: 'api-target', alt: 'Target API layer — Axios services connected to EXPO_PUBLIC_API_URL' },
  { stem: 'project-structure', alt: 'Project structure — mba-link-app src folder layout' },
];

const urlByStem = Object.fromEntries(
  DIAGRAMS.map(({ stem }) => {
    const content = readFileSync(join(diagramsDir, `${stem}.mmd`), 'utf8');
    const enc = Buffer.from(content, 'utf8').toString('base64');
    return [stem, `https://mermaid.ink/img/${enc}`];
  })
);

let md = readFileSync(mdPath, 'utf8');

for (const { stem, alt } of DIAGRAMS) {
  const pattern = new RegExp(
    `!\\[[^\\]]*\\]\\((?:\\./diagrams/${stem}\\.png|https://mermaid\\.ink/img/[^)]+)\\)`,
    'g'
  );
  md = md.replace(pattern, `![${alt}](${urlByStem[stem]})`);
}

writeFileSync(mdPath, md);
console.log(`Updated ${mdPath} with mermaid.ink URLs`);
console.log('ARCHITECTURE.export.md is text-only — edit manually when architecture changes.');
