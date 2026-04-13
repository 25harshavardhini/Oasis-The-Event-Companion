# Oasis Event Companion Front-End Implementation Plan

## Role
Act as a **Senior React Developer specializing in performance, accessibility, and scalable design systems**. The objective is to produce an implementation-ready front-end plan for **Oasis Event Companion**, previously called Smart Venue, a real-time event guidance platform for large venues.

## Project context
### Project
**Oasis Event Companion** is a venue-intelligence front end for attendees, staff, and operations teams. The product helps users move through crowded event spaces, discover the best gates and amenities, monitor waiting times, and receive real-time venue guidance.

### Existing tech stack
- **Framework:** Next.js 14 App Router with React Server Components support [1]
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Component library:** Shadcn UI
- **Animation:** Framer Motion
- **Validation:** Zod
- **Server-state and cache:** TanStack Query / React Query [2]
- **Icons:** Lucide React
- **State helpers:** React Context + lightweight local UI state via hooks

### Goal
Create an implementation-ready front-end plan for the attendee-facing experience first, with a structure that can later extend to staff and operations surfaces. The initial milestone is a responsive, accessible, high-performance experience for:
- live gate recommendations,
- queue and amenity discovery,
- route guidance,
- AI concierge interactions, and
- live event notifications.

## Directive
Create a reusable, implementation-ready page architecture centered on the following files:
- `app/(attendee)/dashboard/page.tsx`
- `components/oasis/venue-status-shell.tsx`
- `components/oasis/queue-comparison-sheet.tsx`
- `components/oasis/ai-concierge-panel.tsx`
- `components/oasis/live-notification-stack.tsx`

These files should implement:
1. **Live venue overview and guidance** with gate status, density indicators, and recommendation cards.
2. **Responsive mobile-first layout** for attendee interactions across phones, tablets, and desktop kiosks.
3. **Server and client data orchestration** using App Router patterns, Suspense boundaries, and React Query for live updates.[1][2]

## Product goals for the front end
The front end must help attendees answer five questions quickly:
- Which gate should be used right now?
- Which path is less crowded?
- Which nearby service point has the shortest wait?
- Are there any urgent operational changes?
- Where can verified help or amenities be found?

## UX pillars
### Fast comprehension
The UI should communicate venue state in under 3 seconds using strong hierarchy, low text density, and obvious status colors.

### Trustworthy guidance
All recommendations should include freshness cues such as “updated 20s ago,” confidence badges, and clear fallbacks when live data is stale.

### Low-friction usage
The experience must work for first-time users under pressure, including users opening via QR code with poor connectivity.

### Accessibility-first interaction
The interface must be fully usable with keyboard navigation, visible focus states, semantic landmarks, and sufficient color contrast to satisfy WCAG AA guidance.[3]

## Aesthetic and UI rules
### Typography
- **Font family:** Inter for body and UI; Sora for high-emphasis headings.
- **Scale:**
  - Display: 32–40px
  - Section headings: 20–24px
  - Body: 16px minimum
  - Labels/buttons: 14–16px
- Use tabular numerals for wait times, timestamps, and density indicators.

### Theme
- Use **Oasis Earth** light-mode palette by default.
- Base palette:
  - `--bg`: #F7F6F2 (Cream Light)
  - `--surface`: #ECE8E1 (Section/Card background)
  - `--primary`: #0D6B6B (Oasis Teal - Actionable elements)
  - `--foreground`: #25231F (Dark text)
  - `--muted`: #6E6A63 (Muted text)
- Status semantics:
  - Success (Clear): #5C7F48 (Sage)
  - Warning (Moderate): #B37A1F (Amber)
  - Critical (Danger): #A64632 (Terracotta)
- **Visual Language:**
  - Glassmorphism: Updated to use warm light gradients and subtle shadows suited for light-surface depth.
  - Interactive Glows: Refined teal glows (`rgba(13,107,107,0.2)`) for high contrast on light backgrounds.
- Keep the heatmap legend consistent with operational semantics: Clear → Moderate → Critical.

### Motion
- Use **Framer Motion** for staggered entry, alert transitions, drawer interactions, and live-card refresh states.
- Respect `prefers-reduced-motion` by disabling non-essential animation.
- Motion should reinforce priority, not decorate the screen.

