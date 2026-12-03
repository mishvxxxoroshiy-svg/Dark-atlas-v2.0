# VANTA website presence — implementation checkpoint

Date: 2026-12-03
Branch: `dev`

## Delivered

- Added `VantaPresence` as a client-side component mounted from the root layout, so it remains available across the site's routes.
- Added a compact floating presence control and an expandable identity panel.
- Added responsive positioning for mobile and desktop, reduced-motion handling, keyboard-operable native buttons, and accessible labels.
- Added a portrait slot at `public/vanta/presence.gif`.
- Added the dedicated, localized `/vanta` character-space page with an ambient visual shell and explicit privacy/system boundaries.
- Added a localized entry link from the persistent presence panel.
- Added a GitHub Actions workflow to run lint, TypeScript checks, and a production build on pushes and pull requests to `dev` and `main`.
- Added a deliberate offline boundary: the panel does not pretend that the web conversation API is already live and does not expose model credentials or private Telegram data.

## Canonical portrait requirement

Place the exact approved 2026-12-03 canonical portrait at:

`public/vanta/portrait.webp`

Do not generate a replacement face. The visual identity specification is in the VANTA-BOT repository at `docs/CANONICAL_IDENTITY.md`; the approved image hash recorded there is the integrity reference. The animated GIF asset is prepared separately and must be placed at this path in the website repository before deployment. The site code now points to this exact canonical animation asset.

## Not yet connected

The live conversation transport is intentionally not enabled. VANTA-BOT's `docs/WEB_SERVICE_API_CONTRACT.md` defines the server-to-server identity and message boundary. The website must not call the VANTA model provider from the browser, accept a browser-supplied Telegram ID, or merge private VANTA memory into the DARK ATLAS research engine.

## Verification

Source changes are committed to `dev`. The new GitHub Actions workflow has been committed, but no workflow run is visible yet. A production build, browser/mobile visual check, and authenticated end-to-end conversation test have not been run from this GitHub-only editing session. Do not describe the character as live-chat-enabled until the API release gates pass.
