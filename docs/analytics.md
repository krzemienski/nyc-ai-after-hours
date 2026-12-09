# Custom analytics

Two services measure the site. Replit injects its analytics tracker when
analytics is enabled in Publishing settings. Google Analytics 4 (G-CZSDM1X8YK)
and the Google tag (GT-NBQQQ6CN) load from the `<head>` of `index.html`,
`summit-2026.html` and `system.html`. `dist/privacy.html` describes both to
visitors. When you add, remove or change a tracker or an event below, update
`dist/privacy.html` in the same change.

`dist/analytics.js` adds delegated interaction listeners on the calendar, Summit
guide, and design-system page. It tolerates an absent tracker, synchronous errors,
and rejected tracking requests without interrupting navigation.

| Event | Meaning | Properties in addition to `page` |
| --- | --- | --- |
| `event_link_clicked` | A host/registration action was clicked, not a completed RSVP | `event_title`, `category`, `action`, `host` |
| `event_source_opened` | Supporting source clicked on a calendar card | `event_title`, `category` |
| `venue_map_opened` | Event directions or guide map link clicked | `event_title`, `category` on cards; `location` elsewhere |
| `community_opened` | Community directory link clicked | `community`, `host` |
| `calendar_searched` | Nonempty search settled for 600 ms | `query_length` bucket, `results_count` |
| `calendar_filter_changed` | Calendar dropdown changed | `filter`, `value`, `results_count` |
| `summit_filter_changed` | Summit day/format dropdown changed | `filter`, `value`, `results_count` |
| `venue_selected` | Summit venue selector changed | `venue_index` |
| `resource_opened` | Source archive, Git bundle, JSON data, or CSS link clicked | `resource` |
| `summit_info_opened` | Official Summit information link clicked | `topic` |

`page` is one of `calendar`, `summit`, or `design_system`. No search text,
full destination URLs, venue addresses, personal information, or free-form user
content is passed as custom-event properties. Public event titles and public
community names identify which listings visitors use.

Resource events measure link clicks, not successful downloads; host clicks do
not prove an external registration was completed. Search length is bucketed,
and duplicate consecutive searches are suppressed. Tracking makes no extra
initial events for filters restored from the page URL.

Custom properties exclude search text, but calendar searches are also stored
in the page URL by the existing sharing feature. Automatic pageview URL
collection is managed separately by the injected tracker and Publishing
settings; this file does not change that behavior.