### Responsiveness
- Build **mobile first**.
- Tailwind breakpoints:
  - default/mobile for one-column interaction
  - `md` for split content layout
  - `lg` for persistent side panels on larger screens
- On mobile, key actions should remain reachable within thumb zone.

## Technical constraints
### Data management
- Use **Zod** for schema validation at API boundaries and component data contracts.
- Use **TanStack Query** for client-side live data refresh, caching, optimistic UI where safe, and background refetching.[2]
- Use server components for initial page composition and stable payload delivery through the App Router.[1]

### Accessibility
- Must meet **WCAG AA**: keyboard operability, visible focus, semantic structure, descriptive labels, and contrast-safe status communication.[3]
- Do not encode critical status by color alone; pair color with label or icon.[3]
- Use proper live-region patterns for urgent notifications.

### Performance
- **Zero-Latency Startup:** Use Static Site Generation (SSG) for the initial route shell to eliminate serverless cold starts.
- Memoize expensive derivations such as route ranking, queue sorting, and density-label mapping with `useMemo`.
- Use selective client components only for interactive/live sections.
- Stream page sections with Suspense where useful through App Router-supported patterns.[1]
- Limit re-renders by isolating polling hooks to the smallest live widget boundaries.
- **Tabular Numerals:** Use `font-feature-settings: "tnum"` for all wait times to prevent jitter during updates.

## Front-end information architecture
### Primary attendee routes
```txt
/                         -> landing / QR entry handoff
/dashboard                -> attendee live venue dashboard
/gates                    -> gate comparison and recommendation screen
/amenities                -> nearby food, restrooms, help, merch
/routes                   -> crowd-aware route guidance
/concierge                -> AI concierge Q&A
/alerts                   -> notification center
/profile                  -> preferences, language, accessibility settings
```

### Core attendee layout regions
- **Top app bar:** venue name, event phase, notification bell, language switcher.
- **Hero recommendation zone:** best gate / best next action.
- **Live status rail:** density, queue trend, alerts, map snippet.
- **Amenity and queue cards:** nearest options with wait estimates.
- **Bottom nav on mobile:** Home, Gates, Amenities, Concierge, Alerts.
- **Sticky assistance CTA:** emergency/help/contact support.

## File-by-file implementation plan

## `app/(attendee)/dashboard/page.tsx`
### Responsibility
Primary attendee dashboard route that assembles live venue data, recommendation sections, alerts, and concierge entry points.

### Rendering strategy
- Use a **server component** for shell composition and initial payload fetch.[1]
- Wrap live modules in Suspense boundaries for progressive reveal.[1]
- Pass dehydrated initial data or stable props into client widgets.

### Sections to render
1. Venue header with event state and current zone.
2. “Best next action” recommendation card.
3. Gate status summary carousel.
4. Queue overview cards.
5. Amenity shortcuts.
6. Notification stack.
7. Concierge launcher.

### Component dependencies
- `VenueStatusShell`
- `GateRecommendationCard`
- `QueueComparisonSheet`
- `LiveNotificationStack`
- `AIConciergePanel`

### Data requirements
- Event metadata
- User ticket zone or selected zone
- Gate statuses
- Queue summaries
- Alert summaries
- Amenity data
- User preference profile

### Implementation notes
- Use route segment loading UI with `loading.tsx`.
- Keep map-heavy UI dynamically imported.
- Use server-fetched initial state to avoid loading flashes for first-time QR visitors.

## `components/oasis/venue-status-shell.tsx`
### Responsibility
A reusable status container that combines density score, wait indicators, gate recommendation, and confidence state.

### Props
```ts
interface VenueStatusShellProps {
  zoneName: string
  densityScore: number
  densityBand: 'low' | 'moderate' | 'high' | 'critical'
  recommendedGate?: string
  estimatedWaitMin?: number
  updatedAt: string
  confidence: 'historical' | 'blended' | 'live'
}
```

### UI behavior
- Show density band label, not just color.
- Render freshness text using relative time.
- Use an inline legend trigger to explain how density is scored.
- If `confidence === 'historical'`, show a subdued baseline badge.

### Performance notes
- Memoize density display labels and icon mapping with `useMemo`.
- Avoid re-rendering child panels when only timestamp text updates.

