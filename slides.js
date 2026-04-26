const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Logan Kaising";
pptx.title = "BME575 — CEO Pitch Segment";
pptx.subject = "Concept-stage, pre-clinical, clinician-supervised robotic intubation";
pptx.company = "BME575 Topics Pitch Presentation";

pptx.theme = {
  headFontFace: "Georgia",
  bodyFontFace: "Calibri",
  lang: "en-US",
};

// ---------- Theme tokens ----------
const COLORS = {
  bgDark: "0B1B2B",
  bgLight: "FFFFFF",
  textOnDark: "FFFFFF",
  textOnDarkMuted: "B7C2CE",
  textDark: "0F172A",
  textMuted: "475569",
  textFaint: "94A3B8",
  divider: "E5E7EB",
  cardBg: "F8FAFC",
  cardLine: "CBD5E1",
  accent: "0E7490",
  placeholderFill: "F1F5F9",
  placeholderLine: "94A3B8",
  placeholderFillDark: "13283D",
  placeholderLineDark: "3D5A75",
};

const FONTS = {
  head: "Georgia",
  body: "Calibri",
};

const DIMS = {
  slideW: 13.333,
  slideH: 7.5,
  marginX: 0.6,
  marginTop: 0.45,
  footerY: 7.05,
  footerRuleY: 7.0,
};

const TOTAL_SLIDES = 5;

