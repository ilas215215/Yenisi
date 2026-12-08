/**
 * Deterministic product-video prompt templates.
 * No network, no storage. Same brief always returns the same text.
 */

const LIMITS = {
  product: 80,
  category: 60,
  benefit: 160,
  audience: 80,
};

const STYLES = ["ugc", "studio", "lifestyle"];
const RATIOS = ["9:16", "1:1", "16:9"];
const CAMERAS = ["static", "push-in", "orbit", "handheld", "dolly", "macro"];
const LIGHTS = ["daylight", "golden", "softbox", "highkey", "sidelight", "neon"];
const MOODS = ["energetic", "calm", "luxurious", "playful", "bold", "cozy"];
const LANGS = ["en", "tr"];

const DEFAULTS = {
  style: "ugc",
  duration: 8,
  ratio: "9:16",
  camera: "handheld",
  lighting: "daylight",
  mood: "energetic",
  language: "en",
};

const BEATS = {
  ugc: ["hook", "reveal", "demo", "reaction", "cta"],
  studio: ["hero", "macro", "motion", "angle", "pack"],
  lifestyle: ["place", "enter", "use", "result", "close"],
};

const FALLBACK = {
  en: {
    product: "the product",
    category: "everyday product",
    benefit: "the main benefit, shown clearly",
    audience: "online shoppers",
  },
  tr: {
    product: "ürün",
    category: "gündelik ürün",
    benefit: "ana fayda, net gösterilir",
    audience: "online alışveriş yapanlar",
  },
};

const CAMERA_LABEL = {
  en: {
    static: "locked-off static",
    "push-in": "slow push-in",
    orbit: "gentle orbit",
    handheld: "handheld",
    dolly: "smooth dolly",
    macro: "macro glide",
  },
  tr: {
    static: "sabit kadraj",
    "push-in": "yavaş yaklaşma",
    orbit: "hafif yörünge",
    handheld: "elde çekim",
    dolly: "akıcı dolly",
    macro: "makro kaydırma",
  },
};

const LIGHT_LABEL = {
  en: {
    daylight: "soft daylight",
    golden: "golden hour",
    softbox: "studio softbox",
    highkey: "bright high-key",
    sidelight: "dramatic side light",
    neon: "neon accent",
  },
  tr: {
    daylight: "yumuşak gün ışığı",
    golden: "altın saat",
    softbox: "stüdyo softbox",
    highkey: "aydınlık high-key",
    sidelight: "dramatik yan ışık",
    neon: "neon vurgu",
  },
};

const MOOD_LABEL = {
  en: {
    energetic: "energetic",
    calm: "calm",
    luxurious: "luxurious",
    playful: "playful",
    bold: "bold",
    cozy: "cozy",
  },
  tr: {
    energetic: "enerjik",
    calm: "sakin",
    luxurious: "lüks",
    playful: "oyuncu",
    bold: "iddialı",
    cozy: "sıcak",
  },
};

const STYLE_DESC = {
  en: {
    ugc: "authentic creator UGC, phone-like clarity, a real room, slight imperfect movement",
    studio: "premium studio commercial, controlled background, crisp detail",
    lifestyle: "editorial lifestyle, a real place, the product used in context",
  },
  tr: {
    ugc: "samimi yaratıcı UGC, telefon netliği, gerçek bir oda, hafif kusurlu hareket",
    studio: "premium stüdyo reklamı, kontrollü fon, net detay",
    lifestyle: "editoryal yaşam tarzı, gerçek bir mekan, ürün kullanım halinde",
  },
};

const PLATFORM = {
  en: {
    "9:16": "vertical, for TikTok, Reels, and Shorts",
    "1:1": "square, for a social feed",
    "16:9": "widescreen, for web and YouTube",
  },
  tr: {
    "9:16": "dikey; TikTok, Reels ve Shorts için",
    "1:1": "kare, sosyal akış için",
    "16:9": "geniş ekran, web ve YouTube için",
  },
};

const TITLES = {
  en: {
    hook: "Hook",
    reveal: "Reveal",
    demo: "Demo",
    reaction: "Reaction",
    cta: "End hold",
    hero: "Hero",
    macro: "Macro",
    motion: "Motion",
    angle: "Angle",
    pack: "Pack shot",
    place: "Place",
    enter: "Enter",
    use: "In use",
    result: "Result",
    close: "Close",
  },
  tr: {
    hook: "Kanca",
    reveal: "Gösterim",
    demo: "Deneme",
    reaction: "Tepki",
    cta: "Son plan",
    hero: "Kahraman plan",
    macro: "Makro",
    motion: "Hareket",
    angle: "Açı",
    pack: "Paket planı",
    place: "Mekan",
    enter: "Giriş",
    use: "Kullanım",
    result: "Sonuç",
    close: "Kapanış",
  },
};

