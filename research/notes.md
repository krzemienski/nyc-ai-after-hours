# Research Notes: NYC event discovery

**Status:** complete
**Depth:** Deep; event logistics use direct organizer authority rather than press-source voting.

## Plan
- **Question:** Which additional, dated NYC gatherings can be verified for the next 90 days, especially orchestration, workflows, plugins and skills?
- **Clock:** Execution date 2026-12-07, America/New_York (EST). Ninety calendar dates inclusive: 2026-12-07 through 2027-03-06.
- **Scope:** Public in-person events in the five boroughs; no registrations, private accounts, purchases, paid API calls or production changes.
- **Audience:** Local developers and adjacent creator/video communities.
- **Deliverable:** Reviewed calendar additions, source registry and saved evidence, search/rejection ledger, coverage report, configurable native SDK researcher.
- **Baseline:** 47 listings: December 41, January 4, February 2, March 0. Social 20; AI engineering 18; video engineering 3; creators 3; creative AI 2; film/media 1.
- **Existing limits:** Four broad beats, six results each, 32 turns and $3 per beat, Docker-first; manual review retained.

## Focus Areas
| # | Area | Status | Sources |
|---|---|---|---|
| 1 | Multi-agent orchestration and production agents | collected; primary checks completed | source registry |
| 2 | Workflows and automation | collected; conflicting agent-a-thon held | source registry |
| 3 | MCP, plugins, skills and coding agents | collected; MCP build night verified | source registry |
| 4 | Developer communities and university gatherings | collected; multi-day AmeriHac retained | source registry |
| 5 | Video, creative AI, creators and small socials | collected; mixer verified; film conflicts held | source registry |

## Coverage Checklist
- [x] Establish execution clock, exact window, starting catalog counts and current limits.
- [x] Search all five areas and record organizer/platform breadth; independent searches plus two targeted gap-fill passes.
- [x] Check December, January, February and March 1–6 explicitly; no eligible March 1–6 addition verified.
- [x] Verify primary sources for year, New York time, venue/access, price and RSVP status; uncertain fields labeled.
- [x] Deduplicate cross-posts while preserving distinct sessions and multi-day spans; existing AI Socratic, Daytona, AI Tinkerers and creator exchange not duplicated.
- [x] Record additions, rejected/inaccessible sources and unresolved gaps without count targets; five reviewed additions, 47 → 52.
- [x] Document native researcher limits, partial failures and unrun paid paths; native, Docker and CI paid execution unrun.
- [x] Exercise the real calendar search, filters, date states and shareable links; browser pass succeeded with one disclosed read-only evaluation exception.

## Findings Log
- Initial landscape search: NYC agent meetups December 2026, workflows January 2027, MCP/skills February 2027. Organizer listings preferred over aggregators.
- Workflow workshop: free Eventbrite registration; Claude Pro optional. [@editor-build-agent]
- MCP build night: full, waitlist; price unlisted, not assumed free. [@editor-debug-table]
- Creator mixer: January 28, 21+, $17.62 listed. [@creative-02-january-creatives-mixer]
- DAPLab: February 2, invitation-only; price and invitation availability unconfirmed. [@orchestration-02-daplab-trustworthy-agents] [@editor-daplab-registration]
- AmeriHac: February 6–7, daily doors 9/sign-in by 10/depart 5; exact room and price unconfirmed. [@communities-02-amerihac-haskell] [@editor-amerihac-registration]
- Registration HTML metadata resolved explicit years and New York timezone offsets omitted by text extraction; excerpts saved in `sources/editor-registration-metadata.md`.
- Browser observed 52 results, all additions, searches/filters, encoded URL restoration, no-match/reset and mobile two-day card. See final report for limits and method exception.

## Conflicts & Open Questions
- No provider charge authorization or Anthropic credential supplied; do not invoke the paid SDK.
- Existing catalog evidence is preserved; this run does not claim to reverify all 47 records.
- Visual design is owned by a separate task; do not alter styles or layout.
- Agent-a-thon: direct RSVP says BATWorks and 10 am, body says NYU and 9 am check-in; hold, despite strong topical relevance. [@editor-agentathon-registration]
- Cohort V9 lab: header says Jan 29, body kickoff Jan 28; screening dates also conflict. Hold all affected entries. [@creative-09-v9-film-lab-direct]
- Production meetup: page simultaneously says Past event and Registration open; RSVP goes to membership, not a direct Luma event. Hold. [@editor-production] [@editor-production-registration]
- DevFest: rules Feb 5–7 vs overview Feb 6–7; no verified local start time. Hold. [@gapfill-later-01-columbia-devfest-rules]

## Gaps
- Later-window and plugin/skill-specific announcements must be searched, never inferred from recurrence.
- Two targeted gap-fill passes completed. No qualifying March 1–6 addition; no dedicated in-person plugin/skills-only session verified. Limitations, not proof of absence.
- Video engineering/creative-AI-specific additions remain unverified; general creator mixer is labeled as adjacent, not AI-specific.
