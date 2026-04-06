# content-classifier

## When to use
Invoke this skill when the user shares a property expert transcript, whiteboard photo, or concept notes and asks where it belongs — or how to turn it into a lesson.

## What this skill does
1. **Classifies** the content against the existing module topic map to find the best fit module/lesson
2. **Decides** whether it's a new lesson, an extension of an existing lesson, or a challenge that moves to an existing module
3. **Routes** it to the correct file location with exact file paths
4. **Scaffolds** the lesson file following the folder conventions for that module
5. **Designs** the challenge questions — always starting with a `story-map` for new transcript-based lessons

## Execution steps

### Step 1 — Classify
Read `references/module-topic-map.md` to match the transcript topic to an existing module. Look for keyword overlap: tax strategies → module-5/6, property structure → module-9, broker/commercial → module-13, etc.

### Step 2 — Decide placement
- **Fits an existing lesson**: add a new question to that lesson file
- **New sub-topic within an existing module**: create a new lesson file in that module's folder (see `references/lesson-file-guide.md`)
- **Brand-new module topic**: flag this to the user before creating anything

### Step 3 — Story map first
Every new transcript-based lesson must have a `story-map` question as Q1. The story map is a spatial journey map that traces the real-world sequence from the transcript.
Read `references/story-map-authoring.md` for the full authoring guide, including how to place nodes, write connections, and use custom image elements.

### Step 4 — Design remaining challenges
After the story map, use the `challenge-design` skill to design 2–3 additional challenge questions that test comprehension of the concept.

### Step 5 — Scaffold the files
Follow `references/lesson-file-guide.md` exactly for file naming, export names, and how to wire the lesson into the module's `index.ts`.

## Key rules
- NEVER put lesson content directly in `index.ts` — that file holds module metadata only
- NEVER create a new module without user approval
- ALWAYS include `stepNarratives` (one per wave) and `conceptSummary` on every story-map question
- The story map `position` values are percentages (0–100) of the canvas (100% wide × 480px tall). Keep nodes away from edges: x between 15–82, y between 3–80.
