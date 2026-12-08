import { build, parseExampleId } from "./prompt.js";

const LANG_KEY = "prompt-builder-ui-lang";

const UI = {
  en: {
    docTitle: "AI Product Video Prompt Builder",
    brand: "AI Product Video Prompt Builder",
    title: "Structured prompts for short product ads.",
    lede: "Draft a prompt, a 3–5 shot list, and three hooks for a short product ad. Paste it into Grok Imagine, Seedance, Kling, or Veo. Nothing leaves this browser.",
    langLabel: "Interface language",
    examples: "Examples",
    presetHint: "Fills the form. Nothing is saved.",
    groupProduct: "Product",
    product: "Product name",
    productPh: "e.g. Lumen pour-over kettle",
    category: "Category",
    categoryPh: "e.g. home coffee",
    benefit: "Key benefit",
    benefitPh: "e.g. a steady pour that does not flood the grounds",
    audience: "Target audience",
    audiencePh: "e.g. home baristas",
    groupPicture: "Picture",
    style: "Style",
    "styles.ugc": "UGC",
    "styles.studio": "Studio",
    "styles.lifestyle": "Lifestyle",
    duration: "Duration",
    ratio: "Aspect ratio",
    "ratios.9:16": "9:16 vertical",
    "ratios.1:1": "1:1 square",
    "ratios.16:9": "16:9 widescreen",
    camera: "Camera movement",
    "cameras.static": "Locked-off",
    "cameras.push-in": "Slow push-in",
    "cameras.orbit": "Gentle orbit",
    "cameras.handheld": "Handheld",
    "cameras.dolly": "Smooth dolly",
    "cameras.macro": "Macro glide",
    lighting: "Lighting",
    "lights.daylight": "Soft daylight",
    "lights.golden": "Golden hour",
    "lights.softbox": "Studio softbox",
    "lights.highkey": "Bright high-key",
    "lights.sidelight": "Dramatic side light",
    "lights.neon": "Neon accent",
    mood: "Mood",
    "moods.energetic": "Energetic",
    "moods.calm": "Calm",
    "moods.luxurious": "Luxurious",
    "moods.playful": "Playful",
    "moods.bold": "Bold",
    "moods.cozy": "Cozy",
    groupWords: "Words",
    promptLang: "Prompt language",
    "promptLangs.en": "English",
    "promptLangs.tr": "Turkish",
    emptyHint: "Add a product name and the prompt will use it directly.",
    outKicker: "Ready to paste",
    outTitle: "Video prompt",
    live: "Updates as you type.",
    copyPrompt: "Copy prompt",
    shotsTitle: "Shot list",
    copyShots: "Copy shots",
    hooksTitle: "Hook lines",
    copyHooks: "Copy hooks",
    copyOne: "Copy",
    copied: "Copied",
    copyFail: "Could not copy. Select the text and copy it manually.",
    copiedPrompt: "Prompt copied.",
    copiedShots: "Shot list copied.",
    copiedHooks: "Hooks copied.",
    copiedHook: "Hook copied.",
    privacy: "Runs in your browser. No account, no upload, no tracking.",
    built: "Built with Grok",
    kitLink: "Free Kit (PDF)",
    realismTitle: "Realism checklist",
    realismSkin: "Natural skin: pores, faint freckles, under-eye creases, slight asymmetry",
    realismCamera: "Phone camera: light sensor grain, natural focus falloff, no over-smoothing",
    realismLight: "Natural light: window daylight with a warm bulb behind",
    realismProduct: "Product: real material texture, no plastic shine",
    realismHint: "These notes are written into the prompt.",
    credit:
      "Gerçekçilik kontrol listesi machina-exm/machinas-ugc-studio (MIT) kaynağından uyarlanmıştır.",
  },
  tr: {
    docTitle: "AI Ürün Videosu Prompt Oluşturucu",
    brand: "AI Ürün Videosu Prompt Oluşturucu",
    title: "Kısa ürün reklamları için düzenli prompt.",
    lede: "Kısa bir ürün reklamı için prompt, 3–5 planlık çekim listesi ve üç kanca cümlesi yazın. Grok Imagine, Seedance, Kling veya Veo'ya yapıştırın. Hiçbir şey bu tarayıcıdan çıkmaz.",
    langLabel: "Arayüz dili",
    examples: "Örnekler",
    presetHint: "Formu doldurur. Hiçbir şey kaydedilmez.",
    groupProduct: "Ürün",
    product: "Ürün adı",
    productPh: "örn. Lumen demleme kettle",
    category: "Kategori",
    categoryPh: "örn. ev kahvesi",
    benefit: "Ana fayda",
    benefitPh: "örn. öğütmeyi boğmayan dengeli akış",
    audience: "Hedef kitle",
    audiencePh: "örn. evde kahve yapanlar",
    groupPicture: "Görüntü",
    style: "Üslup",
    "styles.ugc": "UGC",
    "styles.studio": "Stüdyo",
    "styles.lifestyle": "Yaşam tarzı",
    duration: "Süre",
    ratio: "En-boy oranı",
    "ratios.9:16": "9:16 dikey",
    "ratios.1:1": "1:1 kare",
    "ratios.16:9": "16:9 yatay",
    camera: "Kamera hareketi",
    "cameras.static": "Sabit kadraj",
    "cameras.push-in": "Yavaş yaklaşma",
    "cameras.orbit": "Hafif yörünge",
    "cameras.handheld": "Elde çekim",
    "cameras.dolly": "Akıcı dolly",
    "cameras.macro": "Makro kaydırma",
    lighting: "Işık",
    "lights.daylight": "Yumuşak gün ışığı",
    "lights.golden": "Altın saat",
    "lights.softbox": "Stüdyo softbox",
    "lights.highkey": "Aydınlık high-key",
    "lights.sidelight": "Dramatik yan ışık",
    "lights.neon": "Neon vurgu",
    mood: "Ruh hali",
    "moods.energetic": "Enerjik",
    "moods.calm": "Sakin",
    "moods.luxurious": "Lüks",
    "moods.playful": "Oyuncu",
    "moods.bold": "İddialı",
    "moods.cozy": "Sıcak",
    groupWords: "Dil",
    promptLang: "Prompt dili",
    "promptLangs.en": "İngilizce",
    "promptLangs.tr": "Türkçe",
    emptyHint: "Ürün adı ekleyince prompt onu doğrudan kullanır.",
    outKicker: "Yapıştırmaya hazır",
    outTitle: "Video promptu",
    live: "Yazdıkça güncellenir.",
    copyPrompt: "Promptu kopyala",
    shotsTitle: "Çekim listesi",
    copyShots: "Çekim listesini kopyala",
    hooksTitle: "Kanca cümleleri",
    copyHooks: "Kancaları kopyala",
    copyOne: "Kopyala",
    copied: "Kopyalandı",
    copyFail: "Kopyalanamadı. Metni seçip elle kopyalayın.",
    copiedPrompt: "Prompt kopyalandı.",
    copiedShots: "Çekim listesi kopyalandı.",
    copiedHooks: "Kancalar kopyalandı.",
    copiedHook: "Kanca kopyalandı.",
    privacy: "Tarayıcıda çalışır. Hesap, yükleme ve izleme yok.",
    built: "Grok ile hazırlandı",
    kitLink: "Ücretsiz Kit (PDF)",
    realismTitle: "Gerçekçilik kontrol listesi",
    realismSkin: "Doğal cilt: gözenek, hafif çil, göz altı çizgisi, hafif asimetri",
    realismCamera: "Telefon kamerası: hafif sensör greni, doğal netlik düşüşü, aşırı pürüzsüzlük yok",
    realismLight: "Doğal ışık: pencereden gün ışığı, arkada sıcak bir ampul",
    realismProduct: "Ürün: gerçek malzeme dokusu, plastik parlaklık yok",
    realismHint: "Bu maddeler üretilen prompta yazılır.",
    credit:
      "Gerçekçilik kontrol listesi machina-exm/machinas-ugc-studio (MIT) kaynağından uyarlanmıştır.",
  },
};

