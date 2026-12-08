# Direct registration metadata checks

Retrieved December 7, 2026, from the five public registration HTML responses.
These are source-research HTTP reads, not application verification harnesses.
Only event start/end and timezone properties were selected from the responses;
no account, credential, checkout or registration request was used.

The text extractor omits some explicit years/timezones. In particular, the
Build Your First AI Agent text page says only “Tuesday, December 15” and cannot
by itself establish 2026. The event's embedded structured data resolves that gap.
Do not use image dates, weekday inference or related events as year evidence.

## Build Your First AI Agent

URL: https://www.eventbrite.com/e/build-your-first-ai-agent-tickets-2004279732634

```json
"startDate":"2026-12-15T18:30:00-05:00"
"endDate":"2026-12-15T20:30:00-05:00"
"startDate":{"timezone":"America/New_York"
"endDate":{"timezone":"America/New_York"
"timezone":"America/New_York"
```

## The Debug Table

URL: https://luma.com/1v66yhh0

```json
"startDate":"2027-01-13T18:00:00.000-05:00"
"endDate":"2027-01-13T20:30:00.000-05:00"
"end_at":"2027-01-14T01:30:00.000Z"
"start_at":"2027-01-13T23:00:00.000Z"
"timezone":"America/New_York"
```

The local-offset JSON-LD start/end and UTC event start/end agree. The response
also contained unrelated timezone strings; those were not used to set times.

## NYC Creatives Mixer

URL: https://www.eventbrite.com/e/nyc-creatives-mixer-fashion-film-music-creators-founders-tickets-2005159273364

```json
"startDate":"2027-01-28T19:00:00-05:00"
"endDate":"2027-01-28T22:00:00-05:00"
"startDate":{"timezone":"America/New_York"
"endDate":{"timezone":"America/New_York"
"timezone":"America/New_York"
```

## DAPLab Showcase

URL: https://www.eventbrite.com/e/daplab-showcase-ai-agents-for-work-tickets-2004285295272

```json
"startDate":"2027-02-02T09:00:00-05:00"
"endDate":"2027-02-02T16:30:00-05:00"
"startDate":{"timezone":"America/New_York"
"endDate":{"timezone":"America/New_York"
"timezone":"America/New_York"
```

## AmeriHac 2027

URL: https://www.eventbrite.com/e/amerihac-2027-tickets-2003438356054

```json
"startDate":"2027-02-06T09:00:00-05:00"
"endDate":"2027-02-06T17:00:00-05:00"
"startDate":{"timezone":"America/New_York"
"endDate":{"timezone":"America/New_York"
```

This metadata is for the first selectable date. The organizer and registration
body independently state February 6 **and 7** and specify that the same daily
doors/sign-in/departure schedule applies each day. Therefore the calendar keeps
one record with `end: 2027-02-07`, not just the metadata's first date and not
invented separate sessions.
