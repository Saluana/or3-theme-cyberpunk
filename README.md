<![CDATA[<div align="center">

# ⚡ Cyberpunk Theme for OR3 Chat

**Neon-drenched dark theme with electric cyan, hot red accents, and angular UI inspired by cyberpunk game interfaces.**

![Version](https://img.shields.io/badge/version-1.0.0-00e5ff?style=flat-square&labelColor=0a0e17)
![OR3](https://img.shields.io/badge/OR3-Theme-ff1744?style=flat-square&labelColor=0a0e17)
![License](https://img.shields.io/badge/license-MIT-fcf206?style=flat-square&labelColor=0a0e17)

</div>

---

## Overview

A fully-featured OR3 Chat theme that transforms the entire interface into a cyberpunk HUD — complete with neon glow effects, scanline overlays, monospace typography accents, and a dark-by-default sidebar even in light mode.

### Visual Design

| Element | Detail |
|---------|--------|
| **Primary** | Electric cyan (`#00e5ff` dark / `#00b8d4` light) |
| **Secondary** | Hot red / crimson (`#ff1744` / `#ff003c`) |
| **Tertiary** | Neon yellow (`#fcf206`) |
| **Borders** | 1px angular (2px radius) with subtle neon glow |
| **Typography** | IBM Plex Sans body, IBM Plex Mono headings |
| **Backgrounds** | Custom cyberpunk-themed background images for content and sidebar |
| **Effects** | Neon glow pulse on focused inputs, scanline overlay, gradient sidebar accent indicators, HUD-style corner brackets |

### What's Included

```
or3-theme-cyberpunk/
├── or3.manifest.json     # Theme manifest (required for install)
├── theme.ts              # Color palette, fonts, backgrounds, overrides
├── app.config.ts         # Nuxt UI slot/variant patches
├── icons.config.ts       # IBM Carbon icon set
├── styles.css            # Scoped CSS — glow effects, scanlines, HUD sidebar
├── assets/               # Background images
│   ├── cyberpunk.png
│   ├── cybersb2.png
│   └── lightmode-cyberpunk-bg.png
└── styles/               # Override modules
    ├── chat.ts
    ├── sidebar.ts
    ├── dashboard.ts
    └── documents.ts
```

---

## Installation

### Option 1 — Install via Admin Panel (Recommended)

This is the easiest way to install the theme on a running OR3 instance.

**Step 1: Download the theme ZIP**

Download `cyberpunk-theme.zip` from this repo — it's included at the root.

**Step 2: Open the Admin Panel**

Navigate to your OR3 instance's admin panel:

```
https://your-or3-instance.com/admin
```

Log in with your admin credentials.

**Step 3: Upload the theme**

1. Go to the **Themes** page in the admin panel sidebar.
2. Click **Install Theme** (or **Install Extension**).
3. Select the `cyberpunk-theme.zip` file you downloaded.
4. Wait for the upload and validation to complete.

**Step 4: Restart & activate**

1. **Restart your OR3 server** — themes are discovered at startup via `import.meta.glob`, so a restart is required for the new theme to appear.
2. After restart, go to **Settings → Theme** and select **Cyberpunk**.

> [!NOTE]
> If you need to update the theme later, re-upload the ZIP and pass `force: true` (the admin panel will prompt you if the theme already exists).

---

### Option 2 — Install via API

Upload the theme programmatically using `curl`:

```bash
# Multipart upload
curl -X POST https://your-or3-instance.com/api/admin/extensions/install \
  -H "Cookie: <admin-session-cookie>" \
  -F "file=@cyberpunk-theme.zip" \
  -F "force=false"
```

Or via Base64 JSON body:

```bash
curl -X POST https://your-or3-instance.com/api/admin/extensions/install \
  -H "Content-Type: application/json" \
  -H "Cookie: <admin-session-cookie>" \
  -d "{\"zipBase64\": \"$(base64 -i cyberpunk-theme.zip)\", \"force\": false}"
```

Set `force` to `true` to overwrite an existing installation.

---

### Option 3 — Manual Install (Development)

If you're running OR3 from source, copy the theme directly into the theme directory:

```bash
# From the or3-chat project root
cp -r /path/to/or3-theme-cyberpunk app/theme/cyberpunk
```

Then restart the dev server:

```bash
bun run dev
```

The theme will be auto-discovered and available in **Settings → Theme**.

---

## Building the ZIP

If you've made changes and want to re-package the theme:

```bash
cd /path/to/or3-theme-cyberpunk
zip -r cyberpunk-theme.zip . \
  -x "*.DS_Store" \
  -x "__MACOSX/*" \
  -x ".git/*" \
  -x "README.md" \
  -x "cyberpunk-theme.zip"
```

> [!IMPORTANT]
> The `or3.manifest.json` must be at the **root** of the ZIP — not nested inside a subdirectory. The admin panel validates this on upload.

### ZIP Limits

| Limit | Default |
|-------|---------|
| Max ZIP size | 25 MB |
| Max file count | 2,000 |
| Max unpacked size | 200 MB |
| Allowed extensions | `.ts`, `.js`, `.vue`, `.css`, `.json`, `.png`, `.svg`, `.jpg`, `.webp`, `.woff2`, `.md`, `.txt`, and more |

---

## Uninstalling

1. Open the admin panel → **Themes**.
2. Click **Uninstall** on the Cyberpunk theme.
3. Restart the server.

> If the theme was installed manually into `app/theme/cyberpunk/`, delete the directory and restart.

---

## Theme Features

### 🌐 Full Light + Dark Mode Support
Complete color palettes for both modes. In light mode, the sidebar and top header render with a dark HUD appearance while the content area stays light — a signature cyberpunk look.

### 📺 Scanline Overlay
A subtle CRT-style scanline effect on the main content area for atmosphere.

### 🔲 HUD Corner Brackets
Page navigation links feature corner-bracket overlays inspired by targeting HUDs — they brighten on hover.

### 🎨 Full Icon Override
All UI icons use the IBM Carbon icon set for a clean, technical aesthetic.

### 📐 Component Coverage
Custom overrides for chat, sidebar, dashboard, documents, modals, tooltips, buttons, inputs, toasts, popovers, switches, and more.

---

## Compatibility

- **OR3 Chat** v1.x+
- Requires the OR3 theme system (`defineTheme`, `v-theme` directive)
- Fonts: IBM Plex Sans + IBM Plex Mono (loaded via system fallback if not installed)

---

## License

MIT
]]>
