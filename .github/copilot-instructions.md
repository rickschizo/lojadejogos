# Copilot Instructions

## Project overview
- This is a static, dependency-free fan-made retro Steam landing page for learning/visual practice; there is no framework, package manager, build pipeline, API, or backend.
- `steam_retro.html` is the complete working page: it contains the HTML, embedded CSS, inline SVG, embedded base64 WebP artwork, and inline JavaScript in one file.
- `index.html` is a second, larger HTML copy whose `<head>` currently has a malformed/unfinished `<link src=""`; it does not link `estilo.css` and has no embedded `<style>`. Treat `steam_retro.html` as the reference implementation unless the task explicitly targets `index.html`.
- `estilo.css` mirrors the stylesheet embedded in `steam_retro.html`, but it is not currently referenced by either HTML file.

## Main files
- Edit `steam_retro.html` for a complete visual or interaction change so CSS and behavior stay together in the runnable implementation.
- Keep `estilo.css` synchronized with `<style>` in `steam_retro.html` only when a task intentionally introduces a shared/external stylesheet; do not assume it is currently used.
- Use `index.html` only when requested, and verify whether the intended change should also be applied to `steam_retro.html` to avoid divergent copies.
- `README.md` currently contains only the project title.

## Structure and styling conventions
- Preserve the retro presentation: 1000px maximum width, olive/paper palettes, Tahoma/Verdana/Arial body typography, compact 9–13px text, rounded bordered panels, gradients, and insets.
- Reuse existing CSS custom properties for `--width`, `--ink`, `--olive`, `--paper`, and related colors from the embedded `:root` block.
- The layout is CSS Grid: `.layout` is sidebar plus main column; `.feature-row` is two cards; `.lower-grid` is support/news columns; `.about-content` separates copy and art.
- Mobile behavior is defined by `760px` and `540px` breakpoints. Preserve stacking and the desktop-first 190px sidebar layout.
- Favor existing class names and panel components (`hero`, `feature-card`, `info-box`, `news-box`, `about-box`, `download-panel`) instead of introducing a new component system.
- Artwork is primarily inline `data:image/webp;base64,...`; also preserve the inline SVG Steam-style mark. Do not add external image/CDN dependencies unless explicitly requested.

## Content and interaction patterns
- Navigation uses same-page fragment anchors such as `#games`, `#support`, `#community`, `#news`, `#download`, and `#top`.
- Keep mock purchase/download links as demos; they must not imply a real transaction or invoke external storefront URLs.
- The inline script expands news summaries by toggling `.open` on `.news-item` and updating `aria-expanded` on the button.
- Promotional CTAs write the demo warning into `#status-message`, which is `aria-live="polite"`; preserve this accessible status behavior.
- Semantic HTML and ARIA are already used for navigation, article sections, the Steam logo, and expandable news controls. Keep heading, label, and `aria-*` relationships consistent.

## Development and verification
- Open `steam_retro.html` directly in a browser; there is no install or build command.
- For browser debugging, serve the folder locally if relative/CSS behavior matters (for example `python -m http.server 8000`) and open `http://localhost:8000/steam_retro.html`.
- There is no automated test suite or lint configuration; manually check desktop and mobile widths, keyboard interaction, news expansion, and the demo status message.
- Visually compare changes at wide and narrow widths, including the `760px` sidebar switch and `540px` single-column breakpoint.
- Respect `prefers-reduced-motion: reduce`; smooth scrolling is disabled by the existing media rule.
