# Research upcoming NYC events

This Python job uses the Claude Agent SDK to search four beats concurrently: AI builders, video engineering, creator communities and after-hours networking. Each run uses a 90-day window starting today in New York. It writes a dated candidate batch for an editor to review.

## Run with Docker

From the project root, with Docker running and an Anthropic API key that can use Claude and web tools:

```sh
docker build -t nyc-ai-research ./research
mkdir -p research-output
read -rsp "Anthropic API key: " ANTHROPIC_API_KEY
echo
export ANTHROPIC_API_KEY
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -e ANTHROPIC_API_KEY \
  -v "$PWD/dist/events.json:/data/events.json:ro" \
  -v "$PWD/research-output:/out" nyc-ai-research
unset ANTHROPIC_API_KEY
```

The key prompt is for Bash. If your environment already exports the key, skip the prompt and export lines. The key passes by environment variable name and stays out of the image. Add `--beat video --beat creators --days 45` after the image name for a narrower run. Use `--model` to select a model available to the account. The SDK budget is US$3 per beat, up to US$12 across four beats, subject to the provider's accounting and pricing.

## Review a batch

Each candidate contains an `event` object for `dist/events.json`, a primary `source` URL and a brief `evidence` note. The job checks that the model successfully requested both the source and registration URL, and deduplicates by normalized title and date or URL and date against the published catalog and current batch. A successful fetch alone cannot establish whether the host changed the schedule. Open the source, confirm the date, timezone, venue, price and current RSVP state, and add reviewed event objects to the catalog. Preserve the evidence alongside the change. Reruns may propose an unreviewed candidate again. Check suspected cross-postings with different titles manually.

Each run writes a uniquely named JSON file atomically. A failed beat is identified in the batch and produces a nonzero exit code. Retry that beat with `--beat`. Logs include UTC timestamps. The job writes to the output mount; it never deploys site changes.

## SDK references

- [Python SDK and bundled CLI](https://github.com/anthropics/claude-agent-sdk-python)
- [Python options, messages and tools](https://code.claude.com/docs/en/agent-sdk/python)
- [Structured output and error handling](https://code.claude.com/docs/en/agent-sdk/structured-outputs)