## `components/oasis/queue-comparison-sheet.tsx`
### Responsibility
A bottom sheet on mobile and side panel on desktop for comparing queue options such as restrooms, beverage counters, food stalls, and exits.

### Features
- Sort by shortest wait, nearest distance, or accessibility fit.
- Compare at least three nearby options.
- Display source confidence: baseline, blended, live.
- Highlight recommended option with reasoning.
- Allow user to tap “guide me there.”

### Data contract
```ts
interface QueueOption {
  id: string
  name: string
  category: 'food' | 'restroom' | 'merch' | 'exit' | 'entry'
  waitMinutes: number
  distanceMeters: number
  confidence: 'historical' | 'blended' | 'live'
  accessibilityTags: string[]
  isOpen: boolean
}
```

### Accessibility requirements
- Bottom sheet must trap focus when open.
- Escape key and explicit close button are required.
- Sort controls must be true buttons or radio groups, not clickable divs.[3]

## `components/oasis/ai-concierge-panel.tsx`
### Responsibility
A constrained conversational UI for verified venue Q&A.

### Features
- Multilingual question input.
- Suggested prompts like “nearest open restroom,” “least crowded gate,” and “how do I reach Section C?”
- Structured answer cards with source badges.
- Operational fallback if an answer cannot be verified.

### Grounding rules in UI
- Every answer should show a “verified from venue data” badge when backed by live retrieval.
- If information is unavailable, show: “Unable to verify live from venue records.”
- Closed gates or unavailable amenities must never appear as recommendation chips.

### State design
- Idle
- Typing
- Retrieving
- Responded
- Could not verify
- Critical-alert interruption

### Technical notes
- Use streaming response UI only if grounded snippets are available early.
- Add a dedicated error state for retrieval failure distinct from LLM failure.

## `components/oasis/live-notification-stack.tsx`
### Responsibility
A compact and accessible surface for live alerts, route changes, and safety notices.

### Features
- Prioritize notifications by severity.
- Distinguish informational, actionable, and critical alerts.
- Auto-collapse lower-priority items after acknowledgment.
- Preserve critical alerts until dismissed or expired.

### Accessibility
- Critical alerts use `aria-live="assertive"` sparingly.
- General updates use `aria-live="polite"`.[3]
- Include pause or reduce-motion-friendly handling for animated entries.

## Supporting components to build
- `gate-recommendation-card.tsx`
- `density-legend-dialog.tsx`
- `amenity-card.tsx`
- `route-summary-card.tsx`
- `status-pill.tsx`
- `empty-state-panel.tsx`
- `error-state-panel.tsx`
- `skeleton-dashboard.tsx`
- `bottom-nav.tsx`
- `language-switcher.tsx`

## Data layer plan
### Server-side data flow
- Fetch stable initial dashboard payload in the App Router page or colocated server helpers.[1]
- Validate payload with Zod before passing to client boundaries.
- Return a normalized view model instead of leaking raw backend shape into components.

### Client-side live updates
Use React Query for:
- gate status polling,
- queue updates,
- notification refresh,
- concierge conversation state where API-backed,
- amenity status refresh.[2]

### Query strategy
- `staleTime`: short for alerts and gates, medium for amenities.
- `refetchInterval`: only for actively visible live widgets.
- `refetchOnWindowFocus`: enabled for dashboard-critical data.
- Use query keys scoped by venue ID, zone, and event phase.

### Recommended hooks
- `useVenueDashboardQuery()`
- `useGateStatusQuery()`
- `useQueueOptionsQuery(category, zoneId)`
- `useAlertsQuery()`
- `useConciergeMutation()`
- `useAmenityStatusQuery()`

## Validation and schema plan
### Zod schemas
Create:
- `GateStatusSchema`
- `QueueOptionSchema`
- `AmenitySchema`
- `VenueAlertSchema`
- `ConciergeResponseSchema`
- `DashboardPayloadSchema`

### Why this matters
Schema validation prevents UI crashes from malformed live data and makes confidence-state rendering predictable.

