# Cyberpunk Theme for OR3 Chat

Development-only OR3 Chat theme with neon cyan, crimson, and HUD-inspired
overrides.

## Availability

Managed OR3 Cloud images disable custom theme installation because they do not
rebuild source extensions. Do not upload this archive to a managed instance;
the Admin Panel/API path is intentionally withheld until a release can activate
and rebuild themes end to end.

## Install in a source checkout

Copy this directory into the Chat source theme directory and restart the dev
server:

```bash
cp -r /path/to/or3-theme-cyberpunk /path/to/or3-chat/app/theme/cyberpunk
cd /path/to/or3-chat
bun run dev
```

Select **Cyberpunk** in Settings → Theme. Remove the copied directory and
restart to uninstall it.

## Reproducible archive

The checked-in builder uses a stable file order and normalized timestamps. It
also validates the root manifest and exact archive contents:

```bash
node scripts/build-zip.mjs
node scripts/build-zip.mjs --check-only
```

The resulting `dist/cyberpunk-theme.zip` is a development artifact only. Its
root `or3.manifest.json` identifies theme `cyberpunk` version `1.0.0`.

## Contents

- `theme.ts`, `app.config.ts`, and `icons.config.ts`
- `styles.css` plus focused chat, sidebar, dashboard, and document overrides
- Cyberpunk background assets in `assets/`

## License

MIT
