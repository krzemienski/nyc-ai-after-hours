# FOCUS: MCP plugins, skills, and coding agents — search audit

Checked: 2026-12-07 (New York date). Research window: 2026-12-07 through 2027-03-06 inclusive. Existing catalog inspected: dist/events.json (through 2027-02-17 in this focus area; AI Socratic January and February already present).

## Exact webSearch calls
All calls used webSearch({query, searchQueries}); all completed. No search failures.

1. query: NYC MCP Claude skills December 2026 in-person events
   searchQueries: NYC MCP Claude skills 2026 | New York MCP meetup December | Claude skills workshop NYC 2026
2. query: New York Cursor Claude Code January 2027 in-person meetup events
   searchQueries: Cursor Claude Code NYC January 2027 | New York coding agents meetup 2027 | Claude Code workshop NYC 2027
3. query: NYC plugins coding agents February 2027 in-person events
   searchQueries: NYC agent plugins February 2027 | coding agent meetup New York 2027 | MCP skills workshop NYC February
4. query: New York MCP March 2027 meetup in person
   searchQueries: New York MCP meetup March 2027 | NYC Model Context Protocol 2027 | MCP developers event NYC 2027
5. query: New York in person MCP Claude Code coding agent events March 1 2 3 4 5 6 2027
   searchQueries: NYC MCP meetup March 2027 | Claude Code workshop March NYC 2027 | coding agents New York Mar 2027
6. query: NYC in-person MCP skills plugins workshop February 2027 meetup
   searchQueries: MCP skills NYC February 2027 | Claude plugins meetup NYC 2027 | MCP workshop New York 2027
7. query: NYC in-person coding agent Cursor Claude Code meetup December 2026
   searchQueries: Claude Code NYC December 2026 | Cursor agents New York 2026 | MCP plugins NYC meetup 2026

## Candidate and rejection audit
- **The Debug Table: Build Night + Claude MCP Demo**, Jan 13: allAI.events discovery listing (https://allai.events/event/the-debug-table-build-night--claude-mcp-demo-2) referred to Luma organizer registration https://luma.com/1v66yhh0. Fetched both; NYC location and Slidev MCP server demo confirmed by direct Luma. **Full; waitlist only** as of 2026-12-07, so surfaced as a verified but currently waitlisted proposed listing, not an open-ticket claim. Evidence: skills-02 and skills-07.
- **AI Socratic January**, Jan 13: verified organizer page; already in dist/events.json, so not proposed as a duplicate. skills-03.
- **AI Socratic February**, Feb 17: verified organizer page; coding agents explicitly included; already in dist/events.json, so not proposed as a duplicate. skills-09.
- **Building with Claude**, Dec 12: AI Socratic search result and event page suggested New York, but the event page's RSVP link resolves to the organizer Meetup event in **Jersey City, NJ** and the direct source gives a different time (11 am); rejected from NYC catalog. Sources skills-01 and skills-08.
- **MCP/Agents/Skills Meetup**, Feb 25: rejected as an NYC in-person event; Voxel51 organizer confirms online on Zoom and 9–11 am PST. Source skills-04.
- **AI Context New York**: search listings claimed Mar 16, 2027, which is after the window; the organizer page says date and venue TBC, so not a verified in-window listing. Source skills-05. Search discovery URL https://zevente.com/e/ai-context-new-york-2027-x27fdx (not fetched; third-party listing only).
- **AI Socratic March**: verified organizer page dates it Mar 17, after the Mar 6 cutoff. Source skills-10.
- **Claude Community NYC**: fetched landing page, useful as an undated community lead, not sufficient evidence for an addition. It promotes meetups/workshops generally and showed a Dec 8 build-day reference; no specific event within the remainder of the range was verified from this page. Source skills-06.
- **Mastering Claude Code: New York**, search-only result at https://wyrl.io/discover/mastering-claude-code-new-york, stated Dec 7, 10 am–4 pm. Excluded from future additions because it was scheduled on the check date and the only located source was a third-party event page, not verified against organizer registration.
- **NYC Agent-a-thon for the Environment**, search-only AllAI.Events listing, Feb 20: not included because search snippet did not establish MCP/skills/plugins/coding-agent focus and no primary source was fetched.
- March 1–6: targeted search query 5 found no clearly dated, relevant in-person NYC listing for this exact sub-window. Search results returned broader calendars, but no specific event from March 1–6.

## Failed URLs
None. No webFetch call threw. Search-only pages above were not treated as verified event sources.
