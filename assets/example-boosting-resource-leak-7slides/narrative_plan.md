# Boosting Static Resource Leak Detection via LLM-based Resource-Oriented Intention Inference

## Audience
- Research discussion group reading a software engineering paper.

## Objective
- Explain why INFER ROI matters, how it works, and what evidence supports it.
- Keep the deck to exactly seven slides with a whiteboard-like reading style.

## Narrative Arc
- Start from the failure modes of conventional static detectors.
- Show the motivating observation that semantic intention is the missing interface.
- Explain the two main design blocks: intention inference and two-stage path analysis.
- End with benchmark, open-source, and ablation evidence.

## Slide List
1. Research Problem + Challenges
2. Prior Work + Observation
3. Insight + Architecture Overview
4. Detailed Design I
5. Detailed Design II
6. Evaluation I
7. Evaluation II

## Source Plan
- Reuse the paper screenshots already extracted in the workspace for direct evidence.
- Keep figures and tables close to their original wording.
- Paraphrase only enough to reduce paragraph density and fit discussion slides.

## Visual System
- White background.
- Serif title, sans-serif body.
- Mostly black text with sparse red emphasis.
- Light beige panels only where they help group content.

## Asset Plan
- Slide 1: `page1_title_abstract.png`
- Slide 2: `fig1_android_http_client.png`
- Slide 3: `fig2_approach_overview.png`
- Slide 4: `fig3_prompt_template.png` and `fig4_gpt4_answer.png`
- Slide 5: `algorithm1_two_stage_path.png`
- Slide 6: `table1_2_benchmarks.png`
- Slide 7: `table3_open_source.png`, `table4_ablation.png`, and `table5_llms_and_fig5.png`

## Editability Plan
- All titles, bullets, callouts, captions, and notes remain editable PowerPoint text.
- Paper screenshots and tables are inserted as evidence images only.
