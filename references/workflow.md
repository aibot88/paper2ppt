# Workflow

## Goal

Convert a research paper into an editable PPTX deck that reads like a discussion handout instead of a polished pitch deck.

## Recommended Pipeline

1. Read the PDF or paper notes.
2. Extract the narrative arc manually or with Paper2Slides.
3. Collapse the material into a small slide outline.
4. Choose which original figures/tables should appear as evidence.
5. Build the final deck as editable PPTX.
6. Render previews and remove visual clutter.

## When To Use Paper2Slides

Use Paper2Slides when one of these is true:

- the user explicitly asks for it
- the paper is long and you want a planning checkpoint
- you want figure/table extraction or a rough slide plan

Do not stop at Paper2Slides when the user needs editable PPTX. Its output is best treated as an upstream planning/reference stage in this skill.

The upstream source is vendored locally at:

`vendor/Paper2Slides/`

## Default Deck Shape

For standard paper reading:

1. Research Problem + Challenges
2. Prior Work + Observation
3. Insight + Architecture Overview
4. Detailed Design I
5. Detailed Design II
6. Evaluation I
7. Evaluation II

## Text Rules

- Use unordered bullets, not dense paragraphs.
- Put the group header in larger red text.
- Put body bullets in smaller black text.
- Keep one idea per bullet.
- Prefer paper-grounded metrics and claims.

## Figure / Table Rules

- Reuse paper figures and tables as evidence.
- Keep captions short or omit them if the title already explains the figure.
- Avoid decorative graphics if the paper image already carries the point.

## Visual Cleanup Rules

- Remove meaningless boxes and decorative cards.
- Avoid multi-column clutter unless it materially improves reading order.
- Keep a stable whiteboard-like layout across the deck.

## Example Source Bundle

The included example lives at:

`assets/example-boosting-resource-leak-7slides/`

Key files:

- `build/build_deck.mjs`
- `narrative_plan.md`
- `assets/`
- `preview/`
- `boosting-resource-leak-paper2slides-7slides.pptx`

## Running The Example

Use:

```bash
./scripts/build_example_deck.sh
```

This rebuilds the bundled example deck in place.
