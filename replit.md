# Running on Replit

The public site is a static site in `dist/`. On the `research-dashboard` branch,
the Replit `Start application` workflow rebuilds source downloads and serves
both the public calendar (`/`) and the Researcher Dashboard (`/dashboard`) on
port 5000:

```sh
sh scripts/release.sh && python3 dashboard/server.py
```

Use the Replit preview to open the site. No package installation, Docker, or
secrets are needed to run the public site. The optional event-research workflow
is separate and requires its documented Anthropic API key.

Research runs natively with `python3 research/research.py --plan`; see
`research/README.md` for dependencies, explicit paid-run approval, and editorial
review. Never publish candidates automatically or run a provider-paid job without
approval. For verification, do not write or execute Playwright/Node/shell harnesses
or validation scripts; use the real app through browser tools directly.
## Publishing

Keep this project a **Static** site with `dist` as the public directory and
`sh scripts/release.sh` as its build command. No production run command is
needed. The release command generates the ignored ZIP, Git bundle, and static
Git endpoint from the public-source manifest without needing checkout history.
It also runs automatically after task merges and before the workspace preview.
Keep `scripts/source-files.txt` current when adding public source files; never
commit generated downloads. Publishing settings are recorded in `.replit`;
changes take effect on the next publish.

Keep publishing security checks enabled and review any findings in Security
Center. A dependency audit may report that no packages were found because the
public site has no package manifest; this is not a successful dependency scan.
## Surface design

Keep the existing static stack. Every site-owned canvas, panel, card, highlight
and form control must use true black (`#000000`), including hover states.
No gradients or near-black surface shades. Shared surface tokens in
`dist/nk-system.css` intentionally resolve to the same black; use borders,
spacing, typography and existing cyan/pink accents for hierarchy.
`dist/summit-theme.css` and the Summit page's layout styles must follow those
tokens. Document examples in `dist/system.html`. Palette swatches and the
embedded map provider's content are the only exceptions to surface fills.
Keep statuses in words and keyboard focus visible. Check the real pages at
desktop and mobile sizes using browser tools, never verification scripts.