function asText(value) {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function clip(value, max) {
  const chars = Array.from(value);
  if (chars.length <= max) return value;
  return chars.slice(0, max).join("").trim();
}

function clean(value, max, fallback) {
  const text = asText(value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return fallback;
  return clip(text, max);
}

function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

export function clampDuration(value) {
  if (typeof value !== "number" && typeof value !== "string") return DEFAULTS.duration;
  if (typeof value === "string" && value.trim() === "") return DEFAULTS.duration;
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return DEFAULTS.duration;
  return Math.min(15, Math.max(5, n));
}

export function shotCountFor(duration) {
  const d = clampDuration(duration);
  if (d <= 6) return 3;
  if (d <= 10) return 4;
  return 5;
}

function splitDuration(total, count) {
  const base = Math.floor(total / count);
  const extra = total % count;
  return Array.from({ length: count }, (_, i) => base + (i < extra ? 1 : 0));
}

function pickBeats(style, count) {
  const beats = BEATS[style];
  if (count >= beats.length) return beats.slice();
  if (count === 4) return [beats[0], beats[1], beats[2], beats[4]];
  return [beats[0], beats[1], beats[4]];
}

function cap(text, language) {
  const chars = Array.from(text);
  if (!chars.length) return text;
  chars[0] = chars[0].toLocaleUpperCase(language === "tr" ? "tr" : "en");
  return chars.join("");
}

function sentence(text) {
  const trimmed = text.trim();
  if (/[.!?…]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

function shotLine(language, beat, b) {
  const p = b.product;
  const benefit = b.benefit;
  const audience = b.audience;
  const category = b.category;
  const camera = b.cameraLabel;
  const lighting = b.lightingLabel;
  const mood = b.moodLabel;

  if (language === "tr") {
    const lines = {
      hook: `Özgün yetişkin sunucu, ${camera}, ${p} ürününü fark eder. ${cap(lighting, "tr")}, ${mood} his.`,
      reveal: `${p} elde kadrajı doldurur; ${category} net okunur.`,
      demo: `Tek harekette göster: ${sentence(benefit)}`,
      reaction: `Sunucu, özgün bir yetişkin olarak, ${p} ürününe memnun ve net bakar.`,
      cta: `${p} lense yaklaşır ve ürünle biter. Ek yazı yok.`,
      hero: `${p} temiz sette ortada, ${lighting}, ${camera}. ${cap(mood, "tr")} renk.`,
      macro: `Faydayı taşıyan detayın makrosu: ${sentence(benefit)}`,
      motion: `Ürün faydayı görünür kılar: ${sentence(benefit)}`,
      angle: `İkinci açı, ${camera}; ${category} silueti net kalsın.`,
      pack: `${p} için ortalanmış son paket planı. Bekle. Yazı ekleme.`,
      place: `${audience} için gerçek bir mekan. ${cap(lighting, "tr")}, ${mood}. Marka kalabalığı yok.`,
      enter: `${p}, ${audience} uzanacakmış gibi sahneye girer.`,
      use: `Ürün kullanılırken bu okunsun: ${sentence(benefit)}`,
      result: `Sakin bir sonuç, ${p} kadrajda, ${mood} his.`,
      close: `${p} üzerinde kapanış, ${camera}, sonda bekle.`,
    };
    return lines[beat];
  }

  const lines = {
    hook: `Original adult presenter, ${camera}, notices ${p}. ${cap(lighting, "en")}, ${mood} tone.`,
    reveal: `${p} fills the frame in hand; the ${category} reads clearly.`,
    demo: `Show it in one action: ${sentence(benefit)}`,
    reaction: `The presenter, still an original adult, looks at ${p}, pleased and specific.`,
    cta: `Bring ${p} toward the lens and end on the product. No added text.`,
    hero: `${p} centered on a clean set, ${lighting}, ${camera}. ${cap(mood, "en")} grade.`,
    macro: `Macro of the detail behind the benefit: ${sentence(benefit)}`,
    motion: `The product makes the benefit obvious: ${sentence(benefit)}`,
    angle: `A second angle, ${camera}; keep the ${category} silhouette clear.`,
    pack: `Final centered pack shot of ${p}. Hold. No typography.`,
    place: `A real setting for ${audience}. ${cap(lighting, "en")}, ${mood}. No brand clutter.`,
    enter: `${p} enters the way ${audience} would reach for it.`,
    use: `Use the product so this reads: ${sentence(benefit)}`,
    result: `A quiet result, ${p} still in frame, ${mood} mood.`,
    close: `Close on ${p}, ${camera}, and hold to end.`,
  };
  return lines[beat];
}

function buildHooks(b) {
  if (b.language === "tr") {
    return [
      `${cap(b.audience, "tr")}: karşınızda ${b.product}.`,
      `${sentence(cap(b.benefit, "tr"))} ${b.duration} saniye yeter.`,
      `${cap(b.category, "tr")} için farklı bir bakış: ${b.product}.`,
    ];
  }
  return [
    `${cap(b.audience, "en")}: meet ${b.product}.`,
    `${sentence(cap(b.benefit, "en"))} ${b.duration} seconds is the whole ad.`,
    `A different take on ${b.category}: ${b.product}.`,
  ];
}

export function normalizeBrief(raw) {
  const input = raw && typeof raw === "object" ? raw : {};
  const language = pick(input.language, LANGS, DEFAULTS.language);
  const fallback = FALLBACK[language];
  const style = pick(input.style, STYLES, DEFAULTS.style);
  const ratio = pick(input.ratio, RATIOS, DEFAULTS.ratio);
  const camera = pick(input.camera, CAMERAS, DEFAULTS.camera);
  const lighting = pick(input.lighting, LIGHTS, DEFAULTS.lighting);
  const mood = pick(input.mood, MOODS, DEFAULTS.mood);

  return {
    product: clean(input.product, LIMITS.product, fallback.product),
    category: clean(input.category, LIMITS.category, fallback.category),
    benefit: clean(input.benefit, LIMITS.benefit, fallback.benefit),
    audience: clean(input.audience, LIMITS.audience, fallback.audience),
    style,
    duration: clampDuration(input.duration),
    ratio,
    camera,
    lighting,
    mood,
    language,
    cameraLabel: CAMERA_LABEL[language][camera],
    lightingLabel: LIGHT_LABEL[language][lighting],
    moodLabel: MOOD_LABEL[language][mood],
  };
}

function buildShots(brief) {
  const count = shotCountFor(brief.duration);
  const beats = pickBeats(brief.style, count);
  const lengths = splitDuration(brief.duration, count);
  let cursor = 0;
  return beats.map((beat, index) => {
    const start = cursor;
    cursor += lengths[index];
    return {
      index: index + 1,
      beat,
      title: TITLES[brief.language][beat],
      start,
      end: cursor,
      line: shotLine(brief.language, beat, brief),
    };
  });
}

function renderPrompt(brief, shots, hooks) {
  const lang = brief.language;
  const timeline = shots
    .map((shot) => `${shot.start}–${shot.end}s | ${shot.title} | ${shot.line}`)
    .join("\n");

  if (lang === "tr") {
    return [
      `${brief.duration} saniyelik, ${brief.ratio} oranında, fotogerçekçi bir ürün reklamı oluştur (${PLATFORM.tr[brief.ratio]}).`,
      `Ürün: ${brief.product} (${brief.category}).`,
      `Gösterilecek fayda: ${sentence(brief.benefit)}`,
      `İzleyici: ${brief.audience}.`,
      `Üslup: ${STYLE_DESC.tr[brief.style]}.`,
      `Kamera: ${brief.cameraLabel}. Işık: ${brief.lightingLabel}. Ruh hali: ${brief.moodLabel}.`,
      "Konuşma olacaksa dili Türkçe. Kadraja altyazı, logo veya filigran çizme.",
      "",
      "Zaman çizelgesi",
      timeline,
      "",
      `İsteğe bağlı seslendirme: "${hooks[0]}"`,
      "Sınırlar: fotogerçekçi; ürün formu her planda tutarlı; kişi varsa yalnızca özgün yetişkin; gerçek kişi benzerliği, çocuk, ünlü, üçüncü taraf logo, ekran yazısı, filigran veya telifli karakter yok.",
    ].join("\n");
  }

  return [
    `Create a photoreal ${brief.duration}-second ${brief.ratio} product ad (${PLATFORM.en[brief.ratio]}).`,
    `Product: ${brief.product} (${brief.category}).`,
    `Benefit to show: ${sentence(brief.benefit)}`,
    `Audience: ${brief.audience}.`,
    `Style: ${STYLE_DESC.en[brief.style]}.`,
    `Camera: ${brief.cameraLabel}. Lighting: ${brief.lightingLabel}. Mood: ${brief.moodLabel}.`,
    "Spoken words, if any: English. Do not paint captions, logos, or watermarks into the picture.",
    "",
    "Timeline",
    timeline,
    "",
    `Optional voiceover: "${hooks[0]}"`,
    "Constraints: photoreal; keep the product shape consistent; original adults only if a person appears; no real-person likeness, minors, celebrities, third-party logos, on-screen text, watermarks, or copyrighted characters.",
  ].join("\n");
}

export function parseExampleId(hash) {
  const raw = String(hash ?? "").replace(/^#/, "");
  let id = "";
  try {
    id = new URLSearchParams(raw).get("example") || "";
  } catch {
    return "";
  }
  return /^[a-z]{1,20}$/.test(id) ? id : "";
}

export function build(raw) {
  const brief = normalizeBrief(raw);
  const shots = buildShots(brief);
  const hooks = buildHooks(brief);
  const prompt = renderPrompt(brief, shots, hooks);
  const shotText = shots
    .map((shot) => `${shot.index}. ${shot.start}–${shot.end}s — ${shot.title}\n${shot.line}`)
    .join("\n\n");
  const hookText = hooks.map((hook, index) => `${index + 1}. ${hook}`).join("\n");
  return { brief, prompt, shots, hooks, shotText, hookText };
}