const PRESETS = {
  en: [
    {
      id: "kettle",
      label: "Pour-over kettle",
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
    },
    {
      id: "serum",
      label: "Face serum",
      product: "Glass dropper serum",
      category: "skincare",
      benefit: "a light texture that sinks in fast",
      audience: "people simplifying a morning routine",
      style: "studio",
      duration: 10,
      ratio: "9:16",
      camera: "macro",
      lighting: "softbox",
      mood: "luxurious",
      language: "en",
    },
    {
      id: "shoe",
      label: "City sneaker",
      product: "Field day sneaker",
      category: "everyday shoes",
      benefit: "soft cushion for long walks on hard streets",
      audience: "people who walk the city",
      style: "ugc",
      duration: 12,
      ratio: "9:16",
      camera: "handheld",
      lighting: "golden",
      mood: "energetic",
      language: "en",
    },
  ],
  tr: [
    {
      id: "kettle",
      label: "Demleme kettle",
      product: "Lumen demleme kettle",
      category: "ev kahvesi",
      benefit: "öğütmeyi boğmayan dengeli bir akış",
      audience: "evde kahve yapanlar",
      style: "lifestyle",
      duration: 8,
      ratio: "9:16",
      camera: "push-in",
      lighting: "daylight",
      mood: "calm",
      language: "tr",
    },
    {
      id: "serum",
      label: "Yüz serumu",
      product: "Cam damlalık serum",
      category: "cilt bakımı",
      benefit: "hızla emilen hafif bir doku",
      audience: "sabah rutinini sadeleştirenler",
      style: "studio",
      duration: 10,
      ratio: "9:16",
      camera: "macro",
      lighting: "softbox",
      mood: "luxurious",
      language: "tr",
    },
    {
      id: "shoe",
      label: "Şehir ayakkabısı",
      product: "Günlük şehir ayakkabısı",
      category: "günlük ayakkabı",
      benefit: "sert zeminde uzun yürüyüş için yumuşak taban",
      audience: "şehri yürüyenler",
      style: "ugc",
      duration: 12,
      ratio: "9:16",
      camera: "handheld",
      lighting: "golden",
      mood: "energetic",
      language: "tr",
    },
  ],
};

