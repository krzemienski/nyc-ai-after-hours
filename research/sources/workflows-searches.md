# Agent workflows & automation — search log

Checked date: 2026-12-07. Target window: 2026-12-07 through 2027-03-06 inclusive. Catalog read: dist/events.json.

All webSearch calls used required query and searchQueries parameters. Results stored in workflows-snippets.md.

1. Query: Find verified in-person n8n workflow automation events in New York City between December 7, 2026 and March 6, 2027, with organizer pages and registration details.
   Variants: NYC n8n automation December 2026; New York n8n meetup 2026; NYC workflow automation 2027.
2. Query: Find verified New York City in-person events about agent workflows in January 2027, including organizer registration pages, dates, venues, and ticket availability.
   Variants: New York agent workflows January 2027; NYC agent builders January 2027; AI automation meetup NYC 2027.
3. Query: Find verified in-person Temporal workflow builder events in New York City in February 2027, with authoritative event pages and registration logistics.
   Variants: NYC Temporal builders February 2027; Temporal meetup NYC 2027; workflow orchestration New York 2027.
4. Query: Find verified New York City in-person workflow automation hackathons March 1 through 6, 2027, with organizer pages and registration status.
   Variants: New York workflow hackathon March 2027; NYC automation hackathon 2027; agent workflow builders NYC March.
5. Query: Find NYC in-person agent workflow automation meetups, workshops, or builder events announced for January through March 6 2027; prioritize organizer registration pages.
   Variants: NYC agent automation meetup 2027; New York workflow agent workshop 2027; NYC AI automation March 2027.
6. Query: Find New York in-person developer conferences or meetups on workflow orchestration, Temporal, n8n, and AI agents from December 2026 to March 6 2027.
   Variants: New York Temporal meetup 2027; NYC n8n workshop 2027; agent orchestration NYC events 2027.
7. Query: What is the organizer's primary event page and registration listing for the in-person New York CAMentrepreneurs January 28, 2027 event tagged AI agents and automation?
   Variants: CAMentrepreneurs January 28 2027 NYC AI agents; CAMentrepreneurs New York Jan 2027 event; CAMentrepreneurs automation NYC 2027.
8. Query: Which New York City in-person events between December 7, 2026 and March 6, 2027 explicitly teach agent automation, workflow building, or orchestration? Return organizer event pages.
   Variants: NYC build agent automation Dec 2026; NYC agent workflow workshop January 2027; workflow orchestration meetup NYC 2027.
9. Query: Find the direct organizer or registration page for Build Your First AI Agent NYC on December 15, 2026, a workshop demonstrating Claude agents that automate workflows and connect tools.
   Variants: Build Your First AI Agent NYC Dec 15 2026; December 15 2026 AI agent workflow New York; Arseniy Goldberg AI Agent NYC 2026.
10. Query: Verify organizer, venue, time, price and availability for NYC Environmental Agent-a-thon on February 20, 2027; find official registration.
    Variants: NYC Environmental Agent-a-thon February 20 2027; ProgramEarth Agent-a-thon NYC 2027 registration; environmental agent hackathon New York 2027.

Fetch failures: none. No URLs were retried after failure.

Rejected / not proposed:
- https://createwith.com/tool/n8n/events/new-york — search snippet explicitly says no upcoming n8n events in New York; not a dated event.
- https://www.newyorkcityaievents.com/events — broad index has 114 future events, but did not provide a found eligible workflow/automation candidate in extracted evidence.
- https://aisocratic.org/events/ai-socratic-january — Jan 13 discussion of coding agents/orchestrators; already present in dist/events.json, so not an additional discovery.
- https://luma.com/ai-builders-nyc-jan — Daytona Jan meetup; already present in dist/events.json; not workflow-automation specific per available snippet.
- https://superpowerdaily.com/events/build-a-gtm-automation-with-micro-5fa97267-d1c8-48b2-ad63-7c68308cee57 — Dec 12 event on GTM automation, but already present in dist/events.json.
- https://www.fractalaccelerator.com/ — Jan 23–Mar 6 in-person Brooklyn cohort and explicitly teaches automations, but is a six-week course/cohort, not a dated standalone public event; not proposed as an event. Fee/seat availability not verified.
- https://technewyorkadvocates.com/events/february-meetup-2027 — Feb 18 “AI in production” event; available snippet doesn't establish workflow automation as a focus and venue is only shared with registered guests; not proposed.
- NYC Temporal builder / workflow orchestration meetup and March 1–6 NYC workflow hackathon: no suitable event with direct organizer registration details surfaced in the search set.
- https://createwith.com/event/new-york-camentrepreneurs-new-york-the-year-ahead-jan-2027 — search result refers to Jan 2027 and AI/automation tagging, but organizer's chapter page (https://www.camentrepreneurs.com/chapters-new-york) says January 29 in 2026, not 2027; year/date conflict and no direct evidence of a 2027 event, so rejected.
