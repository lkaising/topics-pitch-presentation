const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";

pptx.author = "Logan Kaising";

pptx.theme = {
  headFontFace: "Georgia",
  bodyFontFace: "Calibri",
  lang: "en-US",
};

let slide = pptx.addSlide();
slide.background = { color: "111827" };

slide.addText("BME575 Topics Pitch Presentation", {
  x: 0.8,
  y: 1.5,
  w: 11.0,
  h: 0.6,
  fontFace: "Georgia",
  fontSize: 32,
  bold: true,
  color: "FFFFFF",
});

slide.addText("Environment test slide", {
  x: 0.8,
  y: 2.3,
  w: 10.5,
  h: 0.4,
  fontFace: "Calibri",
  fontSize: 18,
  color: "D1D5DB",
});

slide.addShape(pptx.ShapeType.roundRect, {
  x: 0.8,
  y: 3.2,
  w: 4.5,
  h: 1.0,
  rectRadius: 0.1,
  fill: { color: "2563EB" },
  line: { color: "2563EB" },
});

slide.addText("PptxGenJS build OK", {
  x: 1.05,
  y: 3.48,
  w: 4.0,
  h: 0.35,
  fontFace: "Calibri",
  fontSize: 18,
  bold: true,
  color: "FFFFFF",
  align: "center",
});

pptx.writeFile({ fileName: "output.pptx" });
