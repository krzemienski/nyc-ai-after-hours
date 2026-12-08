# Editorial review ledger — December 7, 2026

This is the final publication decision. Individual topic search ledgers preserve
earlier candidate recommendations; this ledger supersedes their provisional holds
or recommendations after direct editor checks. No purchases, registrations,
membership submissions, or paid provider calls were made.

## Baseline and window

- Clock: 2026-12-07, America/New_York, checked at 05:34 EST.
- Window: 2026-12-07–2027-03-06 inclusive (90 calendar dates, not today plus 90).
- Baseline: 47 records; December 41, January 4, February 2.
- Final: 52 records; December 42, January 6, February 4; March 1–6 zero.
- Original 47 records, evidence links and check dates were not changed.
- Exactly five new objects were added. Catalog order is not chronological on disk;
  the existing client sorts by date. No client filtering code or styling changed.

## Published after editorial review

All five dates fall before the March 14 DST transition: New York local time is
EST (UTC−05:00). Where extracted text omitted a year or timezone, direct public
registration HTML reads confirmed event start/end offsets and
`America/New_York`. Exact excerpts for all five additions are saved in
`sources/editor-registration-metadata.md`; AmeriHac's body specifies both dates
and the daily schedule while its metadata represents the first selectable date.

| Addition | Topic / organizer / platform | Date and local time | Logistics and honest attendance terms | Evidence |
|---|---|---|---|---|
| Build Your First AI Agent | Agent workflows / IE University, IE Northeast & Midwest / Eventbrite | Dec 15, 2026, 6:30–8:30 pm | IE New York Center, 1 Rockefeller Plaza, Floor II. Free, Reserve a spot, Going fast; no seat count promised. Device recommended; Claude Pro optional for following along, not a free software entitlement. | `sources/editor-build-agent.md`; `sources/workflows-03-nyc-ai-events-listing.md` |
| The Debug Table: Build Night + Claude MCP Demo | MCP / The Debug Table / Luma | Jan 13, 2027, 6–8:30 pm | Whole Foods, 63 Madison Ave, upstairs seating. Price unlisted. Full, waitlist available; no confirmed attendance implied. A recorded Slidev MCP demo plus working time and discussion, not a formal live talk. | `sources/editor-debug-table.md`; `sources/skills-02-debug-table-mcp-demo.md` |
| NYC Creatives Mixer | Adjacent creators / PlentyofParties / Eventbrite | Jan 28, 2027, 7–10 pm | Pod Times Square, 400 W 42nd St. 21+. $17.62 listed with Get tickets; fees/current tier must be checked at checkout. Not labeled AI-specific. | `sources/editor-creatives.md` |
| Trustworthy Agents for 2027 — DAPLab Showcase | Production-agent trust/security/evaluation / Columbia DAPLab / Eventbrite + university | Feb 2, 2027, 9 am–4:30 pm | Amazon offices, Times Square. Invitation code and photo ID required. Price and invitation availability unconfirmed. No street address or access code published in catalog. | `sources/orchestration-02-daplab-trustworthy-agents.md`; `sources/editor-daplab-registration.md` |
| AmeriHac 2027 | Adjacent open-source developers / Haskell Foundation, hosted by Jane Street / Eventbrite + foundation | Feb 6–7, 2027; doors 9 am, sign in by 10 am, depart by 5 pm each day | Organizer explicitly places it in downtown Manhattan. Registration says exact venue to be announced. No street address inferred. Free lunch does not establish a free ticket; price and availability unconfirmed. One multi-day record with `end: 2027-02-07`. | `sources/communities-02-amerihac-haskell.md`; `sources/editor-amerihac-registration.md` |

AmeriHac's initial researcher held it for missing exact venue/ticket terms. Final
review accepted it because both primary sources agree on dates, daily schedule and
NYC, the organizer specifies downtown Manhattan, and the missing exact room, price
and availability can be honestly labeled. This is different from conflicting
locations or dates. DAPLab is included as a publicly listed restricted-access event,
not as generally available admission.

## Held or rejected after verification

