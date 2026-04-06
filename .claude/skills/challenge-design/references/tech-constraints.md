# Technical Constraints

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **UI**: React 18, TypeScript 5
- **Styling**: Tailwind CSS 4 (with `@theme inline` tokens in `globals.css`)
- **Animation**: Framer Motion 11
- **Icons**: Phosphor Icons (`@phosphor-icons/react`)
- **Font**: Plus Jakarta Sans (weights 400-800)

## Design Tokens (from globals.css)

```
Primary:     #0D9488 (teal-600)     --color-primary
Primary dk:  #0F766E (teal-700)     --color-primary-dark
Primary lt:  #CCFBF1 (teal-50)      --color-primary-light
Navy:        #1E293B (slate-800)     --color-navy
Gold:        #F59E0B (amber-500)     --color-gold
Success:     #10B981 (emerald-500)   --color-success
Error:       #F43F5E (rose-500)      --color-error
Surface:     #FFFFFF                 --color-surface
Background:  #FAFAF9 (stone-50)     --color-background
Border:      #E7E5E4 (stone-200)    --color-border
Muted:       #F5F5F4 (stone-100)    --color-muted
Text 2nd:    #64748B (slate-500)     --color-text-secondary
```

## Animation Presets (from src/components/ui/Particles.tsx)

```typescript
SPRING.snappy: { type: "spring", stiffness: 400, damping: 25 }
SPRING.bouncy: { type: "spring", stiffness: 300, damping: 12, mass: 1.2 }
SPRING.gentle: { type: "spring", stiffness: 150, damping: 15 }
```

### ParticleBurst Component
```typescript
<ParticleBurst
  count={8}           // number of particles
  colors={["#10B981", "#F59E0B"]}  // color array
  originX="50%"       // burst origin
  originY="50%"
  spread={60}         // pixel spread radius
/>
```

## Framer Motion APIs Used Across Components

- `motion.div` — `animate`, `initial`, `exit`, `whileTap`, `whileHover`, `whileDrag`
- `AnimatePresence` — enter/exit transitions (mode="wait" for sequential)
- `useMotionValue` + `useTransform` — gesture-driven animations (SwipeCards, BucketSort drag)
- `layout` prop — automatic layout animations (DragArrange reorder, BalanceScale)
- `drag` prop — with `dragConstraints`, `dragElastic`, `onDragEnd`
- `motion.svg` and `motion.path` — SVG animations (TapMap, MoneyFlow)

## Component Contract

Every interaction component MUST:
1. Be a `"use client"` component
2. Export default function accepting `{ question: XQuestion; onAnswer: (correct: boolean) => void }`
3. Define a corresponding interface extending `BaseQuestion` in `src/lib/types.ts`
4. Add its type string to the `QuestionType` union in `src/lib/types.ts`
5. Add its interface to the `Question` discriminated union in `src/lib/types.ts`
6. Be registered in the `QuestionRenderer` switch in `src/app/learn/[moduleId]/[lessonId]/page.tsx`

## BaseQuestion Interface
```typescript
interface BaseQuestion {
  id: string;
  type: QuestionType;
  xp: number;
}
```

## Mobile Constraints
- Design for **375px minimum width**
- Touch targets: **minimum 44x44px** (Apple HIG)
- Drag thresholds: **70-80px** for directional swipe detection
- Velocity threshold: **400px/s** for swipe gesture detection
- Always provide **tap fallback** for drag gestures
- Keep interactive area **above the fold** — no scrolling during active challenge
- Interactive scene height: typically **350-420px**

## Performance Guidelines
- Use **SVG** for custom shapes (map paths, gauge arcs, connection lines)
- Use **CSS animations** for simple infinite loops (floating clouds, pulsing dots)
- Use **Framer Motion** for interactive, gesture-driven, or spring-based animations
- Use `useMotionValue` (NOT `useState`) for values that change during drag — avoids re-renders
- Use `layoutId` or `layout` prop for elements that move between positions
- Lazy-load heavy SVG illustrations if they're large

## File Organization
- Components: `src/components/interactions/ComponentName.tsx`
- Types: `src/lib/types.ts`
- Module data: `src/data/modules.ts`
- Shared UI: `src/components/ui/` (Button, Particles, Celebration, etc.)
- Static assets: `public/` (images, SVGs, icons)
