# paper2ppt

`paper2ppt` is a Codex skill for turning research papers into concise, editable discussion-style PPT decks.

It is optimized for:

- paper reading groups
- seminar reports
- research meetings
- whiteboard-style discussion slides

It is not optimized for:

- investor decks
- product marketing decks
- heavily decorated slide design

## What This Skill Includes

- `SKILL.md`: trigger conditions and working instructions for Codex
- `agents/openai.yaml`: UI metadata
- `references/workflow.md`: the end-to-end paper-to-PPT workflow
- `references/publish-notes.md`: what to include when publishing this skill
- `scripts/build_example_deck.sh`: rerun the bundled example deck
- `assets/example-boosting-resource-leak-7slides/`: full example source, assets, previews, and output deck

## Workflow Summary

This skill uses a hybrid process:

1. Read the paper PDF or notes.
2. Optionally use Paper2Slides as an upstream parsing/planning stage.
3. Reorganize the material into a compact discussion outline.
4. Rebuild the final deck as an editable PPTX.
5. Keep figures/tables from the paper as evidence images and keep all headings/bullets editable.

The default design bias is:

- white background
- larger red group headers
- smaller black body bullets
- minimal decoration
- no meaningless middle-page cards

## Example

The bundled example project is:

`assets/example-boosting-resource-leak-7slides/`

It contains:

- the editable PPTX builder source
- the narrative plan
- extracted figure/table assets
- slide previews
- the final `.pptx`

## Acknowledgement

This skill is adapted from an earlier Hong Kong University slide-generation workflow and further modified using ideas from the open-source [HKUDS/Paper2Slides](https://github.com/HKUDS/Paper2Slides) project.

The current whiteboard-style editable PPTX flow is a modification and extension of that prior foundation, not an original from-scratch workflow. Credit for the upstream Paper2Slides direction belongs to the HKUDS team.
