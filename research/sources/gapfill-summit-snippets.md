# Gap-fill search log and snippet evidence

Search date: 2026-12-07. Search result dates below are event dates, not publication dates. Searches were run after checking `dist/events.json`; none of the three leads is already listed in the catalog.

## Targeted searches

1. Query: `What are the official February 2027 dates, exact New York City venue, schedule, registration status, and ticket prices for Wisdom Events' Agentic AI Enterprise Summit? Confirm the venue is in one of NYC's five boroughs, not Jersey City.`
   Variants: `Wisdom Agentic AI Enterprise Summit 2027 February 25 26 NYC venue registration`; `site:wisdomevents.us agentic AI enterprise summit 2027 NYC February 25 26`
   Outcome: The Wisdom Events agenda result says February 25–26, 2027, New York City, and offers a delegate pass. Official agenda fetched as [gapfill-summit-01-wisdom-enterprise-summit.md](gapfill-summit-01-wisdom-enterprise-summit.md). Fetched page gives a city-level location only, no borough or public street address; five-borough location is unverified. Do not publish.

2. Query: `What are the official dates and start time for Columbia DevFest 2027, resolving whether it begins February 5 or February 6, and what do the organizer and registration pages say about venue, access, cost, and schedule?`
   Variants: `Columbia DevFest 2027 Feb 5 Feb 6 schedule official`; `site:columbia-devfest-2027.devpost.com February 2027 DevFest dates schedule`
   Outcome: Search result from the official Devpost rules says DevFest runs Friday, February 5 through Sunday, February 7, 2027, while its event-details page and the already-fetched overview list the hackathon as February 6–7. The earlier fetched primary organizer page is [communities-05-columbia-devfest.md](communities-05-columbia-devfest.md); it describes a public Columbia University event, maps Broadway & W 116th St, New York, NY 10027, and links registration. The official material does not establish a start time or reconcile whether Feb 5 has public programming; ticket price is not specified. Hold rather than publish, as timing is unknown.

3. Query: `What does the official Eventbrite registration and schedule show for AmeriHac 2027, including exact event dates and times, NYC venue/address, ticket price, and availability?`
   Variants: `AmeriHac 2027 Eventbrite schedule February 6 7 tickets venue`; `site:eventbrite.com/e/amerihac-2027-tickets-2003438356054 AmeriHac 2027`
   Outcome: Eventbrite result identifies the two-day Haskell hackathon on February 6–7, 2027, in NYC. Registration/schedule page fetched as [gapfill-summit-02-amerihac-eventbrite.md](gapfill-summit-02-amerihac-eventbrite.md). Eventbrite says venue TBD in New York City, doors at 9:00 a.m., sign-in by 10:00 a.m., and attendees must leave by 5:00 p.m.; it does not provide a street address or a ticket price/availability detail in the fetched content. Organizer confirmation and registration are linked from the previously fetched [communities-02-amerihac-haskell.md](communities-02-amerihac-haskell.md). No catalog addition: venue/address and ticket terms are not confirmed.

## Search-result snippets cited without fetching these result pages

### Columbia DevFest 2027 — official Devpost rules result

- URL: https://columbia-devfest-2027.devpost.com/rules
- Publication date: Not shown.
- Snippet: “Dates DevFest 2027 runs from Friday, February 5 to Sunday, February 7, 2027, at Columbia University, New York, NY. Full schedule will be released soon!”
- This establishes the overall stated festival dates, but does not say which hours/programming are public on Feb 5. The separately fetched Devpost event page says Feb 6–7 for the hackathon; start-time conflict/ambiguity remains unresolved.

### Columbia DevFest 2027 — official Devpost event details result

- URL: https://columbia-devfest-2027.devpost.com/details/dates
- Publication date: Not shown.
- Snippet: “Columbia DevFest 2027 Feb 6 – 7, 2027 Join hackathon.”
- The official organizer's existing fetched page corroborates Feb 6–7; does not include a start time.

### Wisdom Events — official agenda search result

- URL: https://www.wisdomevents.us/agentic-ai-enterprise-summit-2026-agenda
- Publication date: Not shown.
- Snippet: “THE AGENTIC AI ENTERPRISE SUMMIT FEBRUARY 25–26, 2027 · NEW YORK CITY Choose your pass — Delegate $2,900.”
- The fetched official page is the primary evidence for details. Search-result pass price differs from its early-bird offer; verify live ticket tier before any representation as the price. No five-borough venue is identified.

### AmeriHac — Eventbrite search result

- URL: https://www.eventbrite.com/e/amerihac-2027-tickets-2003438356054
- Publication date: Not shown.
- Snippet: “AmeriHac is a 2-day hackathon, taking place in NYC on Feb. 6th and 7th 2027, where people gather to collaborate on Haskell projects.”
- The Eventbrite page was fetched; see [gapfill-summit-02-amerihac-eventbrite.md](gapfill-summit-02-amerihac-eventbrite.md).

## Fetch failures

- None. Both selected `webFetch` calls succeeded.

## Lead disposition

- Agentic AI Enterprise Summit: relevant enterprise-agent topic, dates confirmed by its official agenda, but city-only location cannot verify an actual five-borough venue. Hold.
- Columbia DevFest: official materials indicate the broader festival is Feb 5–7 and the hackathon listing is Feb 6–7; no start time resolves public timing. Hold.
- AmeriHac: dates and basic hours confirmed, but Eventbrite venue is TBD and gives no public address or verified ticket price/availability. Hold.
- No additions to `dist/events.json`; no recurring dates inferred.
