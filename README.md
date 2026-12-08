# AI Product Video Prompt Builder

## Ücretsiz Kit (PDF) / Free Kit (PDF)

Turkish working kit for a short product video: prompt formulas, a 9-format ad grid, this free prompt builder, and a first-customer message template. It describes a method and checklists. It does not promise views or sales.

[AI ile Ürün Videosu / UGC Kiti (PDF)](kit/AI-Urun-Videosu-UGC-Kiti.pdf)

![Preview of the free kit: cover, the 9-format grid, a strengthened prompt, and the first-customer DM template](kit/onizleme.png)

Once GitHub Pages is enabled, the same file is also at `https://ilas215215.github.io/Yenisi/kit/AI-Urun-Videosu-UGC-Kiti.pdf`.

A static page for Shopify and other e-commerce sellers who need a **structured prompt**, a **3–5 shot list**, and **three hook lines** for a short product ad (TikTok, Reels, or Shorts).

Paste the result into the video tool you already use — Grok Imagine, Seedance, Kling, Veo, or similar. The wording is a deterministic template. This project does not call an AI API, and it does not render video.

![The prompt builder with a sample kettle brief, a shot list, and three hook lines](docs/screenshot.png)

The same inputs always produce the same text. Duration chooses the shot count: **3** shots at 5–6 seconds, **4** at 7–10 seconds, and **5** at 11–15 seconds. Style chooses the beats (UGC, studio, or lifestyle). The interface language and the prompt language are separate, so you can work in Turkish and still write an English prompt, or the other way around.

Each prompt also asks for a less plastic picture: natural skin (pores, faint freckles, slight asymmetry), window light mixed with a warm practical bulb, phone-camera grain and focus falloff on UGC, and real material texture on the product. Over-smoothing, porcelain skin, and plastic shine are called out as things to avoid. A short checklist on the page lists the same notes. Handheld and locked-off UGC adds a front-facing phone at about chest height.

Gerçekçilik kontrol listesi machina-exm/machinas-ugc-studio (MIT) kaynağından uyarlanmıştır.

## Run locally

There is no install and no build. Node and the browser never download packages for this app.

```bash
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Use a local server rather than opening the file directly, so the page’s modules can load. Try an example from the form, or open [http://127.0.0.1:8080/#example=kettle](http://127.0.0.1:8080/#example=kettle). The hash only selects a built-in example. It is not sent to a server.

### Tests

Requires Node.js 18 or newer. No `npm install`.

```bash
node --test
```

`npm test` runs the same command. The tests cover shot timing, English and Turkish copy, input cleanup, and checks that the page does not embed remote URLs or store the form.

## Enable GitHub Pages

The site is the files at the repository root. Publishing uses the included workflow, which uploads the static page and the `kit/` folder (the PDF and its preview), not the tests.

1. Merge this project to `main` so `.github/workflows/pages.yml` is on the default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Merge or push to `main`. If GitHub asks you to allow the `github-pages` environment the first time, approve it. No secrets and no API keys are required.
5. Open the **Actions** tab and watch **Deploy GitHub Pages**. The site URL is on that run and under **Settings → Pages**. A project site looks like `https://<owner>.github.io/<repository>/`.

Public repositories can use GitHub Pages for free. The workflow runs on pushes to `main` and when you start it by hand (`workflow_dispatch`).

If you would rather not use Actions, **Settings → Pages → Deploy from a branch → `main` → `/ (root)`** also serves the app, because `index.html` is at the root. Prefer the workflow. It publishes a smaller folder.

## Privacy

Everything runs in the browser. The form is not uploaded, there is no account, no analytics, no backend, and no payment. A Content-Security-Policy on the page blocks network requests from the page itself.

The only stored value is the interface language, and only if you switch it. The key is `prompt-builder-ui-lang`, and the value is `en` or `tr`. Product text stays in the tab until you refresh or leave. It is not written to `localStorage`.

## Built with Grok

This showcase was built with Grok.

## License

[MIT](LICENSE).

## Türkçe

**Ne bu?**

Shopify ve diğer e-ticaret satıcılarının kısa dikey ürün reklamları için video araçlarına (Grok Imagine, Seedance, Kling, Veo ve benzerleri) yapıştıracağı düzenli bir prompt, 3–5 planlık bir çekim listesi ve 3 kanca cümlesi yazmasına yardım eden statik bir sayfa. Metin tarayıcıda, aynı girdilerle her zaman aynı sonucu verecek şekilde kurulur. Bir yapay zeka API’si çağrılmaz ve video üretilmez.

Prompt, kişiyi ve ürünü plastik görünümden uzak tutacak notlar da içerir: doğal cilt dokusu, pencere ışığı, telefon kamerası kusurları ve gerçek malzeme. Aşırı pürüzsüzlük istenmez. Aynı maddeler sayfada kısa bir kontrol listesi olarak durur.

Gerçekçilik kontrol listesi machina-exm/machinas-ugc-studio (MIT) kaynağından uyarlanmıştır.

Ekran görüntüsü yukarıdadır. Ücretsiz kit: [AI ile Ürün Videosu / UGC Kiti (PDF)](kit/AI-Urun-Videosu-UGC-Kiti.pdf).

**Yerelde çalıştırma**

Kurulum yok. Proje klasöründe `python3 -m http.server 8080` yazıp [http://127.0.0.1:8080](http://127.0.0.1:8080) adresini açın. Dosyayı çift tıklamak yerine küçük bir sunucu kullanın; sayfa modül olarak yüklenir. Arayüz dili ile prompt dili ayrıdır: ekran Türkçe, prompt İngilizce olabilir.

**Gizlilik**

Her şey tarayıcıda kalır. Form bir sunucuya gitmez. Hesap, analitik, ödeme veya arka uç yoktur. Dil değiştirirseniz yalnızca arayüz dili (`en` veya `tr`) `localStorage` içinde `prompt-builder-ui-lang` anahtarıyla saklanır. Ürün metni saklanmaz.

**Not**

Grok ile hazırlandı. Lisans: MIT.
