# Story Map Authoring Guide

How to write a `story-map` question for the AU Property Learner app.
The story map is always Q1 in a new transcript-based lesson.

---

## What it is

A spatial journey map (480px tall canvas) with circular node bubbles connected by directional arrows. The user taps to reveal the story step-by-step. Each tap reveals a new wave of nodes + connections, with a narrative sentence above updating to explain what just happened.

---

## Full data structure

```typescript
{
  id: "q1-[slug]",
  type: "story-map" as const,
  xp: 20,                          // 20–25 is standard for an explainer
  title: "Short title (4–6 words)",

  nodes: [
    {
      id: "n1",                    // always start at n1, increment
      label: "Short Label",        // max ~15 chars — shown bold under bubble
      sublabel: "One short line.",  // optional — max ~25 chars, shown tiny
      icon: "Buildings",           // Phosphor icon name (see icon list below)
      image: "/elements/file.png", // OR use image instead of icon (see Images section)
      variant: "normal",           // "normal" | "hidden" | "warning"
      position: { x: 50, y: 3 },  // % of canvas (x: 15–82, y: 3–80)
      number: 1,                   // step badge shown inline with label
    },
    // ... more nodes
  ],

  connections: [
    { from: "n1", to: "n2", style: "normal" },   // gray solid arrow
    { from: "n1", to: "n3", style: "normal" },
    { from: "n2", to: "n4", style: "normal" },
    { from: "n4", to: "n5", style: "hidden" },   // red dashed arrow (reveals surprise)
  ],

  stepNarratives: [
    "Step 0 narrative — shown when only n1 is visible.",
    "Step 1 narrative — shown after first tap (when n2, n3 appear).",
    "Step 2 narrative — shown after second tap.",
    "Step 3 narrative — shown after final tap (hidden nodes revealed).",
    // one entry per wave; waves[0] = initial node, waves[N] = Nth tap
  ],

  conceptSummary: "2–3 sentence educational takeaway shown after full reveal, before the CTA button. Explains the 'so what' of the story — what the user should do differently because of what they just learned.",
}
```

---

## Node variants

| Variant | Visual | Use when |
|---|---|---|
| `"normal"` | White bubble, gray border | Standard steps in the known story |
| `"hidden"` | Amber bubble, amber border | A surprise, hidden clause, or undisclosed document |
| `"warning"` | Rose bubble, pulsing animation | The bad outcome / consequence |

---

## Position rules

The canvas is **100% wide × 480px tall**. Positions are percentages.

**Safe zone:** x between 15–82, y between 3–80 (avoids edge clipping on narrow screens).

**Common layout patterns:**

Single path (linear):
```
n1 (50, 5) → n2 (50, 30) → n3 (50, 55) → n4 (50, 78)
```

Diamond (branch then converge):
```
         n1 (50, 5)
        ↙          ↘
n2 (20, 28)    n3 (76, 28)
        ↘          ↙
         n4 (50, 52)
          ↙       ↘
   n5 (26, 74)  n6 (74, 74)
```

Split reveal (reveal hidden branch):
```
n1 (50, 5) → n2 (50, 32) → n3 (50, 58)
                              ↘ n4 (75, 76)  [hidden]
```

**Spacing guide:**
- Vertical gap between levels: ~22–25% 
- Horizontal spread for siblings: ~50–56% apart (e.g. x=22 and x=76)
- Leaf nodes (last row): keep y ≤ 78 so labels don't clip bottom edge

---

## Connection waves (how tapping works)

Connections are grouped into **waves** by which node they lead to:

- **Wave 0** = first node (n1), shown on load, no connections yet
- **Wave 1** = all connections FROM wave-0 nodes; their `to` nodes appear
- **Wave 2** = all connections FROM wave-1 nodes; their `to` nodes appear
- Each tap advances one wave

Multiple connections in the same wave appear **sequentially** (staggered 0.65s apart) — first connection draws, then second, etc. The order follows the order they appear in the `connections` array.

**Rule:** always put the left-side branch first in the array so the story reads left-to-right.

---

## Available Phosphor icons

```
Buildings      — commercial building / property
FileText       — document / lease / contract
Bank           — bank / finance / lender
CheckCircle    — approval / success / clear
Lock           — hidden / restricted / secured
Warning        — risk / danger / problem outcome
House          — residential property
```

To add more: check `@phosphor-icons/react` exports and add to `ICON_MAP` in `StoryMap.tsx`.

---

## Using custom image elements

Custom PNGs replace the Phosphor icon inside the bubble. The connection accuracy is unaffected because connections attach to the **bubble wrapper div** (always 64×64px), not the icon inside.

### Steps to add a custom image

1. Place the PNG in `public/elements/` (e.g. `public/elements/childcare_centre.png`)
   - Recommended size: 72×72px or 144×144px (2× for retina), transparent background
   - PNG or WebP; keep under 30KB

2. In the node data, use `image` instead of `icon`:
   ```typescript
   {
     id: "n1",
     label: "Childcare Centre",
     image: "/elements/childcare_centre.png",  // ← path from /public/
     // do NOT include "icon" when using "image"
     variant: "normal",
     position: { x: 50, y: 5 },
     number: 1,
   }
   ```

3. The `image` field takes priority over `icon` in the component — no code change needed.

**You can mix** image nodes and icon nodes in the same story map freely.

---

## Writing good stepNarratives

- One sentence per wave step
- Write in second person ("You", "Your broker")
- Build tension: start optimistic, end with the reveal
- Keep each narrative under 20 words
- The final narrative should set up the `conceptSummary`

Example pattern:
```
[0] "A property surfaces. [brief optimistic description]."
[1] "[The headline numbers look good]. [Authority figure agrees]."
[2] "[Standard checks come back clear]. [Decision point — go unconditional?]"
[3] "[Plot twist]. [Consequence]."
```

---

## Writing a good conceptSummary

2–3 sentences. Structure:
1. **What the thing is** (define the mechanism)
2. **Why it's hidden / how it works** (the danger)
3. **What to do about it** (the actionable takeaway)

Example:
> "An incentive deed is a private side agreement that sits outside the formal lease. It can grant rent-free periods, waive the bond, or include cash contributions — none of which appear in the headline lease that banks assess. Always request 'all side agreements and incentive deeds' from the vendor before going unconditional."
