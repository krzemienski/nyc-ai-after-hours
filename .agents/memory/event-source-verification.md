---
name: Event source verification
description: Handling missing years, timezone metadata, and contradictions in NYC event listings.
---

When an event page's extracted text omits the year or timezone, check the public
registration page's event-specific structured date metadata before publishing.
Do not infer the year from weekdays, artwork filenames, copyright, or related
events. Do not accept a research summary's year claim unless the saved evidence
actually exposes it.

**Why:** Eventbrite text extraction omitted the workshop's explicit year, yet a
research summary initially attributed a year to it. Direct registration metadata
resolved the year and New York offset. Luma metadata likewise distinguishes
event-local times from other timezone strings present in the same response.

**How to apply:** Save relevant start/end/timezone excerpts with their direct
source URL and retrieval date. For multi-day events, compare metadata against
the body: metadata can represent only the first selectable date.

Distinguish missing fields from contradictory logistics. Unknown price, capacity,
or exact room may be honestly labeled when the date/time and NYC borough are
verified; conflicting dates, start times, or venues require holding the event.

**Why:** Primary organizer and registration pages can contradict themselves or
each other. Silently choosing one value creates false certainty, while demanding
a public street address would exclude legitimate restricted-access gatherings.

**How to apply:** Preserve both conflicting statements and the final editorial
decision. Never treat free lunch as proof of free admission or a membership
signup as a directly verified event RSVP.
