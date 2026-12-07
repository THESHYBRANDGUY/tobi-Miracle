# Creative portfolio starter

A responsive portfolio built with plain HTML, CSS and JavaScript. The homepage, all-work gallery and project case studies are separate pages.

## Project structure

- `index.html` — homepage introduction, selected projects and process
- `about.html` — biography, experience, education, skills and volunteering
- `contact.html` — direct contact details and online contact options
- `gallery.html` — gallery of local artwork, selected Behance projects and PDFs
- `pinterest.html` — embedded previews for the selected Pinterest boards
- `videos.html` — selected Instagram reels embedded in a dedicated video gallery
- `work.html` — complete, filterable work gallery
- `case-study.html` — reusable detailed case-study page, selected by project query string
- `css/styles.css` — layout, spacing, responsive styles and placeholder treatments
- `js/main.js` — shared navigation, first-visit intro, staggered scroll reveals, project accordions, Pinterest embeds and Spotify playback controls
- `js/gallery.js` — in-page Behance project and PDF previews
- `js/work.js` — work gallery filters
- `js/case-study.js` — project-specific case-study content
- `assets/images/` — add portfolio images and portrait photography here
- `assets/images/pdf-covers/` — generated cover previews for the gallery PDFs
- `assets/PDF/` — local PDF projects shown in the gallery
- `assets/videos/` — add self-hosted video files here

## Adding media

Place an image inside a placeholder in `index.html`, for example:

```html
<div class="about-photo placeholder">
  <img src="assets/images/project-one.jpg" alt="Describe the project image">
</div>
```

Placeholder images automatically fill their existing dimensions without stretching; photos and artwork use `object-fit: cover` and crop to fit. Add `image-contain` to the placeholder for logos or artwork that should stay fully visible. To adjust the crop for an individual image, set `--placeholder-image-position` on its placeholder, for example `style="--placeholder-image-position: center 30%"`. Update the image `alt` text, project descriptions, links and contact email to your own content.

The homepage shows three selected videos, and `videos.html` contains the complete set from `assets/videos/`. Add or change clips by updating the `<source>` elements in those pages. Videos use native browser controls and load metadata before playback.

The homepage shows selected Pinterest board covers, and `pinterest.html` embeds the full public boards using Pinterest's widget script. Update each `.pinterest-embed` `data-pinterest-board` value there when changing a board. Gallery Pinterest highlights link back to their embedded board.

Hover and section-reveal motion can be tuned with `--micro-motion-distance`, `--micro-motion-duration` and `--micro-motion-easing` in `css/styles.css`. The “Welcome to Tobi Miracle’s World” intro appears once per browser tab session with a four-second horizontal progress bar. The Spotify soundtrack attempts to play in the background where browser policy permits; visitors can pause or resume it with the floating sound control. Spotify’s iFrame API does not expose a volume-setting method, so the site cannot force a fixed 50% level with this embed. Browsers may also require a visitor interaction before playback starts.

Each work card links to `case-study.html?project=<project-id>`. Update the matching entry in `js/case-study.js` when renaming a project, or add another entry and link to give a project its own case study. The case-study template contains placeholders for the brief, challenge, strategy, identity, deliverables, results and supporting visuals.

Serve this folder with a static web server to enable seamless in-site navigation and keep the Spotify player running between pages. Opening `index.html` directly still works, but browser security prevents the client-side page transitions required for continuous playback. No build step or package installation is required.
