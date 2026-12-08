import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

const APP_FILES = ["index.html", "styles.css", "js/app.js", "js/prompt.js", "favicon.svg"];

test("the page does not call the network or embed remote urls", () => {
  const blob = APP_FILES.map(read)
    .join("\n")
    .replaceAll('xmlns="http://www.w3.org/2000/svg"', "");
  assert.doesNotMatch(blob, /\bfetch\s*\(/);
  assert.doesNotMatch(blob, /XMLHttpRequest|WebSocket|sendBeacon|EventSource/);
  assert.doesNotMatch(blob, /https?:\/\//i);
  assert.doesNotMatch(blob, /google-analytics|googletagmanager|gtag\s*\(|facebook\.net|hotjar|segment|sentry|cdn\./i);
  assert.match(read("index.html"), /connect-src 'none'/);
  assert.match(read("index.html"), /src="js\/app\.js"/);
  assert.match(read("index.html"), /href="styles\.css"/);
  assert.match(read("index.html"), /href="kit\/AI-Urun-Videosu-UGC-Kiti\.pdf"/);
});

test("the interface does not inject html or store the brief", () => {
  const app = read("js/app.js");
  assert.doesNotMatch(app, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\s*\(|new Function/);
  assert.equal((app.match(/setItem\s*\(/g) || []).length, 1);
  assert.equal((app.match(/getItem\s*\(/g) || []).length, 1);
  assert.match(app, /prompt-builder-ui-lang/);
  assert.match(app, /textContent/);
});

test("the page shows the realism checklist and credits the source", () => {
  const html = read("index.html");
  const app = read("js/app.js");
  assert.match(html, /class="checklist"/);
  assert.match(app, /Gerçekçilik kontrol listesi/);
  assert.match(app, /Doğal cilt: gözenek, hafif çil, göz altı çizgisi, hafif asimetri/);
  assert.match(app, /Telefon kamerası: hafif sensör greni, doğal netlik düşüşü, aşırı pürüzsüzlük yok/);
  assert.match(app, /Doğal ışık: pencereden gün ışığı, arkada sıcak bir ampul/);
  assert.match(app, /Ürün: gerçek malzeme dokusu, plastik parlaklık yok/);
  assert.match(read("js/prompt.js"), /machina-exm\/machinas-ugc-studio \(MIT\)/);
  assert.match(read("README.md"), /machina-exm\/machinas-ugc-studio \(MIT\)/);
});

test("pages deploy has no secrets and publishes only the static site", () => {
  const pages = read(".github/workflows/pages.yml");
  assert.match(pages, /actions\/deploy-pages@v4/);
  assert.match(pages, /path: _site/);
  assert.doesNotMatch(pages, /secrets\.|npm |curl |wget /);
  assert.match(pages, /permissions:/);
  assert.match(pages, /contents: read/);
  assert.match(pages, /cp -r kit _site\//);
  const pdf = statSync(join(root, "kit/AI-Urun-Videosu-UGC-Kiti.pdf"));
  assert.ok(pdf.size > 100000);
});
