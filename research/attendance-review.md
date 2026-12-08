# Structured attendance review

Reviewed December 7, 2026 against the existing 52 catalog records and the saved
editorial evidence. This is a classification review of the last checked terms,
not a new claim of live ticket availability.

Every record in `dist/events.json` has an explicit `attendance` object:

- `registration`: `open`, `approval`, `waitlist`, `invite-only`, `sold-out`,
  or `unconfirmed`.
- `price`: `free`, `paid`, `mixed`, or `unconfirmed`. Free means entry only,
  not drinks, software, or other optional expenses.
- `age`: `all-ages`, `21-plus`, or `unconfirmed`.

## Review rules and decisions

Each record was individually classified from its existing explicit terms.
“Register”, “RSVP”, “registration open”, “reserve a spot”, and an available
ticket link establish an open registration path at the recorded check, not a
guaranteed seat. Explicit approval/apply terms establish approval; an explicit
waitlist takes precedence over a general application path. Invitation-only takes
precedence over approval. Sold out is separate, never silently treated as waitlist.
Prices and age policies are independent of admission.

- LiveCon: “confirmation required” alone does not establish either open or
  approval-based registration, so admission stays unconfirmed.
- SVG workshop and Digital Engagement Forum: industry credentials/registration
  are retained in the original visible status; neither establishes the specific
  admission mechanism, so registration and price stay unconfirmed.
- Coffeehouse: invitation only, despite also mentioning approval.
- HeyGen: sold out, not waitlist.
- Film Fatales: mixed price (members free, others paid), not universally free.
- Vapi After Hours and B2B AI Mixer: explicitly 21+ in the existing checked
  status. NYC Creatives Mixer: 21+ in the venue and
  `sources/editor-creatives.md`; open ticket path and listed paid price.
- Debug Table: waitlist with unconfirmed price, supported by
  `sources/editor-debug-table.md`.
- DAPLab: invitation only and unconfirmed price, supported by
  `sources/editor-daplab-registration.md`. Photo ID and invitation-code
  requirements remain visible; no private address or code is added.
- AmeriHac: unconfirmed admission and price; free lunch proves neither.
  `sources/editor-amerihac-registration.md` explicitly says “all ages”.
  The event remains one record with its original end date.
- All other age policies stay unconfirmed: a bar, alcohol, a professional
  audience, or missing age text is not proof of either 21+ or all-ages entry.
- All prices without explicit existing admission-price terms stay unconfirmed.
  Existing AI Socratic prices are classified as paid from the recorded catalog,
  not represented as newly verified prices (see the discovery report's caveat).

The browser filters and card action labels use only these structured values,
not runtime pattern matching on status, description, or venue.

## Browser verification

A direct browser interaction pass (no verification scripts or harnesses) observed:

- 52 default events: 14 open, 26 approval, 5 waitlist, 2 invitation-only,
  4 unconfirmed, and 1 sold out.
- Free entry returned 28; hiding known 21+ returned 49; confirmed all ages
  returned only AmeriHac. The three known 21+ events were Vapi, B2B AI Mixer,
  and the January Creatives Mixer. Unknown age policies remained included
  when hiding known 21+ events.
- Debug Table plus MCP & skills, all dates, waitlist, and unconfirmed price
  produced one result; reloading the resulting URL restored all selections.
- Legacy search/community/date URLs defaulted the new controls to all.
  Invalid values safely defaulted, unrelated parameters and nonlegacy hashes
  survived changes, and empty intersections could be cleared.
- DAPLab and AmeriHac had no Map link. AmeriHac remained one Feb 6–7 card.
- At 390×844 the controls and cards stayed within the viewport with true-black
  surfaces. Some long selected option text was clipped by native controls.
- Search keyboard shortcut and visible focus on search/card links worked.
  Result counts updated on input. Native select keyboard interaction could
  not be confirmed: the browser tooling skipped selects on Tab and did not
  operate their popups with arrow keys, despite ordinary labeled, enabled
  native select markup and visible-focus CSS. A focused follow-up reproduced
  this tooling limitation; keyboard selection is not claimed as verified.

The workflow started cleanly. A preview capture's missing favicon did not affect
catalog or script loading. No attendee was registered, no external form was
submitted, and no paid calls were made.
