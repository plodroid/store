# Parked: the real Bee Hive logo in the shop header

**Status: parked on purpose. The shop header still uses the old wordmark. Do NOT swap it until the owner says "add the logo".**

When he says "add the logo", do this:
1. In `index.html`, in the header (`<a class="brand" ...>`, around line 45), replace the `<svg class="wordmark" ...>` with
   `<img class="wordmark" src="./features/logo/beehive-logo.png" alt="Bee Hive" height="30">`
   (the transparent logo; the white-background copy is `beehive-logo-white-bg.png`).
2. Check `.brand` / `.wordmark` in `styles.css` (header height is 30px, the wordmark takes the text colour) and that it looks right in dark mode.
3. Optional, only if he asks: the app icon, favicon and `og.png`.

This is the same logo that is baked into every product photo (see `img/shop/*-main.jpg`, built by the image script).
