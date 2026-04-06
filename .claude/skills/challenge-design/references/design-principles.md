# Design Principles for Interactive Challenges

## Core Principles

### 1. "Show Don't Quiz"
The best interactions make the student physically manipulate the concept, not just answer about it. The BalanceScale makes income-vs-expenses tangible by tilting. The BuildStack makes deposit calculations physical by stacking blocks. Never fall back to styled multiple choice.

### 2. Metaphor-Concept Alignment
The visual metaphor must directly mirror the real-world concept being taught. Sorting tax deductions into buckets? A filing cabinet works. Steps in a buying process? That's ordering, not sorting — use DragArrange. The island metaphor in BucketSort fails because islands don't communicate "categories" — filing drawers, labeled boxes, or conveyor belts do.

### 3. Progressive Disclosure
Start simple, reveal complexity. The DecisionTree does this well — each choice reveals the next branch. Don't overwhelm with all information at once.

### 4. Immediate Micro-Feedback
Every interaction gives feedback BEFORE submission. Islands glow when items land, the scale tilts as items are placed, the gauge needle moves as sliders change. This keeps the student engaged and helps them self-correct.

### 5. Mobile-First Touch Targets
- Minimum 44x44px touch targets (Apple HIG standard)
- Drag gestures need generous thresholds (BucketSort: 70px, SwipeCards: 80px offset or 400px/s velocity)
- Always provide tap alternatives to drag (BucketSort has arrow buttons, SwipeCards has circle buttons)
- Design for one-handed phone use

### 6. The Duolingo Constraint
Each challenge must be completable in 30-90 seconds. No scrolling during active interaction. All state visible on one screen. This keeps the pace snappy and gamified.

### 7. Celebration Budget
Correct answers get ParticleBurst + spring scale animation. Perfect scores get more particles. Keep celebrations under 800ms total. Don't overdo it — the reward should feel earned, not overwhelming.

### 8. Financial Numeracy
Use `tabular-nums` for all financial figures. Format with `$` prefix and `.toLocaleString()`. Show units explicitly: `/mo`, `/wk`, `/yr`.

## Visual Asset Philosophy

### Use Real Visual Assets
Don't build everything from CSS primitives and basic SVG shapes. CSS-only illustrations look generic and "AI-generated." The difference between a mediocre educational app and a polished product is real visual assets:

- **SVG illustrations** for scene backgrounds and decorative elements
- **Vector icons** (Phosphor Icons already in project, or custom SVGs) for meaningful symbols
- **3D rendered icons** for reward moments and key UI elements
- **Background textures/patterns** to add depth (blueprint grids, paper textures, subtle gradients)
- **Decorative elements** like hand-drawn circles, arrows, underlines for emphasis

### When to Recommend Assets
- **Always** for the main scene/background of any interaction
- **Always** for reward/celebration moments
- **When the metaphor demands it** — a "filing cabinet" metaphor needs a cabinet illustration, not just colored rectangles
- **For emotional moments** — completion screens, streak celebrations, level-ups

### Asset Specification Format
When recommending assets, be specific enough that the user can source them:
- Describe the subject matter precisely
- Specify style (flat, isometric, outlined, filled, hand-drawn, 3D rendered)
- Specify approximate dimensions
- Suggest where to find them (icon libraries, illustration packs, specific search terms)
- Note if SVG format is required (for color customization) vs. PNG acceptable