| Lead | Final decision and reason | Evidence |
|---|---|---|
| NYC Environmental Agent-a-thon, Feb 20 | Hold. RSVP header says 10 am–7 pm and BATWorks, Brooklyn; body says NYU and 9 am check-in. Organizer agenda also starts at 9. Do not choose a venue/start silently. | `sources/editor-agentathon-registration.md`; `sources/workflows-02-environmental-agentathon-organizer.md` |
| AI in production, Feb 18 | Hold. Official page displays both Past event and Registration open. “Register free” leads to membership, then back to event page, not a checked direct Luma RSVP. Price $0 is stated; current admission path unresolved. | `sources/editor-production.md`; `sources/editor-production-registration.md` |
| Cohort V9 Film Lab kickoff | Hold. Header Jan 29; body kickoff Jan 28. Distinct kickoff and screening not combined into invented continuous attendance. | `sources/editor-v9-lab.md` |
| Cohort V8 screening | Hold. Ticket page Dec 16 versus organizer calendar Dec 15; ticket page lacks time. | `sources/creative-11-v8-screening-direct.md`; `sources/creative-04-film-lab-cohort.md` |
| Cohort V9 screening | Hold. Lab page Feb 11 versus screening checkout Feb 12; exact time missing on checkout. | `sources/creative-09-v9-film-lab-direct.md`; `sources/creative-10-v9-screening-direct.md` |
| Columbia DevFest | Hold. Rules Feb 5–7 versus overview Feb 6–7, no published local start time. | `sources/gapfill-later-01-columbia-devfest-rules.md`; `sources/communities-05-columbia-devfest.md` |
| Agentic AI Enterprise Summit, Feb 25–26 | Hold. City-only venue does not establish an actual five-borough location; registration not completed. Snippet delegate $2,900 differs from organizer early-bird $2,100 through Dec 18. The organizer schedule does provide hours (08:00–19:15 and 08:30–19:45), superseding an initial summary that said hours were missing. | `sources/gapfill-later-02-agentic-ai-summit.md`; `sources/gapfill-summit-snippets.md` |
| Building with Claude, Dec 12 | Reject. NYC discovery page links to RSVP in Jersey City; direct RSVP controls geography. | `sources/skills-01-building-with-claude.md`; `sources/skills-08-building-with-claude-rsvp.md` |
| QCon LangChain SRE-agent session | Reject. Westin Jersey City Newport, outside five boroughs despite New York branding. | `sources/orchestration-01-qcon-langchain-sre.md` |
| Voxel51 MCP/Agents/Skills, Feb 25 | Reject. Zoom, online, 9–11 am PST; not local in-person. | `sources/skills-04-mcp-agents-skills-february.md` |
| AI Context New York | Hold/outside leads. Organizer says date/venue unconfirmed; secondary March 16 date would be outside window anyway. | `sources/skills-05-ai-context-new-york.md` |
| AI Socratic March | Reject from this window: March 17. | `sources/skills-10-ai-socratic-march.md` |
| Digiday Creator Strategies | Hold. Organizer date/venue/price known but no event hours verified; adjacent business conference, not a verified small creator social. | `sources/creative-03-february-digiday-creators.md` |
| Winter Film Festival | Hold. Festival dates and networking described but no verified attendee schedule/ticket state. | `sources/creative-05-winter-film-festival.md` |
| NYICFF | Reject as scope fit. Family/cinephile festival, not a verified developer/creator networking event; overlapping dates are not enough. | `sources/creative-07-nyicff-dates.md` |
| Fractal Accelerator | Reject as event addition. Multi-week cohort/course, not a standalone public gathering. | `sources/workflows-snippets.md` |
| CAMentrepreneurs January | Hold. Third-party 2027 title conflicts with organizer 2026 year; primary future event not established. | `sources/workflows-searches.md`; `sources/workflows-snippets.md` |
| AI Think Tank March 2; AI 2030 March 1 | Not promoted from snippets. General AI/investment focus and/or venue and direct event evidence insufficient. Not claims of cancellation or nonexistence. | `sources/orchestration-snippets.md`; `sources/gapfill-later-search-log.md` |
| Claude Community NYC, n8n, Temporal, NYU, Hugging Face, Video Tech NYC, SMPTE | Community/discovery leads only where no eligible dated event was directly established. Do not project recurrence. | Topic search ledgers; `sources/skills-06-claude-community-nyc.md`; `sources/communities-06-nyu-calendar.md` |

## Deduplication decisions

Existing AI Tinkerers Dec 14, AI Socratic Jan 13/Feb 17, Daytona Dec/Jan, Build a
GTM Automation Dec 12, Creator Holiday Mixer Dec 9 and Content Creators Exchange
Dec 12 were not re-added under cross-posted titles. Same date is not a duplicate:
Debug Table and AI Socratic Jan 13 are different organizers, venues and sessions.
AmeriHac is one two-day event, not one entry per registration date.

## Search and access audit

51 recorded search calls: initial landscape 1; orchestration 8; workflows 10;
MCP/skills 7; developer/university communities 9; creative/video/socials 9;
later-window gap fill 4; summit/date gap fill 3. Each used multiple keyword
variants. Query text and search-only snippets are preserved in the seven topic/
gap ledgers listed by `sources.json`. This is a bounded research pass, not an
exhaustive crawl of all NYC platforms.

Initial landscape query: “Which New York City in-person agent orchestration
developer events are announced for December 2026 through March 2027?”
Variants: “NYC agents December 2026 meetup”; “New York agent workflows January
2027”; “NYC MCP skills February 2027”. It surfaced Daytona (already cataloged),
Chancity/Agentic Organizations/NYC AI Events discovery indexes, QCon-adjacent
agent leads and an out-of-window AI Context listing. No landscape snippet was
used as publication evidence.

No search/fetch transport failures were reported by the five topic researchers,
two gap-fill researchers, or editor checks. This does **not** mean all booking
details were accessible: invitation-code access, member/login RSVP flows, exact
venue disclosures and live capacity could not be inspected without crossing the
read-only boundary. No private accounts, invitation codes, or registrations were
used. Unknown capacity and ticket fees remain explicitly unknown.

## Browser verification

The completed browser pass observed 52 events, all five additions, working search,
community filters, upcoming/all/past date states, no-match/reset states and restored
encoded shareable links. AmeriHac rendered as one two-day card. DAPLab and AmeriHac
had no Map links. Mobile 390×844 showed usable controls and the multi-day card;
the long selected community label was clipped slightly and the navigation wrapped.
No application console error was observed by the tester. A preview screenshot's
resource 404 was identified as `/favicon.ico`, not the catalog.

No verification harness or static validator was run. The tester disclosed one
read-only browser `page.evaluate` text read before recognizing the explicit
restriction. It did not alter state, but it was a deviation from the requested
browser-tool-only method. All other checks used browser interactions/snapshots.
The browser clock itself and a simulated mid-span date were not read or changed;
the initial/current-day grouping and multi-day display were observed, and the
existing `event.end` past-date comparison was inspected in source. The paid SDK,
Docker and CI execution paths were not run.
