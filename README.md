# Nova Browser

**A privacy-first browser with AI-powered search and mood-based customization. Based on Mozilla Firefox.**

<div align="center">
  <img src="static/gecko/custom-app-icons/nova.png" alt="Nova Logo" width="160" height="160">
  <h3 align="center">Nova Browser</h3>
  <p align="center">
    Your private window to the web — fast, beautiful, and yours to customize.
    <br />
    <br />
    <a href="https://nova-browser.vercel.app">Official Website</a>
    ·
    <a href="#download">Download</a>
    ·
    <a href="#features">Features</a>
    ·
    <a href="#customization">Customization</a>
  </p>
</div>

---

## ✨ Features

### 🔒 Privacy, First
- **HTTPS-only mode** — every connection is encrypted, always.
- **Strict tracking protection** — blocks trackers, fingerprinting, cryptominers and social widgets by default.
- **Third-party cookies blocked** — your browsing stays yours.
- **Zero telemetry** — no data collection, no ads, no sponsored content. Ever.
- **Safe Browsing without Google lookups** — protection without leaking your history.

### 🤖 AI-Powered Search
- **Nova AI Search** is the default search engine — ask questions, get intelligent answers with sources.
- Smart suggestions, instant answers, and a clean, distraction-free results experience.
- Fully configurable: switch engines anytime in Settings → Search.

### 🎨 Customize to Your Mood
Nova ships with signature **mood themes** — pick the vibe that matches your day:
- 🌌 **Midnight** — deep navy with violet glow (default)
- 🌇 **Sunset** — warm amber and rose gradients
- 🌊 **Ocean** — calm cyan and teal depths
- 🌲 **Forest** — fresh emerald and moss tones
- ✨ **Aurora** — shifting green-violet northern lights

Plus full `userChrome.css` support: change anything — tab shapes, toolbar layout, fonts, colors — with your own CSS. Your browser, your rules.

### ⚡ Performance
- Hardware-accelerated rendering, tab unloading on low memory, and a lightweight UI that stays out of your way.

---

## ⬇️ Download

### Windows (x86_64)
Download the latest Nova installer from [GitHub Releases](../../releases):

| Installer | Description |
|---|---|
| `nova-stub.installer.exe` | Lightweight web installer — downloads the browser on first run |

> **System requirements:** Windows 10 (64-bit) or later · 4 GB RAM · 500 MB disk space

### Other platforms
Linux and macOS builds are available in [Releases](../../releases) as tarballs / DMG images.

---

## 🛠️ Building from Source

Nova is built on the Floorp/Firefox runtime. See the [build guide](docs/README.md) for full instructions.

```sh
# Prerequisites: Deno 2, Node.js 18+, pnpm 10
deno install
deno task feles-build dev     # development build
deno task feles-build release # release build
```

Windows installer (stub) build:

```sh
cd static/installers/stub-win64-installer
pnpm install
pnpm tauri build
```

CI builds the Windows installer automatically via `.github/workflows/build-nova-installer.yml` and publishes it to GitHub Releases.

---

## 📁 Repository Layout

| Path | Description |
|---|---|
| `browser-features/` | Nova browser features (new tab, settings, welcome, chrome, skins) |
| `static/gecko/` | Branding, icons, default preferences, installer |
| `static/installers/` | Windows stub installer (Tauri) |
| `tools/` | Build tooling & branding constants |
| `i18n/` | Localizations |
| `website/` | Official Nova website (deployed on Vercel) |

---

## 📜 License

Nova Browser is released under the [Mozilla Public License 2.0](LICENSE). Based on Mozilla Firefox and Floorp.

---

<div align="center">
  <p><strong>Created by Onyz Studio</strong></p>
  <p>Nova Browser — your private window to the web.</p>
</div>
