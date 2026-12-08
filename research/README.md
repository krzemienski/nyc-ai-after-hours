# Research upcoming NYC events

The Claude Agent SDK researcher proposes events; **it never edits or publishes the
calendar**. Seven selectable beats cover orchestration, workflows, MCP/plugins/
skills, builders, video engineering, creators and socials. Each beat is searched
in bounded date slices so later months are not crowded out by this week's events.

## Researcher GUI (this branch)

To configure beats, custom prompts, and budgets in a browser, stream live runs,
and review/approve candidates into `dist/events.json`:

```sh
python3 dashboard/server.py
```

Open `/dashboard` for the Researcher Dashboard (and `/` for the public
calendar). Set `ANTHROPIC_API_KEY` in your own environment (or Replit Secrets)
and install `research/requirements.txt` before starting a paid run. Zero-cost
`--plan` previews work without credentials or the SDK.

## Native Replit use (no Docker required)

From the project root, install the declared dependency with the project's Python
package manager:

```sh
pip install -r research/requirements.txt
python3 research/research.py --plan
```

The requirements explicitly pin the SDK's transitive `python-multipart` dependency
to `0.0.34`, above the `0.0.31` minimum covering the reported denial-of-service,
arbitrary file write and parameter-smuggling advisories. The optional container
installs this same requirements file so native and container installs share the
security pin.

`--plan` requires neither the SDK nor credentials and makes no provider requests.
The default window is **90 calendar dates including today**, determined in
`America/New_York`: on December 7, 2026 it ends March 6, 2027. Paths are relative
to the project root, not `/data` or `/out`.

Before a paid run, check available Replit integrations. This job requires a
compatible Anthropic account/key for the Claude Agent SDK's web tools; do not
silently substitute another provider. Configure `ANTHROPIC_API_KEY` through
Replit Secrets, never in source, command-line arguments, chat, or a committed file.
**Obtain approval for provider charges first.** Then, and only then:

```sh
python3 research/research.py --approve-cost --total-budget-usd 12
```

No paid run was executed for the December 7 research release: neither an
Anthropic credential nor charge authorization was supplied. The implementation
is not a claim that the installed SDK, provider model access, web tools, billing,
or structured-output path has been exercised. The actual editorial research used
the available web research tools; see [the evidence report](nyc-discovery-2026-12-07.md).

## Breadth and resource controls

| Option | Default | Meaning |
|---|---:|---|
| `--days` | 90 | 1–366 dates, including today |
| `--beat` | all seven | Repeat to select specific topics |
| `--slice-days` | 30 | At most 90 days per topic/date cell |
| `--searches` | 5 | Requested varied searches per discovery cell |
| `--pages` | 2 | Requested maximum listing pages per platform/organizer |
| `--leads-per-cell` | 20 | Hard output lead limit passed to verification; 1–100 |
| `--max-turns` | 32 | SDK turn limit per stage |
| `--timeout-seconds` | 600 | Wall-clock timeout per stage |
| `--concurrency` | 2 | Maximum active cells |
| `--total-budget-usd` | 12 | Total allocated SDK budget, split across all stages |
| `--prompt` | empty | Optional additional editorial focus appended to discovery prompts |
| `--model` | `sonnet` | Existing SDK alias; `CLAUDE_MODEL` also supported |
| `--catalog` | `dist/events.json` | Read-only baseline |
| `--output` | `research-output` | Private local batch/evidence destination |

Default: 7 topics × 3 date slices = 21 cells, at most 42 SDK calls (discovery
and verification), about $0.286 allocated per call. That small allocation may
produce incomplete cells; increase only with approval or select fewer beats.
Search/page counts are **prompt targets**, not SDK-enforced tool-call caps.
The turn, timeout, concurrency and output limits bound work; actual queries and
fetches are saved for inspection. Budgets are provider/SDK accounting controls,
not a guaranteed invoice ceiling: in-flight requests and tool charges may
overshoot. There are no automatic retries or unbounded pagination.

The existing `sonnet` model alias is preserved, not silently changed. Model
selection guidance was consulted; account access must be checked before choosing
an explicit replacement. Use `--model` only with an account-supported model.

Example narrower plan, then an explicitly approved run:

```sh
python3 research/research.py --beat skills --beat orchestration --days 45 --plan
python3 research/research.py --beat skills --beat orchestration --days 45 \
  --approve-cost --total-budget-usd 6
```

## Discovery, verification, review

1. Discovery searches organizer sites, Luma, Meetup, Eventbrite, Partiful and
   university calendars, returning dated leads and explicit gaps.
2. A separate SDK session fetches each primary and RSVP page. Search snippets
   cannot qualify a candidate. Rejections and unknown details are reported.
3. Local checks require valid dates inside the assigned slice and successful
   fetch records for both URLs. These checks establish a fetch, **not truth**:
   blocked-page responses, stale pages, timezones and model errors still require
   an editor. Full tool requests/results are saved alongside coverage.
4. Every candidate remains `review_status: pending`. Open the evidence and both
   URLs; confirm exact year, New York local start/end, five-borough venue,
   networking format, restrictions, price and RSVP state. Use `Price unlisted`
   and `Availability unconfirmed` where appropriate. Keep approval-only street
   addresses empty. Do not invent dates for undated communities.
5. Compare suspected cross-posts manually. Exact canonical URL/date/time matches
   are suppressed with a reason; normalized matching titles, overlapping spans
   and reused registration URLs are **flagged**, never automatically merged.
   Distinct sessions remain separate; multi-day entries retain `end`. Review
   candidates against the catalog again immediately before publication.
6. Copy only reviewed `event` objects to `dist/events.json`, preserving the
   primary `source`, `checked` date, and evidence in a tracked research release.
   Output and paid tool traces stay local until sanitized and deliberately
   selected for publication. No addresses or private access codes may leak.

## Reporting and partial failure

Each uniquely named JSON batch is written atomically. It records the baseline
count, exact window, configured limits, per-topic/date-cell discovery and
verification status, leads, source requests/results, available cost totals,
organizers/platforms, rejection reasons, gaps and pending candidates. Empty
results are not proof that no events exist. Cross-topic and cross-platform
duplicates still require editorial review.

Any failed stage/cell produces `partial: true`, `failed_cells` and exit code 1,
without discarding completed cells. Retry only the affected beats with a newly
approved budget. A timeout or exhausted provider budget can lose that stage's
structured output, but completed tool responses remain in its audit. A hard
process kill (including CI timeout) may prevent final batch writing entirely.

## Optional external Docker

Docker is not needed or supported for native Replit execution. The researcher is
run locally (or via a separate dashboard branch later), never in CI. The existing
image remains available on external Docker hosts:

```sh
docker build -t nyc-ai-research ./research
mkdir -p research-output
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -e ANTHROPIC_API_KEY \
  -v "$PWD/dist/events.json:/data/events.json:ro" \
  -v "$PWD/research-output:/out" nyc-ai-research --plan
```

After charge approval, replace `--plan` with
`--approve-cost --total-budget-usd 12`. Keys pass by environment variable name.

## SDK references

- [Python SDK and bundled CLI](https://github.com/anthropics/claude-agent-sdk-python)
- [Options, messages and tools](https://code.claude.com/docs/en/agent-sdk/python)
- [Structured output](https://code.claude.com/docs/en/agent-sdk/structured-outputs)
