const fs = await import("node:fs/promises");
const path = await import("node:path");
const { fileURLToPath } = await import("node:url");
const { Presentation, PresentationFile } = await import("@oai/artifact-tool");

const W = 1280;
const H = 720;
const BUILD_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(BUILD_DIR, "..");

const DECK_ID = "boosting-resource-leak-paper2slides-7slides";
const OUT_DIR = ROOT_DIR;
const SCRATCH_DIR = ROOT_DIR;
const PREVIEW_DIR = path.join(SCRATCH_DIR, "preview");
const VERIFICATION_DIR = path.join(SCRATCH_DIR, "verification");
const ASSET_DIR = path.join(SCRATCH_DIR, "assets");

const WHITE = "#FFFFFF";
const INK = "#101010";
const MUTED = "#6A6A6A";
const RED = "#B0302C";
const TRANSPARENT = "#00000000";

const TITLE_FACE = "Georgia";
const BODY_FACE = "Aptos";
const META_FACE = "Aptos";

async function ensureDirs() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(PREVIEW_DIR, { recursive: true });
  await fs.mkdir(VERIFICATION_DIR, { recursive: true });
}

async function readImageBlob(imagePath) {
  const bytes = await fs.readFile(imagePath);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function addText(
  slide,
  text,
  left,
  top,
  width,
  height,
  {
    size = 18,
    color = INK,
    bold = false,
    face = BODY_FACE,
    align = "left",
    valign = "top",
    autoFit = "shrinkText",
  } = {},
) {
  const box = slide.shapes.add({
    geometry: "rect",
    position: { left, top, width, height },
    fill: TRANSPARENT,
    line: { style: "solid", fill: TRANSPARENT, width: 0 },
  });
  box.text = text;
  box.text.fontSize = size;
  box.text.color = color;
  box.text.bold = bold;
  box.text.typeface = face;
  box.text.alignment = align;
  box.text.verticalAlignment = valign;
  box.text.insets = { left: 0, right: 0, top: 0, bottom: 0 };
  if (autoFit) {
    box.text.autoFit = autoFit;
  }
  return box;
}

async function addImage(slide, filename, left, top, width, height, alt) {
  const image = slide.images.add({
    blob: await readImageBlob(path.join(ASSET_DIR, filename)),
    fit: "contain",
    alt,
  });
  image.position = { left, top, width, height };
  return image;
}

function addBase(slide, slideNo, title, sourceNote) {
  slide.background.fill = WHITE;
  addText(slide, `${String(slideNo).padStart(2, "0")}`, 64, 28, 40, 18, {
    size: 11,
    face: META_FACE,
    color: RED,
    bold: true,
    valign: "middle",
    autoFit: null,
  });
  addText(slide, title, 64, 54, 1150, 42, {
    size: 28,
    face: TITLE_FACE,
    color: INK,
    bold: true,
    autoFit: null,
  });
  addText(slide, sourceNote, 64, 688, 1150, 14, {
    size: 10,
    face: META_FACE,
    color: MUTED,
    autoFit: null,
  });
}

function addNotes(slide, notes) {
  slide.speakerNotes.setText(notes);
}

async function slide1(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    1,
    "Research Problem + Challenges",
    "Evidence image: title and abstract from the paper's first page."
  );

  addText(slide, "PROBLEM", 82, 154, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Static resource leak detection still misses many bugs and still reports avoidable false alarms.\n• The target is to detect unreleased resources across diverse libraries without hand-maintained API lists.",
    82,
    184,
    434,
    62,
    { size: 16, face: BODY_FACE, color: INK }
  );

  addText(slide, "CHALLENGE 1", 82, 292, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• False negatives arise from incomplete predefined acquire/release APIs.\n• Industrial tools mainly cover common JDK and Android resources.\n• Emerging or less common libraries stay invisible unless rules are added manually.",
    82,
    322,
    434,
    112,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "CHALLENGE 2", 82, 482, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• False positives come from incomplete reachability validation.\n• Existing analyses often key on null checks only.\n• Real code also validates resource reachability through API calls such as isClosed() or isDisabled().",
    82,
    512,
    434,
    104,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "page1_title_abstract.png",
    574,
    144,
    642,
    430,
    "Title and abstract screenshot"
  );
  addText(
    slide,
    "Headline takeaway: the bottleneck is not control-flow analysis alone; it is the missing semantic interface for acquisition, release, and reachability.",
    574,
    594,
    642,
    46,
    { size: 16, face: BODY_FACE, color: RED, autoFit: null }
  );

  addNotes(slide, "Open with the paper's problem statement and the two failure modes: incomplete API coverage and incomplete reachability validation.");
}