// ---------- Helpers ----------
function addPageFurniture(slide, { sectionLabel, n, total = TOTAL_SLIDES, dark = false }) {
  const labelColor = dark ? COLORS.textOnDarkMuted : COLORS.textMuted;
  const ruleColor = dark ? COLORS.placeholderLineDark : COLORS.divider;

  // Section label, top-right
  slide.addText(sectionLabel.toUpperCase(), {
    x: DIMS.slideW - DIMS.marginX - 5.0,
    y: DIMS.marginTop,
    w: 5.0,
    h: 0.3,
    fontFace: FONTS.body,
    fontSize: 10,
    bold: true,
    color: dark ? COLORS.accent : COLORS.accent,
    align: "right",
    charSpacing: 4,
  });

  // Hairline above footer
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX,
    y: DIMS.footerRuleY,
    w: DIMS.slideW - 2 * DIMS.marginX,
    h: 0.01,
    fill: { color: ruleColor },
    line: { color: ruleColor, width: 0 },
  });

  // Footer-left: project tag
  slide.addText("BME575 — Concept-stage robotic intubation", {
    x: DIMS.marginX,
    y: DIMS.footerY,
    w: 6.0,
    h: 0.3,
    fontFace: FONTS.body,
    fontSize: 9,
    color: labelColor,
    align: "left",
  });

  // Footer-right: counter
  const counter = `${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  slide.addText(counter, {
    x: DIMS.slideW - DIMS.marginX - 4.0,
    y: DIMS.footerY,
    w: 4.0,
    h: 0.3,
    fontFace: FONTS.body,
    fontSize: 9,
    color: labelColor,
    align: "right",
    charSpacing: 2,
  });
}

function addLabeledPlaceholder(slide, { x, y, w, h, label, dark = false, sublabel }) {
  const fill = dark ? COLORS.placeholderFillDark : COLORS.placeholderFill;
  const line = dark ? COLORS.placeholderLineDark : COLORS.placeholderLine;
  const text = dark ? COLORS.textOnDarkMuted : COLORS.textMuted;

  slide.addShape(pptx.ShapeType.rect, {
    x, y, w, h,
    fill: { color: fill },
    line: { color: line, width: 1, dashType: "dash" },
  });

  // Centered label inside placeholder
  const labelH = sublabel ? 0.35 : 0.3;
  const labelY = y + h / 2 - labelH / 2 - (sublabel ? 0.12 : 0);
  slide.addText(label, {
    x: x + 0.1,
    y: labelY,
    w: w - 0.2,
    h: labelH,
    fontFace: FONTS.body,
    fontSize: 9,
    bold: true,
    color: text,
    align: "center",
    charSpacing: 2,
  });

  if (sublabel) {
    slide.addText(sublabel, {
      x: x + 0.1,
      y: labelY + labelH,
      w: w - 0.2,
      h: 0.3,
      fontFace: FONTS.body,
      fontSize: 8,
      italic: true,
      color: text,
      align: "center",
    });
  }
}

function addEvidenceBlock(slide, { x, y, w, kicker, figure, caption, qualifier, citation }) {
  // Optional kicker above the figure (e.g., "up to")
  if (kicker) {
    slide.addText(kicker, {
      x, y,
      w, h: 0.3,
      fontFace: FONTS.body,
      fontSize: 13,
      italic: true,
      color: COLORS.textMuted,
      align: "left",
    });
  }

  const figY = kicker ? y + 0.3 : y;

  // Big figure
  slide.addText(figure, {
    x, y: figY,
    w, h: 0.95,
    fontFace: FONTS.head,
    fontSize: 44,
    bold: true,
    color: COLORS.accent,
    align: "left",
  });

  // Caption
  slide.addText(caption, {
    x, y: figY + 0.95,
    w, h: 0.85,
    fontFace: FONTS.body,
    fontSize: 14,
    color: COLORS.textDark,
    align: "left",
    valign: "top",
  });

  // Qualifier line
  slide.addText(qualifier, {
    x, y: figY + 1.85,
    w, h: 0.35,
    fontFace: FONTS.body,
    fontSize: 11,
    bold: true,
    color: COLORS.textMuted,
    align: "left",
    charSpacing: 2,
  });

  // Citation
  slide.addText(citation, {
    x, y: figY + 2.2,
    w, h: 0.3,
    fontFace: FONTS.body,
    fontSize: 9,
    italic: true,
    color: COLORS.textFaint,
    align: "left",
  });
}

function addTeamColumn(slide, { x, w, name, role, workstream, placeholderLabel }) {
  const photoY = 1.55;
  const photoH = 1.6;

  addLabeledPlaceholder(slide, {
    x, y: photoY, w, h: photoH,
    label: placeholderLabel,
  });

  // Name
  slide.addText(name, {
    x: x - 0.05, y: photoY + photoH + 0.18,
    w: w + 0.1, h: 0.4,
    fontFace: FONTS.head,
    fontSize: 16,
    bold: true,
    color: COLORS.textDark,
    align: "center",
  });

  // Role keyword (accent)
  slide.addText(role, {
    x: x - 0.05, y: photoY + photoH + 0.6,
    w: w + 0.1, h: 0.32,
    fontFace: FONTS.body,
    fontSize: 11,
    bold: true,
    color: COLORS.accent,
    align: "center",
    charSpacing: 1,
  });

  // Workstream phrase
  slide.addText(workstream, {
    x: x - 0.05, y: photoY + photoH + 0.95,
    w: w + 0.1, h: 1.2,
    fontFace: FONTS.body,
    fontSize: 12,
    color: COLORS.textMuted,
    align: "center",
    valign: "top",
  });
}

function addSpeakerNotes(slide, text) {
  slide.addNotes(text);
}

// ---------- Icon helper (lucide-static → sharp → PNG data URI) ----------
const LUCIDE_DIR = path.join(__dirname, "node_modules", "lucide-static", "icons");

async function renderIconDataUri(name, hexColor, sizePx = 96) {
  const filePath = path.join(LUCIDE_DIR, `${name}.svg`);
  let svg = fs.readFileSync(filePath, "utf8");
  // lucide-static SVGs use stroke="currentColor"; recolor by replacing it.
  svg = svg.replace(/currentColor/g, hexColor);
  const pngBuffer = await sharp(Buffer.from(svg))
    .resize(sizePx, sizePx)
    .png()
    .toBuffer();
  return `data:image/png;base64,${pngBuffer.toString("base64")}`;
}

function addIcon(slide, { x, y, size = 0.28, dataUri }) {
  slide.addImage({ data: dataUri, x, y, w: size, h: size });
}

// =============================================================
// SLIDE 1 — Executive Overview (LIGHT)
// =============================================================
// Path the build will look for if a real concept-rendering image is supplied.
// Drop a PNG/JPG at this path (any of the listed extensions) and it will be
// embedded automatically. No other slides.js changes required.
const CONCEPT_IMAGE_CANDIDATES = [
  "assets/concept-rendering.png",
  "assets/concept-rendering.jpg",
  "assets/concept-rendering.jpeg",
  "assets/concept-rendering.webp",
  "concept-rendering.png",
  "concept-rendering.jpg",
];

function findConceptImage() {
  for (const rel of CONCEPT_IMAGE_CANDIDATES) {
    const abs = path.join(__dirname, rel);
    if (fs.existsSync(abs)) return abs;
  }
  return null;
}

function buildSlide1_Executive(icons) {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bgLight };

  addPageFurniture(slide, {
    sectionLabel: "Executive Overview",
    n: 1,
    dark: false,
  });

  // ----- Two-column geometry -----
  const leftX = DIMS.marginX;            // 0.6
  const leftW = 6.6;
  const colGutter = 0.4;
  const rightX = leftX + leftW + colGutter;                 // 7.6
  const rightW = DIMS.slideW - rightX - DIMS.marginX;       // ~5.13

  // ----- LEFT COLUMN -----

  // (1) Scale / relevance eyebrow — Step 8 idea unit #2
  slide.addText(
    "~15M U.S. INTUBATIONS / YEAR  ·  OR  ·  ICU  ·  ED  ·  PREHOSPITAL",
    {
      x: leftX, y: 0.95,
      w: leftW, h: 0.3,
      fontFace: FONTS.body,
      fontSize: 10,
      bold: true,
      color: COLORS.accent,
      align: "left",
      charSpacing: 2,
    }
  );

  // (2) Headline / hook — Step 8 idea unit #1
  slide.addText("Securing the airway is measured in seconds, not minutes.", {
    x: leftX, y: 1.35,
    w: leftW, h: 1.85,
    fontFace: FONTS.head,
    fontSize: 32,
    bold: true,
    color: COLORS.textDark,
    align: "left",
    valign: "top",
  });

  // (3) Bounded venture sub-thesis — Step 8 idea unit #3
  slide.addText(
    "A concept-stage, pre-clinical, clinician-supervised robotic intubation system.",
    {
      x: leftX, y: 3.25,
      w: leftW, h: 0.85,
      fontFace: FONTS.body,
      fontSize: 16,
      italic: true,
      color: COLORS.accent,
      align: "left",
      valign: "top",
    }
  );

  // (4) Distinctive solution thesis — Step 8 idea unit #4
  slide.addText(
    "Designed to address the execution layer of tube placement by combining a flexible robotic manipulator, real-time perception, and closed-loop control — with the clinician in supervisory control throughout.",
    {
      x: leftX, y: 4.2,
      w: leftW, h: 1.25,
      fontFace: FONTS.body,
      fontSize: 13,
      color: COLORS.textDark,
      align: "left",
      valign: "top",
    }
  );

  // (5) Architecture chips — reinforce idea unit #4 with selective icons
  const chipY = 5.65;
  const chipH = 0.5;
  const chipGutter = 0.18;
  const chipW = (leftW - 2 * chipGutter) / 3;
  const chips = [
    { iconKey: "wrench", label: "Robotic manipulator" },
    { iconKey: "eye", label: "Real-time perception" },
    { iconKey: "gitMerge", label: "Closed-loop control" },
  ];
  chips.forEach((c, i) => {
    const cx = leftX + i * (chipW + chipGutter);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: cx, y: chipY, w: chipW, h: chipH,
      rectRadius: 0.08,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardLine, width: 0.75 },
    });
    addIcon(slide, {
      x: cx + 0.18,
      y: chipY + (chipH - 0.28) / 2,
      size: 0.28,
      dataUri: icons[c.iconKey],
    });
    slide.addText(c.label, {
      x: cx + 0.55,
      y: chipY,
      w: chipW - 0.65,
      h: chipH,
      fontFace: FONTS.body,
      fontSize: 11,
      bold: true,
      color: COLORS.textDark,
      align: "left",
      valign: "middle",
    });
  });

  // ----- RIGHT COLUMN — single concept-rendering slot -----
  const slotY = 1.0;
  const slotH = 4.7;
  const conceptPath = findConceptImage();
  if (conceptPath) {
    slide.addImage({
      path: conceptPath,
      x: rightX, y: slotY, w: rightW, h: slotH,
      sizing: { type: "contain", w: rightW, h: slotH },
    });
  } else {
    addLabeledPlaceholder(slide, {
      x: rightX, y: slotY, w: rightW, h: slotH,
      label: "CONCEPT RENDERING SLOT",
      sublabel: "drop image at same x / y / w / h",
    });
  }

  // Caption beneath image slot — required on-slide concept-rendering label
  slide.addText("Concept rendering — not final device.", {
    x: rightX, y: slotY + slotH + 0.15,
    w: rightW, h: 0.35,
    fontFace: FONTS.body,
    fontSize: 11,
    italic: true,
    color: COLORS.textMuted,
    align: "center",
  });

  addSpeakerNotes(
    slide,
    [
      "TIMING: ~80 seconds. Open with the time-pressure frame, not a hard countdown.",
      "",
      "Spoken outline:",
      "Endotracheal intubation isn't a procedure that gives clinicians the luxury of time. After a critically ill patient is induced and paralyzed, the airway has to be secured in a window measured in seconds, not minutes — because the patient cannot breathe spontaneously, and oxygen reserve falls quickly. In the settings where this matters most — the ICU, the ED, prehospital care — that compressed timeline is often the working reality.",
      "",
      "For people who don't do this every day, the procedure itself is straightforward to describe. A clinician places a breathing tube through the vocal cords into the trachea to secure the airway and support ventilation. It happens roughly 15 million times a year in the United States, across operating rooms, ICUs, emergency departments, and in the field. The field's biggest recent advance — video laryngoscopy — has given clinicians a clearer view of the airway than the older direct technique. That has genuinely helped. But it has also revealed something important: even with the better view, and even in experienced hands, a meaningful share of first attempts still fails. The remaining bottleneck isn't how reliably the clinician sees the airway. It's the physical act of placing the tube.",
      "",
      "That gap is what our venture exists to address. We are a concept-stage medtech company developing a clinician-supervised robotic intubation system. The architecture combines three things: a flexible robotic manipulator that helps advance the tube through a curved, variable airway; a perception layer that identifies anatomical landmarks in real time; and a closed-loop controller that adjusts motion based on what's seen. The clinician stays in supervisory control throughout. What the system handles is the fine-grained physical navigation that today depends almost entirely on individual manual skill.",
      "",
      "We are pre-clinical, and we are honest about that.",
      "",
      "EMPHASIZE: 'measured in seconds, not minutes'; 'concept-stage, pre-clinical, clinician-supervised'; the gap is execution, not visualization.",
      "",
      "DO NOT SAY: 'fully autonomous', 'AI-powered', 'eliminates human error', 'clinically ready', 'validated', 'replaces the clinician', 'first ever'.",
      "",
      "Sources for orientation numbers (in case asked): ~15M intubations/year — Durbin, Respiratory Care 2014; J Acute Med 2017 (defensible range 13–20M).",
    ].join("\n")
  );
}

// =============================================================
// SLIDE 2 — Team (LIGHT)
// =============================================================
function buildSlide2_Team() {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bgLight };

  addPageFurniture(slide, { sectionLabel: "Team", n: 2 });

  slide.addText("Five workstreams, five owners.", {
    x: DIMS.marginX, y: 0.85,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.6,
    fontFace: FONTS.head,
    fontSize: 28,
    bold: true,
    color: COLORS.textDark,
  });

  const team = [
    {
      placeholderLabel: "HEADSHOT PLACEHOLDER\nLogan",
      name: "Logan Kaising",
      role: "CEO",
      workstream: "Clinical framing,\nventure story,\noverall execution.",
    },
    {
      placeholderLabel: "HEADSHOT PLACEHOLDER\nJiayi",
      name: "Jiayi Cao",
      role: "CTO",
      workstream: "Manipulator, perception,\nclosed-loop control.",
    },
    {
      placeholderLabel: "HEADSHOT PLACEHOLDER\nTyler",
      name: "Tyler Mackey",
      role: "Product / R&D",
      workstream: "Product development, V&V,\nhuman factors across settings.",
    },
    {
      placeholderLabel: "HEADSHOT PLACEHOLDER\nKoosha",
      name: "Koosha Kamiri",
      role: "Business / Strategy",
      workstream: "Customer, end user, market,\npricing, reimbursement.",
    },
    {
      placeholderLabel: "HEADSHOT PLACEHOLDER\nAli",
      name: "Ali Fardoost",
      role: "Regulatory / Execution",
      workstream: "Classification, software evidence,\ntranslation pathway.",
    },
  ];

  const cols = team.length;
  const gutter = 0.25;
  const totalW = DIMS.slideW - 2 * DIMS.marginX;
  const colW = (totalW - (cols - 1) * gutter) / cols;
  team.forEach((m, i) => {
    addTeamColumn(slide, {
      x: DIMS.marginX + i * (colW + gutter),
      w: colW,
      ...m,
    });
  });

  // One subtle takeaway line beneath the columns
  slide.addText(
    "The structure of the team mirrors the structure of the device.",
    {
      x: DIMS.marginX, y: 6.4,
      w: DIMS.slideW - 2 * DIMS.marginX, h: 0.4,
      fontFace: FONTS.body,
      fontSize: 13,
      italic: true,
      color: COLORS.textMuted,
      align: "center",
    }
  );

  addSpeakerNotes(
    slide,
    [
      "TIMING: ~35 seconds. Move briskly. Do not read every workstream verbatim — the slide carries the mapping.",
      "",
      "Spoken outline:",
      "I'm Logan Kaising, and I lead the venture's clinical framing, story, and overall execution. Jiayi Cao is our CTO and owns the technical architecture end to end — manipulator, perception, and the closed-loop control that ties them together. Tyler Mackey leads product development, V&V, and human factors across our target settings. Koosha Kamiri owns commercial strategy — who pays, who uses it, and how it gets reimbursed. And Ali Fardoost owns the regulatory pathway and translation plan — device classification, software evidence, and path to clinical translation.",
      "",
      "Five workstreams, five owners. The structure of the team mirrors the structure of the device.",
      "",
      "EMPHASIZE: workstream-to-task mapping. The team is organized around the actual jobs required to build and translate this device.",
      "",
      "DO NOT SAY: 'world-class', 'industry-leading', 'decades of experience', list of degrees, list of institutions, hiring plans, future advisors.",
    ].join("\n")
  );
}

// =============================================================
// SLIDE 3 — Unmet Need · Pillar 1 (LIGHT)
// =============================================================
function buildSlide3_Pillar1() {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bgLight };

  addPageFurniture(slide, { sectionLabel: "Unmet Need — 1 / 3", n: 3 });

  slide.addText("First-pass success is the clinical cliff.", {
    x: DIMS.marginX, y: 0.85,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.6,
    fontFace: FONTS.head,
    fontSize: 28,
    bold: true,
    color: COLORS.textDark,
  });

  slide.addText("Multiple attempts compound risk.", {
    x: DIMS.marginX, y: 1.5,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.4,
    fontFace: FONTS.body,
    fontSize: 16,
    italic: true,
    color: COLORS.textMuted,
  });

  // Three evidence blocks
  const blockY = 2.55;
  const gutter = 0.5;
  const blockW = (DIMS.slideW - 2 * DIMS.marginX - 2 * gutter) / 3;
  const blocks = [
    {
      kicker: "up to",
      figure: "~28%",
      caption: "of ICU intubations involve severe complications — hypoxemia, hemodynamic collapse, cardiac arrest.",
      qualifier: "ICU SETTING",
      citation: "Jaber et al., Critical Care Medicine, 2006",
    },
    {
      kicker: "approaches",
      figure: "~35%",
      caption: "first-pass failure in prehospital intubation.",
      qualifier: "PREHOSPITAL SETTING",
      citation: "Haggerty et al., Science Translational Medicine, 2025",
    },
    {
      kicker: "≥ 3 attempts",
      figure: "AOR ≈ 15.7",
      caption: "adjusted odds of complications.",
      qualifier: "MULTIPLE-ATTEMPT RISK",
      citation: "Trauma study, 2018",
    },
  ];
  blocks.forEach((b, i) => {
    addEvidenceBlock(slide, {
      x: DIMS.marginX + i * (blockW + gutter),
      y: blockY,
      w: blockW,
      ...b,
    });
  });

  // Mechanism cue (one line on slide; mechanism narrative stays in notes)
  slide.addText(
    "A missed first attempt is not a free retry — each one degrades the conditions for the next.",
    {
      x: DIMS.marginX, y: 5.5,
      w: DIMS.slideW - 2 * DIMS.marginX, h: 0.4,
      fontFace: FONTS.body,
      fontSize: 14,
      color: COLORS.textDark,
      align: "left",
    }
  );

  addSpeakerNotes(
    slide,
    [
      "TIMING: ~55 seconds. Let the numbers land — read them once, slowly, then explain the mechanism.",
      "",
      "Spoken outline:",
      "The first pillar of the unmet need is that first-pass success — succeeding on the first attempt — is still not reliable enough in the settings where failure costs the most. In the ICU, severe complications occur in up to roughly 28% of intubations: hypoxemia, hemodynamic collapse, cardiac arrest. In prehospital care, first-pass failure can approach 35%. And the data on multiple attempts is sharper still — three or more attempts carry an adjusted odds ratio of roughly 15.7 for complications.",
      "",
      "The reason matters, because it isn't just statistical, it's mechanistic. Each failed attempt actively makes the next one harder: bleeding, edema, secretions, falling oxygen, hemodynamic deterioration. A missed first attempt isn't a free retry. It's a compounding clinical event. That's why first-pass success is the endpoint that matters in these settings — and it's the endpoint our system is designed to assist.",
      "",
      "EMPHASIZE: keep the setting qualifiers intact ('in the ICU', 'in prehospital care', 'three or more attempts'). Compounding harm is mechanistic, not statistical.",
      "",
      "DO NOT SAY: do not generalize 28% to all intubations; do not present 35% as a universal failure rate; do not state AOR 15.7 without the '≥ 3 attempts' qualifier; do not introduce VL/DL evidence here.",
      "",
      "Sources: Jaber et al., Critical Care Medicine 2006 (ICU); Haggerty et al., STM 2025 (prehospital); trauma study 2018 (AOR).",
    ].join("\n")
  );
}

// =============================================================
// SLIDE 4 — Unmet Need · Pillar 2 (LIGHT)
// =============================================================
function buildSlide4_Pillar2(icons) {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bgLight };

  addPageFurniture(slide, { sectionLabel: "Unmet Need — 2 / 3", n: 4 });

  slide.addText("Seeing improved. Doing still fails.", {
    x: DIMS.marginX, y: 0.85,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.6,
    fontFace: FONTS.head,
    fontSize: 28,
    bold: true,
    color: COLORS.textDark,
  });

  slide.addText("The information layer improved. The execution layer did not.", {
    x: DIMS.marginX, y: 1.5,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.4,
    fontFace: FONTS.body,
    fontSize: 16,
    italic: true,
    color: COLORS.textMuted,
  });

  // Two-column contrast
  const colY = 2.4;
  const colH = 2.4;
  const gutter = 0.5;
  const colW = (DIMS.slideW - 2 * DIMS.marginX - gutter) / 2;

  // Left card — INFORMATION
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX, y: colY, w: colW, h: colH,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.cardLine, width: 1 },
  });
  addIcon(slide, {
    x: DIMS.marginX + 0.3,
    y: colY + 0.25,
    size: 0.28,
    dataUri: icons.eyeAccent,
  });
  slide.addText("INFORMATION", {
    x: DIMS.marginX + 0.65, y: colY + 0.25,
    w: colW - 0.95, h: 0.32,
    fontFace: FONTS.body,
    fontSize: 11,
    bold: true,
    color: COLORS.accent,
    charSpacing: 4,
    valign: "middle",
  });
  slide.addText("Video laryngoscopy gave clinicians a clearer, more reliable view of the airway than direct line-of-sight.", {
    x: DIMS.marginX + 0.3, y: colY + 0.7,
    w: colW - 0.6, h: 1.5,
    fontFace: FONTS.head,
    fontSize: 18,
    color: COLORS.textDark,
    valign: "top",
  });

  // Right card — EXECUTION
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX + colW + gutter, y: colY, w: colW, h: colH,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.cardLine, width: 1 },
  });
  addIcon(slide, {
    x: DIMS.marginX + colW + gutter + 0.3,
    y: colY + 0.25,
    size: 0.28,
    dataUri: icons.handAccent,
  });
  slide.addText("EXECUTION", {
    x: DIMS.marginX + colW + gutter + 0.65, y: colY + 0.25,
    w: colW - 0.95, h: 0.32,
    fontFace: FONTS.body,
    fontSize: 11,
    bold: true,
    color: COLORS.accent,
    charSpacing: 4,
    valign: "middle",
  });
  slide.addText("Tube placement is still a manual, time-pressured task — through a curved, variable airway, often in high-acuity conditions.", {
    x: DIMS.marginX + colW + gutter + 0.3, y: colY + 0.7,
    w: colW - 0.6, h: 1.5,
    fontFace: FONTS.head,
    fontSize: 18,
    color: COLORS.textDark,
    valign: "top",
  });

  // Comparison strip — qualifier ON-SLIDE (carry-forward constraint)
  const stripY = 5.25;
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX, y: stripY,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 1.25,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.accent, width: 1 },
  });
  slide.addText("Among experienced anaesthetists:", {
    x: DIMS.marginX + 0.4, y: stripY + 0.18,
    w: 6.0, h: 0.35,
    fontFace: FONTS.body,
    fontSize: 12,
    bold: true,
    italic: true,
    color: COLORS.textMuted,
  });
  slide.addText(
    [
      { text: "VL ~95%", options: { fontFace: FONTS.head, fontSize: 24, bold: true, color: COLORS.accent } },
      { text: "   vs.   ", options: { fontFace: FONTS.body, fontSize: 16, color: COLORS.textMuted } },
      { text: "DL ~90%", options: { fontFace: FONTS.head, fontSize: 24, bold: true, color: COLORS.textDark } },
      { text: "   first-pass success", options: { fontFace: FONTS.body, fontSize: 16, color: COLORS.textDark } },
    ],
    {
      x: DIMS.marginX + 0.4, y: stripY + 0.55,
      w: DIMS.slideW - 2 * DIMS.marginX - 0.8, h: 0.5,
    }
  );
  slide.addText("Even with the best available view, residual failure remains in expert hands.   Carvalho et al., Anaesthesia, 2024", {
    x: DIMS.marginX + 0.4, y: stripY + 0.95,
    w: DIMS.slideW - 2 * DIMS.marginX - 0.8, h: 0.3,
    fontFace: FONTS.body,
    fontSize: 10,
    italic: true,
    color: COLORS.textFaint,
  });

  addSpeakerNotes(
    slide,
    [
      "TIMING: ~50 seconds. Be respectful — do not argue against video laryngoscopy.",
      "",
      "Spoken outline:",
      "The second pillar is that today's tools have improved the information layer of the procedure without solving the execution layer. Video laryngoscopy is a real advance, with strong randomized and meta-analytic evidence behind it. Among experienced anaesthetists, VL gets first-pass success to roughly 95%, compared with about 90% for direct laryngoscopy. We are not arguing against video laryngoscopy — it works.",
      "",
      "But notice where that residual 5% sits: in expert hands, with the best available view of the airway. The unmet need this exposes isn't 'we need a better camera.' It is an execution-layer technology that can translate visual information into controlled tube placement. Closing that loop is exactly what our system is designed to do — the perception layer doesn't just inform the clinician's hand, it informs the controller's motion.",
      "",
      "EMPHASIZE: 'experienced anaesthetists' qualifier; the residual gap is execution, not visualization; we are crediting VL, not opposing it.",
      "",
      "DO NOT SAY: that VL has failed, is inadequate, or should be replaced; do not omit the 'experienced anaesthetists' qualifier; do not exaggerate the 5-point delta.",
      "",
      "Source: Carvalho et al., Anaesthesia 2024. Backup anchors: DEVICE trial (Prekker et al., NEJM 2023); Cochrane 2024 (RR 0.41 for failed intubation).",
    ].join("\n")
  );
}

// =============================================================
// SLIDE 5 — Unmet Need · Pillar 3 + Synthesis (LIGHT)
// =============================================================
function buildSlide5_Pillar3() {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bgLight };

  addPageFurniture(slide, { sectionLabel: "Unmet Need — 3 / 3", n: 5 });

  slide.addText("Skill dependence is structural.", {
    x: DIMS.marginX, y: 0.85,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.6,
    fontFace: FONTS.head,
    fontSize: 28,
    bold: true,
    color: COLORS.textDark,
  });

  slide.addText("The clinicians who face the hardest airways often have the fewest opportunities to maintain peak manual skill on this specific procedure.", {
    x: DIMS.marginX, y: 1.5,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 0.5,
    fontFace: FONTS.body,
    fontSize: 14,
    italic: true,
    color: COLORS.textMuted,
  });

  // Two-stat comparison
  const statY = 2.45;
  const statH = 2.0;
  const gutter = 0.5;
  const statW = (DIMS.slideW - 2 * DIMS.marginX - gutter) / 2;

  // Left — proficiency target
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX, y: statY, w: statW, h: statH,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.cardLine, width: 1 },
  });
  slide.addText("PROFICIENCY TARGET", {
    x: DIMS.marginX + 0.4, y: statY + 0.2,
    w: statW - 0.8, h: 0.3,
    fontFace: FONTS.body, fontSize: 10, bold: true, color: COLORS.textMuted,
    charSpacing: 4,
  });
  slide.addText("~150", {
    x: DIMS.marginX + 0.4, y: statY + 0.55,
    w: statW - 0.8, h: 0.95,
    fontFace: FONTS.head, fontSize: 60, bold: true, color: COLORS.accent,
  });
  slide.addText("supervised intubations to reach roughly 95% proficiency.", {
    x: DIMS.marginX + 0.4, y: statY + 1.5,
    w: statW - 0.8, h: 0.45,
    fontFace: FONTS.body, fontSize: 14, color: COLORS.textDark,
  });

  // Right — typical exposure
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX + statW + gutter, y: statY, w: statW, h: statH,
    fill: { color: COLORS.cardBg },
    line: { color: COLORS.cardLine, width: 1 },
  });
  slide.addText("TYPICAL EXPOSURE", {
    x: DIMS.marginX + statW + gutter + 0.4, y: statY + 0.2,
    w: statW - 0.8, h: 0.3,
    fontFace: FONTS.body, fontSize: 10, bold: true, color: COLORS.textMuted,
    charSpacing: 4,
  });
  slide.addText("~10 / yr", {
    x: DIMS.marginX + statW + gutter + 0.4, y: statY + 0.55,
    w: statW - 0.8, h: 0.95,
    fontFace: FONTS.head, fontSize: 60, bold: true, color: COLORS.textDark,
  });
  slide.addText("median for emergency physicians.", {
    x: DIMS.marginX + statW + gutter + 0.4, y: statY + 1.5,
    w: statW - 0.8, h: 0.45,
    fontFace: FONTS.body, fontSize: 14, color: COLORS.textDark,
  });

  // Variable conditions — small label row
  slide.addText(
    "Variable conditions: anatomy   ·   pathology   ·   lighting   ·   secretions   ·   acuity",
    {
      x: DIMS.marginX, y: 4.7,
      w: DIMS.slideW - 2 * DIMS.marginX, h: 0.35,
      fontFace: FONTS.body,
      fontSize: 11,
      italic: true,
      color: COLORS.textFaint,
      align: "center",
      charSpacing: 2,
    }
  );

  // Synthesis line
  slide.addShape(pptx.ShapeType.rect, {
    x: DIMS.marginX, y: 5.4,
    w: DIMS.slideW - 2 * DIMS.marginX, h: 1.3,
    fill: { color: COLORS.bgDark },
    line: { color: COLORS.bgDark, width: 0 },
  });
  slide.addText("First-pass reliability   ·   seeing vs. doing   ·   structural skill dependence", {
    x: DIMS.marginX + 0.4, y: 5.55,
    w: DIMS.slideW - 2 * DIMS.marginX - 0.8, h: 0.4,
    fontFace: FONTS.body,
    fontSize: 13,
    bold: true,
    color: COLORS.textOnDarkMuted,
    charSpacing: 3,
  });
  slide.addText("The durable answer has to be at the execution layer — under clinician supervision.", {
    x: DIMS.marginX + 0.4, y: 6.0,
    w: DIMS.slideW - 2 * DIMS.marginX - 0.8, h: 0.6,
    fontFace: FONTS.head,
    fontSize: 20,
    bold: true,
    color: COLORS.textOnDark,
  });

  addSpeakerNotes(
    slide,
    [
      "TIMING: ~70 seconds (~60s pillar + ~5s synthesis + ~10s handoff). Do not rush the synthesis.",
      "",
      "Spoken outline (Pillar 3):",
      "The third pillar is that intubation remains structurally skill-dependent in a way that more training, on its own, has not closed. The literature suggests it takes on the order of 150 supervised intubations to reach about 95% proficiency. But emergency physicians, on average, perform only around 10 a year. The clinicians most likely to face the hardest airways — in the field, in the ED, on overnight ICU calls — are also the clinicians least likely to maintain peak manual skill on this specific procedure. Outcomes also depend on patient anatomy, airway pathology, lighting, and clinical conditions — variables no training program controls for. Our system is designed to make tube-placement execution more reproducible under clinician supervision, so the outcome depends less on how many intubations a particular clinician happened to perform last month.",
      "",
      "Synthesis (~5s):",
      "So when we talk about an unmet need, we are talking about three connected ones: first-pass success that isn't reliable enough where it matters most; tools that have improved seeing without fully solving doing; and a procedure structurally tied to a manual skill unevenly distributed across exactly the highest-risk settings. The durable improvement has to come at the execution layer, and it has to keep the clinician in supervisory control.",
      "",
      "CTO handoff (spoken only — not on slide, ~10s):",
      "To explain how the current standard breaks down step by step, what the future state looks like in practice, and how our architecture closes the loop, I'll hand it to our CTO, Jiayi.",
      "",
      "EMPHASIZE: this is structural, not a clinician-competence problem; respect for clinicians; supervised assistance, not replacement.",
      "",
      "DO NOT SAY: 'the math doesn't close', 'training is useless', anything implying clinicians are careless or replaceable; do not pre-empt CTO with workflow steps, manipulator kinematics, ML architecture, or regulatory pathway.",
      "",
      "Sources: anaesthesia education literature (~150 supervised intubations); EM literature (~10/year median).",
    ].join("\n")
  );
}

// ---------- Build ----------
async function build() {
  // Pre-render all icons to PNG data URIs (sharp is async; pptxgenjs slide
  // builders are sync, so we resolve everything up front).
  const icons = {
    wrench: await renderIconDataUri("wrench", `#${COLORS.accent}`),
    eye: await renderIconDataUri("eye", `#${COLORS.accent}`),
    gitMerge: await renderIconDataUri("git-merge", `#${COLORS.accent}`),
    eyeAccent: await renderIconDataUri("eye", `#${COLORS.accent}`),
    handAccent: await renderIconDataUri("hand", `#${COLORS.accent}`),
  };

  buildSlide1_Executive(icons);
  buildSlide2_Team();
  buildSlide3_Pillar1();
  buildSlide4_Pillar2(icons);
  buildSlide5_Pillar3();

  const fileName = await pptx.writeFile({ fileName: "output.pptx" });
  console.log(`Wrote ${fileName}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
