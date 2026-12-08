import assert from "node:assert/strict";
import test from "node:test";
import { build, clampDuration, parseExampleId, shotCountFor } from "../js/prompt.js";

const kettle = {
  product: "Lumen pour-over kettle",
  category: "home coffee",
  benefit: "a steady pour that does not flood the grounds",
  audience: "home baristas",
  style: "lifestyle",
  duration: 8,
  ratio: "9:16",
  camera: "push-in",
  lighting: "daylight",
  mood: "calm",
  language: "en",
};

test("duration clamps to 5–15 and shot count follows the bands", () => {
  assert.equal(clampDuration(4), 5);
  assert.equal(clampDuration(15), 15);
  assert.equal(clampDuration(16), 15);
  assert.equal(clampDuration("8"), 8);
  assert.equal(clampDuration("nope"), 8);
  assert.equal(clampDuration(""), 8);
  assert.equal(clampDuration(null), 8);
  assert.equal(shotCountFor(5), 3);
  assert.equal(shotCountFor(6), 3);
  assert.equal(shotCountFor(7), 4);
  assert.equal(shotCountFor(10), 4);
  assert.equal(shotCountFor(11), 5);
  assert.equal(shotCountFor(15), 5);
});

test("shot times are contiguous and sum to the duration", () => {
  for (const duration of [5, 6, 7, 8, 10, 11, 15]) {
    const { shots, brief } = build({ ...kettle, duration, style: "studio" });
    assert.equal(shots.length, shotCountFor(duration));
    assert.equal(shots[0].start, 0);
    assert.equal(shots.at(-1).end, brief.duration);
    for (let i = 0; i < shots.length; i += 1) {
      assert.ok(shots[i].end > shots[i].start);
      if (i > 0) assert.equal(shots[i].start, shots[i - 1].end);
    }
  }
});

test("style picks a 3, 4, or 5 beat pattern", () => {
  const three = build({ ...kettle, style: "studio", duration: 5 });
  assert.deepEqual(
    three.shots.map((shot) => shot.beat),
    ["hero", "macro", "pack"],
  );

  const four = build({ ...kettle, style: "ugc", duration: 8 });
  assert.deepEqual(
    four.shots.map((shot) => shot.beat),
    ["hook", "reveal", "demo", "cta"],
  );

  const five = build({ ...kettle, style: "lifestyle", duration: 15 });
  assert.deepEqual(
    five.shots.map((shot) => shot.beat),
    ["place", "enter", "use", "result", "close"],
  );
});

