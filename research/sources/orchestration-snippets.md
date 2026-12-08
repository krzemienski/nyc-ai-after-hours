# Search log and snippet evidence

Search date: 2026-12-07 (New York execution-window check). Search results have no publication timestamps unless stated below; event dates are not publication dates.

## Exact search queries

### Required initial searches

1. Query: `Find verified in-person New York City events from December 7, 2026 through March 6, 2027 about multi-agent orchestration and production agents, including LangChain, LangGraph, AutoGen, CrewAI.`
   Variants: `NYC LangChain LangGraph AutoGen CrewAI December 2026`; `NYC agent orchestration December 2026`; `New York production agents meetup 2026`
2. Query: `Find verified NYC in-person events in January 2027 focused on multi-agent systems, orchestration, LangGraph, AutoGen, CrewAI, or production agents.`
   Variants: `NYC multi agent January 2027`; `New York LangGraph events January 2027`; `NYC production agents meetup 2027`
3. Query: `Find verified in-person New York City events in February 2027 about agent orchestration, multi-agent AI, LangGraph, AutoGen, or production agent systems.`
   Variants: `New York orchestration February 2027`; `NYC multi agent February 2027`; `New York LangGraph meetup 2027`
4. Query: `Find verified New York City in-person events March 1 through March 6, 2027 about multi-agent orchestration and production agents.`
   Variants: `New York agents March 1 6 2027`; `NYC agent events March 2027`; `New York AutoGen LangGraph March 2027`

### Follow-up searches

5. Query: `Find the official schedule and registration for New York City in-person agent orchestration, production AI agents, multi-agent developer events in January 2027; exclude existing AI Socratic January and Daytona AI Builders NYC listings.`
   Variants: `NYC multi-agent January 2027 meetup`; `NYC production agents Jan 2027`; `LangGraph New York January 2027 event`
6. Query: `Find official organizer pages for in-person NYC multi-agent orchestration or production agent events February 2027, excluding AI Socratic February and general AI events.`
   Variants: `NYC agent orchestration Feb 2027 event`; `multi-agent NYC February 2027`; `LangGraph AutoGen NYC Feb 2027`
7. Query: `Find official organizer pages for in-person New York agent engineering, production agents, orchestration events from March 1 to March 6, 2027.`
   Variants: `NYC agents March 1-6 2027 event`; `NYC multi agent March 2027 meetup`; `production agents New York March 2027`
8. Query: `Find official NYC event page and event date for QCon AI New York 2026 session Building Agents for Production Lessons from a LangChain SRE Agent in Production; verify venue and access.`
   Variants: `QCon AI New York 2026 agent production`; `QCon New York 2026 venue registration`; `LangChain SRE agent QCon NYC`

## Search-result snippets cited as leads or exclusions

### AI Socratic January (existing catalog item; not an addition)

- Title: `AI Socratic January | AI Socratic`
- URL: https://aisocratic.org/events/ai-socratic-january
- Publication date: Not shown. Event date in snippet: January 13, 2027.
- Snippet: “Wednesday, January 13, 2027 / 6:00 PM - 9:00 PM EST / New York, US / Socratic dialogues with top AI engineers, researchers, and founders discussing new models, coding agents, harnesses, AI orchestrators, research p”
- Rejected as new addition: already represented in `dist/events.json` as AI Socratic January.

### AI Socratic February (existing catalog item; not an addition)

- Title: `AI Socratic February 2027: Feb 17, New York City`
- URL: https://confs.ai/events/nyc/ai-socratic-february-feb-2027
- Publication date: Not shown. Event date in snippet: February 17, 2027.
- Snippet: “Wed, Feb 17, 6 PM in New York City. $20 to $250. Approval required. Hosted by Federico Ulfo. ... AI Socratic February ... Date Wednesday, February 17, 2027 / Time 6:00–9:00 PM ET / Venue Address shared with registered guests”
- Rejected as new addition: same event already represented in `dist/events.json`; relied on the organizer page for catalog data.

### Agentic AI Enterprise Summit (lead only; direct event page not fetched)

- Title: `The Agentic AI Enterprise Summit 2027 - Agenda | New York City, Feb 25–26`
- URL: https://www.wisdomevents.us/agentic-ai-enterprise-summit-2026-agenda
- Publication date: Not shown. Event dates in snippet: February 25–26, 2027.
- Snippet: “THE AGENTIC AI ENTERPRISE SUMMIT FEBRUARY 25–26, 2027 · NEW YORK CITY Choose your pass — Delegate $2,900 ... Scaling AI Agents Across the Enterprise”
- Rejected as a verified addition: strong topical lead, but organizer page was not fetched to verify venue, time, exact registration availability, and price conditions. Treat the $2,900 snippet as unverified, not a current confirmed price.

### AI Think Tank (March 2; broad AI, not focused on the research topic)

- Title: `Explore the Future of AI at New York City’s Premier AI Think Tank | C-Vision International`
- URL: https://www.cvisionintl.com/events/think-tank/2027-mar-2-ai-tt-nyc
- Publication date: Not shown. Event date in snippet: March 2, 2027.
- Snippet: “AI Think Tank / The Future of AI / Date / March 2, 2027 / Location / New York City, NY / Community / CIO / CDO / Attend this Event”
- Rejected: the snippet identifies a general AI think tank, not multi-agent orchestration or production agents; do not pad the topic list.

### AI 2030 Venture Summit (March 1; topic and venue not verified)

- Title: `New York City AI Events - New York City's AI & LLM Community Hub`
- URL: https://www.newyorkcityaievents.com/
- Publication date: Calendar snippet reports its listings were checked November 24, 2026 (not necessarily this event's publication date).
- Snippet: “March 2027 / 12 events / Mon, Mar 1 / AI 2030 Venture Summit / Conference in New York, venue not published In person and online ... Accelerator showcases and investment forum cover responsible FinTech AI, Legal AI and Heal”
- Rejected: no venue published in snippet and no specific multi-agent/production-agent focus. The date falls within March 1–6, but does not qualify.

### Calendar freshness/context (community index, not an event source)

- Title: `Upcoming AI Events in New York City by Date | New York City AI Events`
- URL: https://www.newyorkcityaievents.com/events
- Publication date: Not shown; snippet says last full check was November 24, 2026.
- Snippet: “Upcoming AI events in New York City, by date ... 114 events in and around New York City, earliest first. Listings are checked against organizer pages every week; the last full check was Tuesday, November 24, 2026. Times are”
- Used as a secondary discovery index only; organizer pages remain the authority for proposed events.

### Agent-specific calendar (community discovery source; no date-specific listing in snippet)

- Title: `Agentic AI Events in New York, 2026–2027 · Agentic Organizations`
- URL: https://agenticorganizations.org/events/new-york
- Publication date: Not shown.
- Snippet: “Events / Agentic AI Events in New York / Events on agentic AI and AI agents in New York, each checked ag”
- Used as a topic-specific discovery index, not as evidence for any event's logistics or availability.

## Failed URLs

- None. All three selected `webFetch` calls succeeded.

## Other exclusions from the scoped search

- The QCon AI New York 2026 LangChain SRE agent session is a strong topical match but its fetched official page places it at The Westin Jersey City Newport, outside New York City proper; exclude as an NYC addition.
- NYC AI event-calendar and conference search results surfaced broad AI/technology listings without specific multi-agent orchestration or production-agent evidence. They were not promoted to proposed events.
- January and February AI Socratic entries and the December 9 Agents in Production Dinner were already present in `dist/events.json`; do not duplicate them.
- No qualifying March 1–6 event was found in the searched results.
