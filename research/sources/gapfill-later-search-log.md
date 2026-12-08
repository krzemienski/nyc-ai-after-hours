# Gap-fill research: January and March 1–6 agent event coverage

Checked: 2026-12-07 (America/New_York). Scope: January 2027 and March 1–6, 2027; public in-person events in New York City’s five boroughs. Existing catalog checked: `dist/events.json`. The catalog already includes AI Socratic January (Jan 13) and AI Socratic February (Feb 17); do not duplicate.

## Exact webSearch calls

All four calls used `webSearch({ query, searchQueries })`. All completed and returned `.resultPages`; no search failures.

1. Query: Find confirmed in-person New York City developer events in January 2027 about agent orchestration, multi-agent systems, LangGraph, AutoGen, CrewAI, or production agents, with official organizer and registration pages.
   Variants: `NYC agent orchestration January 2027 event`; `New York multi-agent meetup January 2027`; `LangGraph AutoGen NYC January 2027`.
2. Query: Find confirmed in-person NYC events March 1–6, 2027 about MCP, Model Context Protocol, agent skills, plugins, or coding agents, with official organizer and registration pages.
   Variants: `NYC MCP skills March 2027 event`; `New York Model Context Protocol March 2027 meetup`; `Claude Code agent skills NYC March 2027`.
3. Query: Find confirmed in-person New York City developer events March 1–6, 2027 about developer automation, workflow automation, AI agents, or automation tooling, with official organizer and registration pages.
   Variants: `New York developer automation March 2027 event`; `NYC automation developer meetup March 2027`; `New York AI workflow automation March 1 2027`.
4. Query: Find official event and registration information for Columbia DevFest 2027 and other NYC developer automation or agent events scheduled March 1–6, resolving the event's actual start date if listed.
   Variants: `Columbia DevFest 2027 February 5 February 6 start date NYC`; `NYC developer agent event March 2027 registration`; `New York AI automation March 2027 event`.

## Findings and candidate outcomes

### January 2027 agent orchestration

- **AI Socratic January** — search result identifies Wednesday, January 13, 2027, 6:00–9:00 PM EST, New York, and discussion of coding agents/orchestrators. This event is already in `dist/events.json`; not an addition. Organizer page: https://aisocratic.org/events/ai-socratic-january.
- No other Jan 2027 event with official organizer and registration pages surfaced in these targeted searches. Generic calendar and TechMeetups results were discovery indexes, not qualifying event evidence.

### March 1–6, 2027 MCP / skills / developer automation

- No specifically dated, qualifying NYC event with primary organizer and registration evidence surfaced in searches 2–4.
- Search results included a broad NYC AI events calendar and AI Context New York, but AI Context is dated March 16, after the scope, and its venue is TBC. No addition.
- Search result for the AI Think Tank on March 2 was a broad AI event, not specific to MCP/skills or developer automation; not a candidate.

### Columbia DevFest date check (out of gap window; discrepancy)

- Official Devpost rules page says the hackathon runs Friday, February 5 through Sunday, February 7, 2027, but says the full schedule is not yet available: [gapfill-later-01-columbia-devfest-rules.md](research/sources/gapfill-later-01-columbia-devfest-rules.md).
- Existing fetched official Devpost main-page evidence, [communities-05-columbia-devfest.md](communities-05-columbia-devfest.md), displays the schedule dates as February 6–7. These organizer-controlled sources conflict on the start date. The February 5 vs February 6 start is therefore **not resolved**; exact start time is also unpublished. Hold rather than publish as a dated event until the organizer resolves it. DevFest falls outside the January/March 1–6 gap regardless.
- The Devpost primary event/registration path is represented on the fetched main page; the rules page directs registration through Devpost. Price is not published.

### Agentic AI Enterprise Summit venue check (Feb 25–26; separate existing lead)

- Official agenda lists February 25–26, 2027; day 1 08:00–19:15, day 2 08:30–19:45; early-bird delegate pass $2,100 until Dec 18, 2026, VIP pass $3,400, registration via an online form. It labels the location “New York City” but gives no street address: [gapfill-later-02-agentic-ai-summit.md](research/sources/gapfill-later-02-agentic-ai-summit.md).
- **Five-borough venue not verified.** The official page does not provide a public address sufficient to establish a NYC borough or rule out Jersey City; do not publish as a verified NYC event on this evidence. Registration form presence is not confirmation that any pass remains available.

## Fetch log and failures

- Fetched official Columbia DevFest rules page: https://columbia-devfest-2027.devpost.com/rules — succeeded; saved to `research/sources/gapfill-later-01-columbia-devfest-rules.md`.
- Fetched official Agentic AI Enterprise Summit agenda: https://www.wisdomevents.us/agentic-ai-enterprise-summit-2026-agenda — succeeded; saved to `research/sources/gapfill-later-02-agentic-ai-summit.md`.
- Fetch failures: none.
- No event additions are recommended from this gap-fill. No registrations or purchases were made.
