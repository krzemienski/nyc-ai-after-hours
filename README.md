# NYC AI After Hours

An open-source NYC networking calendar covering AI builders, real-time video, creative AI, filmmakers and creator communities. The December 2026 AI Summit guide is the launch collection.

## Run the public site

```sh
docker build -t nyc-ai-after-hours .
docker run --rm -p 8080:80 nyc-ai-after-hours
```

Open http://localhost:8080. The production site also runs on any static host serving `dist/`. Search and category selections have shareable URLs. Upcoming events use the current date in America/New_York. Past events remain in the archive.

## Contribute an event

Edit `dist/events.json`. Copy the shape of an existing record and give the NYC date, time, access status, category, venue, short original description, organizer RSVP URL, published address, and date checked. Add `end` for a multi-day event and `source` for corroboration when available. Leave the street address empty if it is disclosed only upon approval. Check cross-posted events by title, host, time and venue. Neighboring fields such as film or broadcast belong here when the listing offers a relevant networking opportunity. Add an undated community to the organizer directory instead of projecting a future event.

Run `node scripts/validate.mjs` to validate the catalog. For research candidates, follow [the Python Claude Agent SDK instructions](research/README.md). An optional weekly GitHub Actions workflow uploads a research batch for editorial review when the repository has an `ANTHROPIC_API_KEY` secret and Actions enabled. Runs may incur API charges as documented there.

## Reuse the design system

Open `dist/system.html` for the Nick Krzemienski Design System and its visual sources. Import `dist/nk-system.css` to reuse the semantic tokens, controls and event records. Keep the canvas pure black, use cyan for data and interaction, and label every attendance status in words.

## Source releases

From a Git checkout, run `sh scripts/release.sh` after committing changes to regenerate the downloadable source ZIP and cloneable Git bundle. Serve both in `dist/`. To clone a downloaded bundle, use `git clone source.bundle nyc-ai-after-hours`.

The project code and original editorial content are licensed under Apache-2.0. Linked organizers retain ownership of their materials.


Public Git clients can also clone the static repository directly:
```sh
git clone https://nyc-ai-after-hours-dec-2026.krzemienski.chatgpt.site/code nyc-ai-after-hours
```