## Accessibility implementation checklist
- Use landmarks: `header`, `main`, `nav`, `section`, `aside`, `footer`.[3]
- Maintain heading hierarchy with one `h1` per page.[3]
- Ensure all icon-only buttons have accessible names.[3]
- Provide visible focus styles on every interactive element.[3]
- Support full keyboard access for sheets, tabs, dialogs, and menus.[3]
- Ensure minimum 44px target size for touch interactions.[3]
- Do not rely only on color for density or severity states.[3]
- Announce critical operational changes through accessible live regions.[3]

## Performance implementation checklist
- Use `next/dynamic` for map or heavy visualization modules.
- Keep polling isolated to alert and queue widgets.
- Use `useMemo` for sorted queue lists and recommendation ranking.
- Use `useCallback` for frequently passed interactive handlers where it reduces child churn.
- Prefer server components for static and semi-static page regions.[1]
- Stream skeletons and real content progressively with Suspense.[1]
- Avoid large global context updates for high-frequency live data.

## State model
### Global app state
Use lightweight context only for:
- selected language,
- accessibility preferences,
- selected venue/event,
- authenticated attendee metadata.

### Local component state
Use local hooks for:
- bottom-sheet open/close,
- sort mode,
- prompt text,
- expanded notification items,
- selected amenity category.

### Server state
Use React Query for all frequently changing backend data.[2]

## Suggested folder structure
```txt
app/
  (attendee)/
    dashboard/
      page.tsx
      loading.tsx
      error.tsx
components/
  oasis/
    venue-status-shell.tsx
    gate-recommendation-card.tsx
    queue-comparison-sheet.tsx
    ai-concierge-panel.tsx
    live-notification-stack.tsx
    amenity-card.tsx
    route-summary-card.tsx
    density-legend-dialog.tsx
    skeleton-dashboard.tsx
lib/
  queries/
    use-venue-dashboard-query.ts
    use-gate-status-query.ts
    use-queue-options-query.ts
    use-alerts-query.ts
  schemas/
    dashboard.ts
    gate.ts
    queue.ts
    alerts.ts
    concierge.ts
  utils/
    format-relative-time.ts
    density-band.ts
    confidence-label.ts
    recommendation-ranker.ts
```

## Delivery phases
### Phase 1: Foundation
- Set up route group and dashboard shell.
- Define design tokens and CSS variables.
- Add typography, color, spacing, and status semantics.
- Establish Zod schemas and mock payloads.

### Phase 2: Core attendee dashboard
- Build `page.tsx` shell.
- Implement `VenueStatusShell`.
- Build gate recommendation and queue comparison components.
- Add skeleton and empty states.

### Phase 3: Live interactions
- Integrate React Query polling and cache strategy.[2]
- Add notification stack.
- Wire live confidence states and timestamps.
- Add route recommendation cards.

### Phase 4: Concierge and hardening
- Build grounded concierge panel.
- Add multilingual prompt flows.
- Improve failure states and stale-data behavior.
- Complete accessibility audit and keyboard navigation pass.[3]

### Phase 5: Optimization and QA
- Profile re-renders and tune memoization boundaries.
- Audit mobile responsiveness.
- Validate contrast, focus flow, and live-region behavior against WCAG AA expectations.[3]

### Phase 6: High-Tech Rebrand & Speed
- Strip artificial `setTimeout` latency from simulators.
- Implement "High-Tech Midnight" design tokens and glassmorphism.
- Deploy Static Shell architecture for 0ms initial paint.
- Apply `tabular-nums` for numeric UI stability.

## Acceptance criteria
### Functional
- Users can see live gate recommendations and queue comparisons.
- Users can access nearby amenity information and route actions.
- Users receive visible and accessible operational alerts.
- Users can ask concierge questions and receive only verified venue answers.

### Accessibility
- Full dashboard is keyboard navigable.
- Status information is understandable without color alone.
- All dialogs and sheets are screen-reader friendly.
- Contrast and focus treatment satisfy WCAG AA expectations.[3]

### Performance
- Dashboard first render feels immediate on mid-range phones.
- Polling updates do not visibly reflow the whole page.
- Expensive list sorting and ranking are memoized.
- Heavy modules are lazy loaded where beneficial.

## Recommended next file to implement first
Start with **`components/oasis/venue-status-shell.tsx`** because it establishes the shared visual language for density, confidence, freshness, and recommendation priority. Once that contract is stable, the rest of the dashboard can align around it.