const state = { lang: "en" };
let current = build({});
let statusKey = "";
let statusError = false;

const form = document.getElementById("brief");
const promptEl = document.getElementById("prompt-text");
const shotsEl = document.getElementById("shots");
const hooksEl = document.getElementById("hooks");
const hintEl = document.getElementById("empty-hint");
const durationOut = document.getElementById("duration-out");
const presetRow = document.getElementById("presets");
const copyStatus = document.getElementById("copy-status");

function t(key) {
  return UI[state.lang][key] ?? UI.en[key] ?? key;
}

function loadLang() {
  try {
    const value = localStorage.getItem(LANG_KEY);
    return value === "tr" || value === "en" ? value : "en";
  } catch {
    return "en";
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* Private mode and locked storage still leave the page usable. */
  }
}

function readBrief() {
  const field = (name) => form.elements.namedItem(name).value;
  return {
    product: field("product"),
    category: field("category"),
    benefit: field("benefit"),
    audience: field("audience"),
    style: field("style"),
    duration: field("duration"),
    ratio: field("ratio"),
    camera: field("camera"),
    lighting: field("lighting"),
    mood: field("mood"),
    language: field("language"),
  };
}

function durationLabel(value) {
  const n = Number(value);
  const shown = Number.isFinite(n) ? n : 8;
  return state.lang === "tr" ? `${shown} sn` : `${shown}s`;
}

