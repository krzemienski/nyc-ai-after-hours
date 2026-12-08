---
name: No CI workflows
description: Standing rule prohibiting GitHub Actions or any CI in this repository.
---

Never add, configure, or run GitHub Actions or any CI workflows in this repository.

**Why:** The user explicitly stated there should be no CI whatsoever; the researcher is run locally by users with their own environment variables, or eventually via a separate dashboard branch.

**How to apply:** Do not create or reference `.github/workflows/` files in docs, scripts, or releases.
