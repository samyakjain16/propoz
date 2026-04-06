# Existing Interaction Catalog

All components live in `src/components/interactions/`. Types are defined in `src/lib/types.ts`.

## Component Summary

| Component | Type String | Mechanic | Gesture | Current Metaphor |
|-----------|-------------|----------|---------|-----------------|
| BucketSort | `bucket-sort` | Classify into 2 categories | Drag horizontal or tap arrows | Two islands in water (confusing) |
| DragArrange | `drag-arrange` | Order items sequentially | Pointer drag to reorder | Vertical journey road with numbered steps |
| TapMap | `tap-map` | Geographic selection | Tap on SVG map regions | Interactive Australia map |
| BuildStack | `build-stack` | Additive selection to hit target total | Tap to toggle blocks | 3D construction blocks with ruler |
| SwipeCards | `swipe-cards` | Binary classification (one at a time) | Horizontal swipe/drag or tap | Tinder-style card stack |
| DecisionTree | `decision-tree` | Navigate yes/no branching | Tap yes/no buttons | Vertical flowchart with connectors |
| MoneyFlow | `money-flow` | Connect nodes in correct order | Tap two nodes to connect | Grid of nodes with animated SVG flow |
| BalanceScale | `balance-scale` | Classify + weight comparison | Tap to place items | Physical balance scale with tilt |
| CardPicker | `card-picker` | Compare and select best option | Tap to select | Property comparison cards with stats |
| MatchPairs | `match-pairs` | Connect left items to right | Tap left then right to pair | Two columns with scribble connecting lines |
| SliderExplorer | `slider-explorer` | Explore cause-and-effect | Slide range inputs | Dark cockpit dashboard with gauge needle |

## Shared Patterns Across All Components

- All are `"use client"` components
- All accept `{ question: XQuestion; onAnswer: (correct: boolean) => void }` props
- All have `submitted` state gating "Check Answer" vs "Continue" button
- All use the shared `Button` component from `@/components/ui/Button`
- Results shown in gradient rounded box (emerald for correct, rose for incorrect)
- Some use `ParticleBurst` from `@/components/ui/Particles` for celebration
- Some use `SPRING` presets from `@/components/ui/Particles` for animation config
- Color conventions: teal/emerald = correct, rose/red = incorrect, amber/gold = rewards

## Component Contract

Every interaction component must:
1. Be a `"use client"` component
2. Accept `question: XQuestion` and `onAnswer: (correct: boolean) => void`
3. Have a corresponding interface extending `BaseQuestion` in `src/lib/types.ts`
4. Have its type string in the `QuestionType` union
5. Be registered in the `QuestionRenderer` switch in `src/app/learn/[moduleId]/[lessonId]/page.tsx`

## Learning Mechanic → Existing Type Mapping

| Mechanic | Best Existing Type | Notes |
|----------|-------------------|-------|
| Classify (2 categories) | BucketSort or SwipeCards | BucketSort = batch view, SwipeCards = one-at-a-time |
| Classify (weighted) | BalanceScale | Adds quantitative comparison |
| Order/sequence | DragArrange | Vertical reorder |
| Calculate/explore | SliderExplorer or BuildStack | Sliders = continuous, BuildStack = discrete blocks |
| Compare/select | CardPicker | Side-by-side property cards |
| Connect/match | MatchPairs or MoneyFlow | MatchPairs = 1:1 pairing, MoneyFlow = directed flow |
| Geographic | TapMap | Australia-specific |
| Decision/branching | DecisionTree | Yes/no binary tree |