async function slide2(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    2,
    "Prior Work + Observation",
    "Evidence image: motivating AndroidHttpClient example."
  );

  addText(slide, "PRIOR WORK", 82, 162, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Most static detectors follow the same recipe.\n• Resolve API signatures and match them against predefined acquire/release pairs.\n• Scan control-flow paths for missing release calls.\n• Approximate reachability with null-check patterns.\n• The pipeline is cheap and scalable, but its coverage is only as good as the manual rules behind it.",
    82,
    192,
    434,
    136,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "OBSERVATION", 82, 384, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• The motivating example exposes the missing semantic layer.\n• AndroidHttpClient.newInstance(...) clearly acquires a client, and close() releases it.\n• The signal comes from names, surrounding HTTP context, and developer intent, not from a predefined rule entry.\n• The same idea applies to reachability checks that are not written as x != null.",
    82,
    414,
    434,
    150,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "fig1_android_http_client.png",
    574,
    156,
    642,
    410,
    "Figure 1 motivating example"
  );
  addText(
    slide,
    "Observation: semantic understanding can recover resource intentions even when API-pair rules do not exist.",
    574,
    592,
    642,
    42,
    { size: 16, face: BODY_FACE, color: RED, autoFit: null }
  );

  addNotes(slide, "Use Figure 1 to explain why mechanical API matching is insufficient and why semantics matter.");
}

async function slide3(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    3,
    "Insight + Architecture Overview",
    "Evidence image: Figure 2 approach overview."
  );

  addText(slide, "INSIGHT", 82, 170, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• LLMs and static analysis cover different weaknesses.\n• LLMs infer resource-oriented intentions from code semantics and background knowledge.\n• Static analysis keeps the final decision path-aware and reproducible.\n• The combination avoids treating the LLM as an end-to-end bug oracle.",
    82,
    200,
    394,
    150,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "ARCHITECTURE", 82, 444, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Code snippet -> prompt -> ACQ / REL / VAL expressions -> path analysis -> resource leak report.",
    82,
    474,
    394,
    68,
    { size: 17, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "fig2_approach_overview.png",
    536,
    156,
    680,
    394,
    "Figure 2 approach overview"
  );
  addText(
    slide,
    "Central design choice: the LLM outputs structured intentions, and static analysis consumes them as a narrow interface.",
    536,
    582,
    680,
    42,
    { size: 16, face: BODY_FACE, color: RED, autoFit: null }
  );

  addNotes(slide, "Explain Figure 2 as a contract between semantic inference and deterministic analysis.");
}

async function slide4(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    4,
    "Detailed Design I: LLM-Based Intention Inference",
    "Evidence images: prompt template and a GPT-4 answer."
  );

  addText(slide, "ACQ", 82, 166, 120, 16, {
    size: 17,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• ACQ(var, lineno) marks the statement that acquires a leakable resource.\n• The model reasons over object types, API names, and local context instead of consulting a fixed API catalog.",
    82,
    194,
    418,
    84,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "REL", 82, 330, 120, 16, {
    size: 17,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• REL(var, lineno) marks the release operation for that resource.\n• This lets the analysis reason over matching behavior even when the API pair was unseen during rule engineering.",
    82,
    358,
    418,
    84,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "VAL", 82, 494, 120, 16, {
    size: 17,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• VAL(var, lineno) captures branch conditions that validate whether the resource is still reachable.\n• This is what allows the method to prune false-alarm paths later.",
    82,
    522,
    418,
    84,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "fig3_prompt_template.png",
    564,
    150,
    622,
    250,
    "Figure 3 prompt template"
  );
  await addImage(
    slide,
    "fig4_gpt4_answer.png",
    564,
    430,
    622,
    166,
    "Figure 4 example model answer"
  );
  addText(
    slide,
    "The model output is useful because it is structured enough to become program-analysis input, not just free-form explanation.",
    564,
    612,
    622,
    28,
    { size: 15, face: BODY_FACE, color: RED, autoFit: null }
  );

  addNotes(slide, "Walk through ACQ, REL, and VAL, then point to the prompt-template screenshot and the example answer.");
}

async function slide5(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    5,
    "Detailed Design II: Two-Stage Path Analysis",
    "Evidence image: Algorithm 1 from the paper."
  );

  addText(slide, "PATH ENUMERATION", 82, 168, 160, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Construct CFGs and enumerate pruned control-flow paths.\n• The paper explicitly prunes loop expansion and resource-independent branches to keep the path set manageable.",
    82,
    196,
    394,
    74,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "STAGE 1", 82, 322, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Single-path analysis walks each path and updates a counter with ACQ and REL.\n• A path stays risky when acquisition is not balanced by release on that path.",
    82,
    350,
    394,
    88,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "STAGE 2", 82, 490, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Cross-path analysis revisits branch nodes with VAL intentions and propagates reachability evidence.\n• Completely risky branches can be pruned when they correspond to unreachable states.",
    82,
    518,
    394,
    96,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "algorithm1_two_stage_path.png",
    560,
    138,
    632,
    520,
    "Algorithm 1"
  );
  addText(
    slide,
    "Design intuition: use the LLM for semantic coverage, then use path analysis to suppress false positives.",
    560,
    666,
    632,
    20,
    { size: 14, face: BODY_FACE, color: RED, autoFit: null }
  );

  addNotes(slide, "This slide is the algorithmic core: path enumeration, single-path marking, then cross-path pruning with VAL.");
}

async function slide6(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    6,
    "Evaluation I: Benchmarks and Main Results",
    "Evidence image: benchmark tables on DroidLeaks and JLeaks."
  );

  addText(slide, "HEADLINE", 64, 142, 120, 16, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• 59.3% bug detection on DroidLeaks with 18.6% false alarm rate.\n• 62.5% bug detection on JLeaks with 19.5% false alarm rate.\n• The method finds 14 to 485 more bugs than industrial baselines across the two datasets.\n• The claim is not perfect detection; it is a better bug-detection / false-alarm trade-off.",
    64,
    172,
    1152,
    92,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "table1_2_benchmarks.png",
    214,
    294,
    852,
    320,
    "Table I and Table II benchmark results"
  );
  addText(
    slide,
    "Key evidence: F1 reaches 0.667 on DroidLeaks and 0.687 on JLeaks while recovering many bugs that rule-based baselines miss.",
    170,
    632,
    940,
    26,
    { size: 15, face: BODY_FACE, color: RED, align: "center", autoFit: null }
  );

  addNotes(slide, "Benchmark slide: headline metrics first, then the original tables as evidence.");
}