function renderPresets() {
  presetRow.replaceChildren();
  for (const preset of PRESETS[state.lang]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "preset";
    button.textContent = preset.label;
    button.dataset.preset = preset.id;
    presetRow.append(button);
  }
}

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.title = t("docTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const switcher = document.querySelector(".lang");
  switcher.setAttribute("aria-label", t("langLabel"));
  switcher.querySelectorAll("[data-set-lang]").forEach((button) => {
    const on = button.dataset.setLang === state.lang;
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  renderPresets();
  durationOut.textContent = durationLabel(form.elements.namedItem("duration").value);
  if (statusKey) {
    copyStatus.textContent = t(statusKey);
    copyStatus.classList.toggle("is-error", statusError);
  }
}

function renderShot(shot) {
  const item = document.createElement("li");
  const time = document.createElement("span");
  time.className = "time";
  time.textContent = `${shot.start}–${shot.end}s`;
  const body = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = shot.title;
  const line = document.createElement("p");
  line.textContent = shot.line;
  body.append(title, line);
  item.append(time, body);
  return item;
}

function renderHook(hook, index) {
  const item = document.createElement("li");
  const text = document.createElement("p");
  text.textContent = hook;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy copy-small";
  button.dataset.copy = "hook";
  button.dataset.index = String(index);
  button.dataset.i18n = "copyOne";
  button.textContent = t("copyOne");
  button.setAttribute("aria-label", `${t("copyOne")} ${index + 1}`);
  item.append(text, button);
  return item;
}

function render() {
  current = build(readBrief());
  promptEl.textContent = current.prompt;
  shotsEl.replaceChildren(...current.shots.map(renderShot));
  hooksEl.replaceChildren(...current.hooks.map(renderHook));
  const named = form.elements.namedItem("product").value.trim();
  hintEl.hidden = named.length > 0;
  durationOut.textContent = durationLabel(current.brief.duration);
}

function clearHash() {
  if (!location.hash) return;
  history.replaceState(null, "", location.pathname + location.search);
}

function applyPreset(preset) {
  const fields = [
    "product",
    "category",
    "benefit",
    "audience",
    "style",
    "duration",
    "ratio",
    "camera",
    "lighting",
    "mood",
    "language",
  ];
  for (const name of fields) {
    form.elements.namedItem(name).value = preset[name];
  }
  history.replaceState(null, "", `${location.pathname}${location.search}#example=${preset.id}`);
  render();
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to a same-page selection copy. */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "copy-fallback";
    document.body.append(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function flash(button, ok) {
  const key = button.dataset.i18n || "copyOne";
  if (!ok) return;
  button.textContent = t("copied");
  button.classList.add("is-copied");
  window.setTimeout(() => {
    if (!button.isConnected) return;
    button.textContent = t(key);
    button.classList.remove("is-copied");
  }, 1600);
}

function statusFor(kind) {
  if (kind === "prompt") return "copiedPrompt";
  if (kind === "shots") return "copiedShots";
  if (kind === "hooks") return "copiedHooks";
  return "copiedHook";
}

async function onCopy(button) {
  const kind = button.dataset.copy;
  let text = "";
  if (kind === "prompt") text = current.prompt;
  else if (kind === "shots") text = current.shotText;
  else if (kind === "hooks") text = current.hookText;
  else if (kind === "hook") text = current.hooks[Number(button.dataset.index)] || "";
  if (!text) return;
  const ok = await copyText(text);
  statusKey = ok ? statusFor(kind) : "copyFail";
  statusError = !ok;
  copyStatus.textContent = t(statusKey);
  copyStatus.classList.toggle("is-error", statusError);
  flash(button, ok);
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", () => {
  clearHash();
  render();
});
form.addEventListener("change", () => {
  clearHash();
  render();
});

presetRow.addEventListener("click", (event) => {
  const button = event.target.closest("[data-preset]");
  if (!button) return;
  const preset = PRESETS[state.lang].find((item) => item.id === button.dataset.preset);
  if (preset) applyPreset(preset);
});

document.getElementById("output").addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  onCopy(button);
});

document.querySelector(".lang").addEventListener("click", (event) => {
  const button = event.target.closest("[data-set-lang]");
  if (!button) return;
  const lang = button.dataset.setLang;
  if (lang !== "en" && lang !== "tr") return;
  if (lang === state.lang) return;
  state.lang = lang;
  saveLang(lang);
  applyI18n();
  render();
});

state.lang = loadLang();
applyI18n();
const exampleId = parseExampleId(location.hash);
const hashed = PRESETS[state.lang].find((item) => item.id === exampleId);
if (hashed) applyPreset(hashed);
else render();
