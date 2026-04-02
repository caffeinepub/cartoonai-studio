# CartoonAI Studio

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Full multi-page React SPA with client-side routing (React Router)
- 7 pages: Landing, Auth, Dashboard, New Project Wizard, Processing, Preview/Export, Settings
- Global app state: mock auth user, project list, current project in progress
- Mock data: 4-5 sample projects with status (Complete, Processing, Draft), style names, thumbnails
- Landing page: animated hero, feature highlights, before/after showcase cards, CTA, navbar
- Auth page: Google sign-in mockup button, centered card, simulated login storing mock user
- Dashboard: sidebar nav, project grid (3 cols desktop), search, New Project CTA, project cards with status badges and action buttons (Preview, Download, Delete)
- New Project Wizard (3-step progress bar):
  - Step 1: drag-and-drop upload zone with file preview and video player
  - Step 2: 6 style preset cards (2D Cartoon, Anime, Pixar 3D, Comic Book, Hand-Drawn Sketch, Watercolor)
  - Step 3: customization controls — color palette radio, line thickness radio, shading style radio, facial expression toggle, background transformation radio, output resolution selector, output format selector
  - Generate Cartoon button triggers navigation to Processing page
- Processing page: animated progress bar, step-by-step log with timed simulation, estimated time countdown, Cancel button
- Preview/Export page: side-by-side dual panels (original vs cartoon), play/pause controls, style summary, download with format dropdown, share/copy-link, Edit Settings, Save to Dashboard
- Settings page: profile section, notification toggles, default style selector, account plan display with upgrade CTA, danger zone with delete confirmation modal
- Consistent design system: dark bg (#0D0D0F), purple (#7C3AED) and cyan (#06B6D4) accents, glassmorphism cards, gradient buttons

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Generate minimal Motoko backend (placeholder actor for future AI integration)
2. Build all frontend pages and components with React + TypeScript + Tailwind
3. Implement global state with React Context (auth state, projects list, current wizard state)
4. Wire up all navigation flows and simulated processing timers
5. Apply design system: glassmorphism cards, gradient buttons, dark palette, hover micro-interactions
6. Ensure fully responsive layout (mobile sidebar → bottom nav, grid col adjustments)