async function slide7(presentation) {
  const slide = presentation.slides.add();
  addBase(
    slide,
    7,
    "Evaluation II: Open-Source, Ablation, and Generalizability",
    "Evidence images: Table III, Table IV, and Table V plus Figure 5."
  );

  addText(slide, "OPEN-SOURCE", 82, 162, 220, 20, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• On 200 real-world methods, INFER ROI reports 29 previously unknown resource leaks.\n• Seven were confirmed by developers at submission time, showing the method is not only benchmark-tuned.",
    82,
    190,
    424,
    84,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "ABLATION", 82, 328, 220, 20, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Pure LLM-based leak detection improves with chain-of-thought, but the full method still wins.\n• The gain comes from combining intention inference with static path reasoning, not from replacing one with the other.",
    82,
    356,
    424,
    88,
    { size: 15, face: BODY_FACE, color: INK }
  );

  addText(slide, "GENERALIZABILITY", 82, 494, 240, 20, {
    size: 16,
    face: META_FACE,
    color: RED,
    bold: true,
    autoFit: null,
  });
  addText(
    slide,
    "• Intention inference reaches 74.6% precision and 81.8% recall.\n• Resource-type coverage stays above 60% in both datasets.\n• Remaining misses often come from wrong or missing intentions in hard cases such as lifecycle-heavy code.",
    82,
    522,
    424,
    96,
    { size: 15, face: BODY_FACE, color: INK }
  );

  await addImage(
    slide,
    "table3_open_source.png",
    574,
    144,
    642,
    116,
    "Table III open-source scanning"
  );
  await addImage(
    slide,
    "table4_ablation.png",
    574,
    286,
    642,
    122,
    "Table IV ablation"
  );
  await addImage(
    slide,
    "table5_llms_and_fig5.png",
    574,
    438,
    642,
    186,
    "Table V and Figure 5"
  );

  addNotes(slide, "Close on the broader evidence: real bugs, ablation, and transfer across LLMs, plus the paper's own discussion of current limits.");
}

async function saveBlob(blob, filePath) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  await fs.writeFile(filePath, bytes);
}

async function exportDeck(presentation) {
  const previews = [];
  for (let i = 0; i < presentation.slides.items.length; i += 1) {
    const slide = presentation.slides.items[i];
    const png = await presentation.export({ slide, format: "png", scale: 1 });
    const previewPath = path.join(PREVIEW_DIR, `slide-${String(i + 1).padStart(2, "0")}.png`);
    await saveBlob(png, previewPath);
    previews.push(previewPath);
  }

  const pptx = await PresentationFile.exportPptx(presentation);
  const pptxPath = path.join(OUT_DIR, "boosting-resource-leak-paper2slides-7slides.pptx");
  await pptx.save(pptxPath);

  await fs.writeFile(
    path.join(VERIFICATION_DIR, "summary.json"),
    JSON.stringify(
      {
        deckId: DECK_ID,
        slideCount: presentation.slides.count,
        previewCount: previews.length,
        pptxPath,
      },
      null,
      2,
    ),
    "utf8",
  );

  return pptxPath;
}

await ensureDirs();
const presentation = Presentation.create({ slideSize: { width: W, height: H } });
await slide1(presentation);
await slide2(presentation);
await slide3(presentation);
await slide4(presentation);
await slide5(presentation);
await slide6(presentation);
await slide7(presentation);
const output = await exportDeck(presentation);
console.log(output);
