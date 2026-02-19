# Product Carousel Design

**Date:** 2026-02-19
**Topic:** Landing Page Product Showcase Carousel

## Goal
To build a highly polished, interactive product showcase carousel for the `integra-landing` project, deeply inspired by the premium interaction models found on Stripe's website (auto-playing tabs with progress indicators).

## Component Architecture
- **Target File**: Modifications to `components/ProductScreenshot.tsx`.
- **State Details**:
  - `activeIndex` (number): Tracks the currently active feature tab.
  - `progress` (number): Tracks the progress (0-100%) of the active tab.

## Data Structure
The features array will contain the static data needed to power the carousel. We will need to define:
- `id`: A unique string for React keys.
- `title`: The headline text.
- `description`: The subtext.
- `imgSrc`: The image to display in the showcase container.

```typescript
type Feature = {
  id: string;
  title: string;
  description: string;
  imgSrc: string;
};
```

## Auto-Play logic
- A `useEffect` hook operates a `setInterval` running roughly every 100ms.
- Every 100ms, the `progress` increases by ~2% (simulating a ~5 second total duration).
- When `progress` hits 100%, it resets to 0 and `activeIndex` increments `(current + 1) % features.length`.
- We will include an `onMouseEnter` / `onMouseLeave` on the main container to pause/resume the interval for accessibility and better UX.

## UI Layout (Tailwind & Framer Motion)

### Grid Structure
- We use a responsive grid: `grid-cols-1 lg:grid-cols-12`.
- Left side (Tabs): `lg:col-span-4`.
- Right side (Showcase): `lg:col-span-8`.

### The Tabs (Left Side)
- Each tab is a clickable `<button>` element.
- When `activeIndex === index`, the button receives an active styling class.
- The progress bar is a `motion.div` inside the active button that animates its width `style={{ width: \`${progress}%\` }}`.

### The Showcase container (Right Side)
- The container features the existing "browser chrome" (red/yellow/green dots, URL bar).
- Images are wrapped in `<AnimatePresence mode="wait">`.
- When the tab changes, the outgoing image `motion.div` animates out `opacity: 0, y: 10`, and the incoming image animates in `opacity: 1, y: 0`.

## Mobile Responsiveness
- On screens `< 1024px`, the layout stacks vertically.
- The tabs either become a horizontal scrolling row `flex overflow-x-auto snap-x` or stack completely, sitting above the showcase image.
- The showcase image scales to fill the width.
