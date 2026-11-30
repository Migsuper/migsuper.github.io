# Carlos Miguel Yamio — Purple Portfolio

A complete, responsive personal portfolio built with plain HTML, CSS, and JavaScript. No installation, framework, build step, API key, or paid assets are needed.

## Open the website

Double-click `index.html` to view it directly in a browser.

For the best preview experience (including clipboard functionality), use a local server. With Node.js installed, open this folder in a terminal and run:

```sh
node server.cjs
```

Then open http://127.0.0.1:4173. No package installation is needed. If npm is available, `npm start` is an equivalent shortcut. Stop the server with Ctrl+C. If that port is already in use, stop the earlier preview, or set the `PORT` environment variable to another port.

## Included design

- Deep purple, lavender, lilac, and soft white palette.
- Elegant Playfair Display headings with DM Sans / Manrope supporting typography.
- Floating glass navigation, active-section highlighting, and mobile menu.
- Animated hero, circular profile photo, glowing borders, orbit shapes, and floating cards.
- Two-column About section with education, interests, career direction, and a hobby placeholder.
- Technical and soft skill tabs with keyboard navigation.
- Two illustrative project concepts with custom, code-native previews and detail dialogs.
- Education and contact sections, footer, favicon, and metadata.
- Fade-in / slide-up scroll reveals, drifting purple gradient backgrounds, floating accents, expressive button feedback, and lifting project cards.
- Three animated technical-skill learning bars with staggered fills and gentle shimmer (decorative, not proficiency percentages).
- A purple light/dark theme toggle in the navigation. It starts from your device preference, remembers an explicit choice locally, and applies it before page paint.
- A floating back-to-top shortcut that appears after scrolling, plus the permanent footer link.
- Reduced-motion support (including changes during a visit), labeled fields, focus states, and a skip link.

## Personalize before publishing

1. **Your photo:** Your supplied photo is included as `profile-photo.png` and used in the hero, About section, and portfolio concept preview. CSS crops it naturally within the existing purple frames without stretching. To change it again, replace this file or update the image references in `index.html`. The original `portrait.svg` is retained only as an unused optional illustration.
2. **About / hobbies:** The introduction, interests, and career goals are editable sample copy based on the supplied degree and technical interests. Replace the “Beyond the screen” placeholder with your actual hobbies.
3. **Education:** Only the supplied BS Information Systems degree is stated. Add the institution, study dates, and any real achievements to the education card; none have been invented.
4. **Projects:** Both project cards are explicitly labeled *concepts*, not completed academic or client work. Replace the mockups and descriptions with your actual projects. Project dialog copy lives in `projectConcepts` in `site.js`. Add real repository / live demo links only when available.
5. **Contact:** The contact section includes your email (`carlomiguelyamio@gmail.com`), Facebook display name (`Carlomiguel Yamio`), and GitHub link (`https://github.com/Migsuper`). Facebook is displayed as text because no exact profile URL was supplied. Your email is configured in `site.js`:

   ```js
   const SITE_CONFIG = Object.freeze({ contactEmail: 'carlomiguelyamio@gmail.com' });
   ```

   With an email configured, the form opens the visitor’s email application with a prepared message; the visitor must send it there. Without an email, it honestly displays a local draft dialog with working copy and `.txt` download options. No email is sent by the website, no messages are stored, and there is no backend or form service. Use a separate backend or trusted form provider if automatic delivery is required.
6. **Branding:** Your supplied artwork has been cleaned into `yami-logo-transparent.png` and is used in the navigation bar, footer, and browser tab icon. The purple lettering is preserved, the light textured background is removed, and excess whitespace is cropped. The original `yami-logo.png` is retained as an unused source backup. Logo size is controlled by `.brand-image` in `styles.css`. Palette variables are at the top of `styles.css`; metadata and the page title are in `index.html`.

Google Fonts are the only external resources. The website uses built-in serif and sans-serif fallback fonts when offline. Your profile photo, icons, and project previews are included locally.

## Publish

Upload the seven required web files (`index.html`, `styles.css`, `interactions.css`, `site.js`, `theme-init.js`, `profile-photo.png`, `yami-logo-transparent.png`) along with the `certificates/` folder and any personal images to a static host such as GitHub Pages, Netlify, or Cloudflare Pages. No build command is necessary. `favicon.svg`, `portrait.svg`, and `yami-logo.png` are unused optional backups; the active favicon uses the transparent logo. This delivery has not been published to the internet.

## Verification

Browser checks performed at 320px, 390px, 768px, and 1440px widths found no horizontal page overflow. Mobile menu opening / closing, active navigation, all six soft skills, arrow-key tab switching, project dialogs, Escape dismissal, invalid-email blocking, local draft creation, clipboard copy, and draft download were checked. Images loaded successfully and browser error logs were empty during the checks. JavaScript syntax checks pass.

`preview-desktop.jpg` and `preview-mobile.jpg` are screenshots of the completed design, not assets required by the site.

## Motion and theme controls

The new enhancements live in `interactions.css`, loaded after the base stylesheet. `theme-init.js` handles the initial color scheme before paint; `site.js` handles the toggle, persistence, system-preference changes, and back-to-top state. No tracking or external service is used for these features. Color changes do not modify the supplied photo or logo files.

System reduced-motion preferences turn off floating effects, shimmering bars, slide-up transitions, and smooth scrolling without hiding content. Learning bars describe ongoing practice rather than unsupported skill ratings.

### Interactive feature verification

Light/dark switching and persistence across reloads, mobile navigation, keyboard skill-tab switching, dark project dialogs, combined reveal / card-lift styling, and back-to-top focus were checked in the browser. Responsive checks at 320px, 390px, 768px, 850px, and 1440px found no page or navigation overflow. Local logic checks cover saved/system themes, unavailable storage, explicit-choice protection, back-to-top focusability, and live reduced-motion changes. Browser error logs were empty during verification.


## Saved copy

This dedicated folder contains the latest website, including black Yamio text in light mode and white Yamio text in dark mode. Double-click index.html to view it. Keep all files together when moving the folder.

