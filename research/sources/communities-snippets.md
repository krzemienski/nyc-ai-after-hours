# NYC developer-community event research — search/snippet audit
Checked: 2026-12-07. The search provider did not expose publication dates for the snippets below; event dates are distinct from publication dates. No webFetch failures.

## Exact searches run (each query and variants)
1. Query: Find verified in-person NYC AI Tinkerers events scheduled between December 7, 2026 and March 6, 2027, including organizer or registration pages.
   Variants: NYC AI Tinkerers December 2026 | AI Tinkerers New York 2027 | NYC AI meetup events 2026
2. Query: Find in-person NYU or Columbia developer community and AI events in New York City during January 2027, with official event pages.
   Variants: NYU Columbia AI January 2027 meetup | NYU developer events January 2027 | Columbia open source meetup 2027
3. Query: Find verified New York City Hugging Face developer, open-source, or community events scheduled for February 2027.
   Variants: New York Hugging Face February 2027 | Hugging Face NYC events 2027 | NYC open source February 2027
4. Query: Find verified in-person NYC developer community meetups scheduled March 1 through March 6, 2027, including official event listings.
   Variants: NYC developers March 2027 meetup | New York tech meetup March 2027 | NYC open source event March 2027
5. Query: Search university developer communities, open-source groups, and programming meetups in New York City with event listings in December 2026 through March 6, 2027.
   Variants: NYC university developer events 2027 | New York open source meetup 2027 | NYC developer community events 2026
6. Query: Find organizer-posted in-person New York City software engineering, Python, JavaScript, or open-source meetups dated January to March 6, 2027.
   Variants: NYC Python meetup 2027 | NYC JavaScript meetup March 2027 | NYC software developers 2027
7. Query: Find official organizer pages for developer, open-source, or university community events in New York City March 1–6, 2027.
   Variants: NYC developers March 2027 | NYC open source March 2027 | NYU tech event March 2027
8. Query: Find New York City university and developer community event listings for January and February 2027 from NYU, Columbia, or Hugging Face.
   Variants: NYU Columbia developer January 2027 | Hugging Face NYC February 2027 | NYC developer meetup February 2027
9. Query: Find the official Columbia DevFest 2027 event page and organizer/registration details for the February 6-7 event in New York.
   Variants: Columbia DevFest 2027 official | Columbia DevFest 2027 Devpost | Columbia University DevFest Feb 2027

## Search-snippet evidence (URLs, titles, snippets)
- AI Tinkerers NYC organizer event, title “AI Agents in Production Demo Day ft. Sona. Spotlight: Restaurant and Retail AI,” https://nyc.aitinkerers.org/p/ai-agents-in-production-demo-day-ft-sona-spotlight-restaurant-and-retail-ai — “Date Monday, December 14 · 6:00 PM … Location New York City … Register … Attendance requires organ…” Search result from query 1. Direct event page fetched and saved as communities-01-ai-tinkerers-dec-2026.md; use fetched evidence for event details.
- Haskell Foundation, “AmeriHac 2027,” https://haskell.foundation/events/2027-amerihac.html — “Second edition of the Haskell Foundation’s North American hackathon … Location: New York, New York … Dates: February 6-7, 2027 … Jane Street has kindly agreed to host…” Search result from query 3. Direct organizer page fetched and saved as communities-02-amerihac-haskell.md.
- AI Socratic, “AI Socratic January,” https://aisocratic.org/events/ai-socratic-january — “Wednesday, January 13, 2027 / 6:00 PM - 9:00 PM EST / New York, US … dialogues with top AI engineers, researchers, and founders discussing new models, coding agents…” Search result from query 2. Direct event page fetched and saved as communities-03-ai-socratic-jan.md.
- AI Socratic, “AI Socratic February,” https://aisocratic.org/events/ai-socratic-february — “Wednesday, February 17, 2027 / 6:00 PM - 9:00 PM EST / New York, US … dialogues with top AI engineers, researchers, and founders…” Search result from queries 3 and 8. Direct event page fetched and saved as communities-04-ai-socratic-feb.md.
- Devpost / Application Development Initiative, “Columbia DevFest 2027,” https://columbia-devfest-2027.devpost.com/ — “DevFest 2027 is Columbia’s annual week of learning, building, and hacking, hosted by ADI … workshops…” Search result from query 9. Direct event listing fetched and saved as communities-05-columbia-devfest.md.
- NYU official “Events & Community,” https://www.nyu.edu/life/information-technology/artificial-intelligence-at-nyu/learn-explore/events.html — “AI events, working groups, and community programming from across NYU…” Search result from query 2. Direct official page fetched and saved as communities-06-nyu-calendar.md; no dated target-window event listed.
- The Lineup, “Cybersecurity, AI and IT meetups in New York,” https://thelineup.dev/us/new-york/ — snippet states “45 upcoming in-person events in Manhattan, New York, Brooklyn… Updated Nov 30.” Search result from query 4. Not used to propose any event: the search result is only an aggregator overview and gives no target-window event-specific details; no direct organizer listing was established.
- AI Events New York, “AI meetups in New York,” https://aieventsnyc.com/events/type/meetup — snippet says 21 upcoming New York AI events from Dec 3, 2026 to May 11, 2027. Search result from query 4. Rejected as an event citation because this is a listing hub, not a dated event-specific organizer source.
- Columbia DevFest rules, https://columbia-devfest-2027.devpost.com/rules — search snippet says dates Feb 5–7, 2027, Columbia University, NYC, with full schedule to come. Not separately fetched; the main Devpost event page is fetched instead.
- NYU official calendar (above) did not disclose dated January–March 6 entries on the fetched page. Undated recurring AI Co-Lab/working-group descriptions were rejected as events because dates, times, and in-person availability are not established.

## Rejected or unverified listings
- Columbia CryptoEconomics Workshop, Jan 6–7, 2027 (https://entrepreneurship.columbia.edu/event/columbia-cryptoeconomics-workshop/): not a developer-community/open-source event from its search description; also actual program type not confirmed in this research.
- Columbia DevFest result on HackathonRadar (https://www.hackathonradar.com/database/hackathon/columbia-devfest-2027): aggregator only; replaced by the direct Devpost listing.
- AI Socratic events are verified dated community events but already present in dist/events.json, so not proposed as additions; AI Socratic March not found in the target March 1–6 interval.
- AI Tinkerers Dec 14 event is verified but already present in dist/events.json, so not proposed as an addition.
- AI Tinkerers Dec 17 “Abliterated Models Demo Day ft Veris” surfaced in a third-party calendar, but was not fetched from its organizer page in this research; rejected as an addition pending direct organizer verification.
- No usable developer/open-source community event surfaced for March 1–6, 2027. Search results for March 4 networking event were founder/investor-oriented rather than developer community, so rejected.

## Failed URLs
None.
