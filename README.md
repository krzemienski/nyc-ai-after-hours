# NYC AI After Hours

An open-source NYC networking calendar covering AI builders, real-time video, creative AI, filmmakers and creator communities. The December 2026 AI Summit guide is the launch collection.

## Run the public site

```sh
docker build -t nyc-ai-after-hours .
docker run --rm -p 8080:80 nyc-ai-after-hours
```

Open http://localhost:8080. The Docker build generates the source downloads before copying `dist/` into nginx. The production site also runs on any static host serving `dist/`; run `sh scripts/release.sh` before uploading that directory. Search and category selections have shareable URLs. Upcoming events use the current date in America/New_York. Past events remain in the archive.

## Link previews

The calendar homepage includes Open Graph and X/Twitter large-image metadata.
`dist/social-preview.png` is the 1200 × 630 sharing image, served by the same
static host as the calendar. Its editable source is `dist/social-preview.svg`.
To regenerate it with ImageMagick:

```sh
magick -background black dist/social-preview.svg dist/social-preview.png
```

No production origin is configured for this project yet. Before public release,
replace both `social-preview.png` metadata values in `dist/index.html` with the
absolute HTTPS URL on the chosen public host. Add `og:url` and a canonical link
for the calendar homepage using that same verified URL. Do not use a private
development-preview URL: social crawlers must be able to retrieve both the page
and image without signing in. After release, check a shared link in the target
platform's preview inspector; platforms may cache earlier cards.

## Contribute an event

Edit `dist/events.json`. Copy the shape of an existing record and give the NYC date, time, access status, category, venue, short original description, organizer RSVP URL, published address, and date checked. Add `end` for a multi-day event and `source` for corroboration when available. Leave the street address empty if it is disclosed only upon approval. Check cross-posted events by title, host, time and venue. Neighboring fields such as film or broadcast belong here when the listing offers a relevant networking opportunity. Add an undated community to the organizer directory instead of projecting a future event.

The catalog has a static validator at `scripts/validate.mjs`; honor the project's no-verification-scripts instruction and use the real browser for verification unless that policy is explicitly changed. For research candidates, follow [the local / Claude Agent SDK instructions](research/README.md) with your own `ANTHROPIC_API_KEY` environment variable (the researcher is never run in CI). Runs may incur API charges as documented there. See the [December 7 research report and evidence](research/nyc-discovery-2026-12-07.md) for this release's coverage and limitations.

## Reuse the design system

Open `dist/system.html` for the Nick Krzemienski Design System and its visual sources. Import `dist/nk-system.css` to reuse the semantic tokens, controls and event records. Keep the canvas pure black, use cyan for data and interaction, and label every attendance status in words.

All owned surfaces use true `#000000`: `--nk-canvas`, `--nk-panel`, and
`--nk-raised` deliberately share that value. This includes cards, highlighted
sections, controls and hover states. Do not add near-black fills, background
gradients or lighter “elevation” shades. Separate content through borders,
spacing and typography; retain cyan interaction/focus and pink editorial accents.
Palette swatches may demonstrate ink and border colors, and the embedded
third-party map retains its provider’s appearance.

The Summit guide loads its page layout first, then `nk-system.css`, then
`summit-theme.css`. Keep page-specific styles aligned with the shared tokens
rather than reintroducing legacy colors. When changing surfaces, use the live
browser to inspect computed backgrounds and focus, then capture the calendar,
Summit guide (including its map container), and design-system page at desktop
and mobile widths. Do not use generated verification scripts.

## Source releases

The calendar's relative `source.zip` and `source.bundle` links are built files,
not committed assets. The same `sh scripts/release.sh` command runs:

- before the Replit preview starts;
- automatically after task merges through the post-merge setup;
- as the Replit Static deployment build command;
- inside the Docker build.

On any other static host, set its build command to `sh scripts/release.sh` and
publish directory to `dist`, or run the command locally and upload the **whole**
resulting `dist/` directory, including the ignored downloads and `code/`.
Git and a POSIX shell must be installed in the build environment; the served
site still needs no backend, credentials, or runtime dependencies. No `.git`
directory, remote connection, or existing branch is required to build.

`scripts/source-files.txt` explicitly lists the public files to distribute.
Add new public source files to that manifest as features are added. Missing
manifest files fail the build instead of silently producing incomplete source.
Only those files are packaged: local secrets, workspace files, old archives,
and private development history are not copied. Downloads include the current
working files at build time, including the event catalog and release tooling.
Both formats come from the same single-commit snapshot on a `main` branch.
The bundle is independently cloneable; it does **not** contain project history:

```sh
git clone source.bundle nyc-ai-after-hours
```

The ZIP unpacks into `nyc-ai-after-hours/`. Either download contains everything
needed to rebuild the static site and regenerate the source downloads. Generated
ZIP, bundle, and `code/` stay ignored by Git and are regenerated after merges;
do not force-add them. An already uploaded static site changes only when its
new build output is uploaded. No separate release service or credentials are
needed.

The project code and original editorial content are licensed under Apache-2.0. Linked organizers retain ownership of their materials.


Static hosts that serve extensionless Git files without rewriting them can
also expose the same snapshot at `/code`. Substitute your site's actual URL:
```sh
git clone https://<your-static-host>/code nyc-ai-after-hours
```