test("english prompt names the brief and stays deterministic", () => {
  const first = build(kettle);
  const second = build(kettle);
  assert.deepEqual(first, second);
  assert.equal(first.hooks.length, 3);
  assert.match(first.prompt, /Create a photoreal 8-second 9:16 product ad/);
  assert.match(first.prompt, /Lumen pour-over kettle/);
  assert.match(first.prompt, /a steady pour that does not flood the grounds/);
  assert.match(first.prompt, /slow push-in/);
  assert.match(first.prompt, /soft daylight/);
  assert.match(first.prompt, /Optional voiceover: "Home baristas: meet Lumen pour-over kettle\."/);
  assert.equal(first.hooks[0], "Home baristas: meet Lumen pour-over kettle.");
  assert.match(first.hooks[1], /steady pour/);
  assert.match(first.hooks[2], /home coffee/);
  assert.match(first.shotText, /1\. 0–2s — Place/);
  assert.doesNotMatch(first.prompt, /undefined|null/);
  for (const shot of first.shots) {
    assert.match(first.prompt, new RegExp(shot.line.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("turkish prompt is turkish and capitalizes i as İ", () => {
  const result = build({
    product: "Lumen demleme kettle",
    category: "ev kahvesi",
    benefit: "öğütmeyi boğmayan dengeli bir akış",
    audience: "istanbulda yaşayanlar",
    style: "studio",
    duration: 10,
    ratio: "1:1",
    camera: "macro",
    lighting: "softbox",
    mood: "luxurious",
    language: "tr",
  });
  assert.match(result.prompt, /fotogerçekçi/);
  assert.match(result.prompt, /Ürün: Lumen demleme kettle/);
  assert.match(result.prompt, /kare, sosyal akış için/);
  assert.match(result.prompt, /İsteğe bağlı seslendirme/);
  assert.doesNotMatch(result.prompt, /Create a photoreal|Optional voiceover|Product:/);
  assert.equal(result.hooks[0], "İstanbulda yaşayanlar: karşınızda Lumen demleme kettle.");
  assert.equal(result.shots.length, 4);
  assert.equal(result.shots[0].title, "Kahraman plan");
});

test("empty and hostile fields fall back without throwing", () => {
  const result = build({
    product: "   ",
    category: null,
    benefit: { nope: true },
    audience: undefined,
    style: "cinematic",
    duration: [9],
    ratio: "4:5",
    camera: "crane",
    lighting: "moon",
    mood: "sad",
    language: "de",
  });
  assert.equal(result.brief.product, "the product");
  assert.equal(result.brief.category, "everyday product");
  assert.equal(result.brief.style, "ugc");
  assert.equal(result.brief.ratio, "9:16");
  assert.equal(result.brief.camera, "handheld");
  assert.equal(result.brief.language, "en");
  assert.equal(result.brief.duration, 8);
  assert.equal(result.hooks.length, 3);
  assert.match(result.prompt, /the product/);
});

test("whitespace collapses and long text is clipped by character", () => {
  const product = `  kettle\n\twith   spaces  ${"ü".repeat(80)}`;
  const result = build({ ...kettle, product });
  assert.equal(result.brief.product.includes("\n"), false);
  assert.equal(result.brief.product.includes("  "), false);
  assert.equal(Array.from(result.brief.product).length, 80);
  assert.match(result.brief.product, /^kettle with spaces/);
});

test("benefit punctuation is not doubled", () => {
  const result = build({ ...kettle, benefit: "Stays hot." });
  assert.match(result.hooks[1], /^Stays hot\. 8 seconds/);
  assert.doesNotMatch(result.prompt, /Stays hot\.\./);
});

test("prompts include anti-plastic realism cues that fit the style", () => {
  const lifestyle = build(kettle);
  assert.match(lifestyle.prompt, /visible pores/);
  assert.match(lifestyle.prompt, /soft daylight from a window/);
  assert.match(lifestyle.prompt, /no over-smoothing/i);
  assert.match(lifestyle.prompt, /real material texture/);
  assert.match(lifestyle.prompt, /plastic gloss/i);
  assert.doesNotMatch(lifestyle.prompt, /8k|masterpiece|octane|god rays|f\/1\.2/i);

  const ugc = build({ ...kettle, style: "ugc", camera: "handheld", duration: 8 });
  assert.match(ugc.prompt, /sensor grain/);
  assert.match(ugc.prompt, /flyaway hairs/);
  assert.match(ugc.prompt, /front-facing phone at about chest height/);
  assert.match(ugc.prompt, /natural skin texture/);

  const ugcMove = build({ ...kettle, style: "ugc", camera: "orbit", duration: 8 });
  assert.doesNotMatch(ugcMove.prompt, /chest height/);
  assert.match(ugcMove.prompt, /sensor grain/);

  const studio = build({ ...kettle, style: "studio", lighting: "softbox", camera: "macro" });
  assert.match(studio.prompt, /no airbrushed glow/);
  assert.match(studio.prompt, /real material/);
  assert.match(studio.prompt, /without plastic studio shine/);
  assert.doesNotMatch(studio.prompt, /chest height/);

  const tr = build({
    product: "Cam damlalık serum",
    category: "cilt bakımı",
    benefit: "hızla emilen hafif bir doku",
    audience: "sabah rutinini sadeleştirenler",
    style: "ugc",
    duration: 12,
    ratio: "9:16",
    camera: "handheld",
    lighting: "daylight",
    mood: "calm",
    language: "tr",
  });
  assert.match(tr.prompt, /görünen gözenekler/);
  assert.match(tr.prompt, /Hafif sensör greni/);
  assert.match(tr.prompt, /aşırı pürüzsüzlük yok/i);
  assert.match(tr.prompt, /göğüs hizasında önden bir telefon/);
  assert.match(tr.prompt, /doğal cilt dokusu/i);
  assert.match(tr.prompt, /porselen cilt/);
  assert.doesNotMatch(tr.prompt, /Create a photoreal|Optional voiceover|Product:/);
});

test("example hash accepts only a lowercase id", () => {
  assert.equal(parseExampleId("#example=kettle"), "kettle");
  assert.equal(parseExampleId("#example=shoe"), "shoe");
  assert.equal(parseExampleId("#example=Kettle"), "");
  assert.equal(parseExampleId("#example=%3Cscript%3E"), "");
  assert.equal(parseExampleId("#example=../../etc"), "");
  assert.equal(parseExampleId(""), "");
  assert.equal(parseExampleId(null), "");
});
