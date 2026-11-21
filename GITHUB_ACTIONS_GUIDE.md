# GitHub Actions Guide

How the CI workflow is wired today, and **exactly what to change** if you ever want it to run
on another branch, on pull requests, or for a different tag pattern.

- **Workflow file:** `.github/workflows/ci.yml`
- **Default branch:** `main`
- **Current rule:** CI runs for the `main` branch and for tags created from `main`. Nothing else.

---

## 1. What runs today

| Trigger | Does CI run? | Notes |
| --- | --- | --- |
| Push to `main` | ✅ Yes | Every commit merged into `main`. |
| Push of a `v*` tag | ✅ Yes, **only if** the tag points at a commit that is on `main` | A tag made from a feature branch is rejected. |
| Push to any other branch (`feature/*`, `develop`, …) | ❌ No | The workflow is never even started. |
| Manual run ("Run workflow") started on `main` | ✅ Yes | |
| Manual run started on any other branch | ❌ No | The guard job rejects it. |
| Pull request opened/updated | ❌ No | PR checks are currently **disabled** on purpose — see §4.2 to bring them back. |

When a run is rejected, only the tiny `guard` job executes (about one minute) and everything else
is skipped, because `quality`, `test` and `build` all declare `needs: [guard]`.

---

## 2. How the rule is enforced (two places, not one)

The restriction is enforced in **two independent places**. This is the single most important thing
to understand before you edit anything: **changing only one of them will not work.**

### Place 1 — `on:` triggers (`.github/workflows/ci.yml`, lines 18–22)

```yaml
on:
  push:
    branches: [main]
    tags: ["v*"]
  workflow_dispatch:
```

This decides **which events can start the workflow at all**. A push to `develop` never starts it,
because `develop` is not listed under `branches`.

### Place 2 — the `guard` job (`.github/workflows/ci.yml`, lines 45–85)

```yaml
  guard:
    name: "Verify trigger (main, or a tag on main)"
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - name: Checkout repository (full history)
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Verify this run is allowed
        run: |
          # 1) main branch  -> allowed
          if [ "$REF" = "refs/heads/main" ]; then ... exit 0; fi

          # 2) tag          -> only if the tagged commit is contained in main
          if [[ "$REF" == refs/tags/* ]]; then
            git fetch --no-tags origin main
            if git merge-base --is-ancestor "$SHA" FETCH_HEAD; then ... exit 0; fi
            ... exit 1
          fi

          # 3) everything else -> refused
          ... exit 1
```

This is a **second, independent safety net**. Even if someone re-enables a trigger by accident
(or starts a manual run on the wrong branch), the guard refuses to let the real work run.

**Rule of thumb:** if you allow a new branch in Place 1, you must also allow it in Place 2,
otherwise the workflow will start and then immediately fail with
`Ref 'refs/heads/your-branch' is not allowed`.

> Line numbers are correct as of 2026-10-05. If you edit the file, use the section names
> (`on:` block, `guard:` job, `Verify this run is allowed` step) to find them again.

---

## 3. Quick reference: "I want to…"

| I want to… | File | Where | What to change |
| --- | --- | --- | --- |
| Add another branch (e.g. `develop`) | `.github/workflows/ci.yml` | `on:` block (line 20) | Add it to `branches: [main, develop]` |
| …and actually let it run | `.github/workflows/ci.yml` | `guard` job (line 67) | Change the check to include the new branch — §4.1 |
| Run CI on pull requests again | `.github/workflows/ci.yml` | `on:` block (line 22) | Add back the `pull_request:` block — §4.2 |
| Let a manual run start from any branch | `.github/workflows/ci.yml` | `guard` job (lines 66–70) | Replace rule 1 — §4.3 |
| Use `1.0.0`-style tags instead of `v1.0.0` | `.github/workflows/ci.yml` | `on:` block (line 21) | Change `tags: ["v*"]` — §4.4 |
| Rename the branch from `main` to `master` | both files | lines 20, 67, 74 | Four places — §4.5 |
| Stop tags from triggering CI | `.github/workflows/ci.yml` | `on:` block (line 21) | Delete the `tags:` line — §4.6 |
| Allow **every** branch (temporary) | `.github/workflows/ci.yml` | `on:` block + `guard` | Two edits — §4.7 |

---

## 4. Recipes

### 4.1 Run CI on an extra branch (example: `develop`)

**Edit 1** — `.github/workflows/ci.yml`, line 20:

```yaml
# before
    branches: [main]
# after
    branches: [main, develop]
```

**Edit 2** — `.github/workflows/ci.yml`, lines 66–70. Replace rule 1 so both branches are allowed:

```yaml
# before
          # 1) The `main` branch: pushes and manual runs started on main.
          if [ "$REF" = "refs/heads/main" ]; then
            echo "Allowed: '$REF_NAME' via $EVENT_NAME ($SHA)."
            exit 0
          fi

# after
          # 1) Release branches: pushes and manual runs started on them.
          if [ "$REF" = "refs/heads/main" ] || [ "$REF" = "refs/heads/develop" ]; then
            echo "Allowed: '$REF_NAME' via $EVENT_NAME ($SHA)."
            exit 0
          fi
```

That is the whole change. `quality`, `test` and `build` need no edits — they inherit the decision
from the guard.

> Tags are unaffected: a `v*` tag still has to point at a commit that is on `main`.
> If you also want tags cut from `develop` to be accepted, you must add a fetch for that branch in
> rule 2 (see §4.5 for the pattern).

### 4.2 Bring back pull-request checks

> **Heads-up, this is the trade-off you accepted.** With PR checks off, a pull request is merged
> without CI having validated it; the first validation happens *after* the merge, on `main`.
> Re-adding the block below restores pre-merge validation but means the workflow will run for
> every branch that opens a pull request against `main`.

**Edit** — `.github/workflows/ci.yml`, line 22. Add the `pull_request` block:

```yaml
on:
  push:
    branches: [main]
    tags: ["v*"]
  pull_request:        # <-- add these two lines
    branches: [main]   # <-- only PRs *targeting* main are checked
  workflow_dispatch:
```

A `pull_request` run checks out a temporary merge ref (`refs/pull/<n>/merge`), **not** `main`.
The guard would therefore reject it. Add this rule to the guard script, immediately before rule 3
(the "everything else is refused" line at line 83):

```yaml
          # 2b) Pull requests targeting main.
          if [ "$EVENT_NAME" = "pull_request" ] && [ "$GITHUB_BASE_REF" = "main" ]; then
            echo "Allowed: pull request into main."
            exit 0
          fi
```

`GITHUB_BASE_REF` is provided automatically by GitHub for pull-request runs; no extra `env:` entry
is needed.

### 4.3 Allow a manual ("Run workflow") start from any branch

Useful for debugging a feature branch without enabling it permanently.

**Edit** — `.github/workflows/ci.yml`, lines 66–70, and add an event check first:

```yaml
# after
          # 0) Manual runs may be started from any branch.
          if [ "$EVENT_NAME" = "workflow_dispatch" ]; then
            echo "Allowed: manual run on '$REF_NAME'."
            exit 0
          fi

          # 1) The `main` branch.
          if [ "$REF" = "refs/heads/main" ]; then
            echo "Allowed: '$REF_NAME' via $EVENT_NAME ($SHA)."
            exit 0
          fi
```

Note that this rule must come **before** the `main` check, otherwise it is unreachable.
To undo it later, delete those five lines.

### 4.4 Change the tag pattern

`.github/workflows/ci.yml`, line 21:

```yaml
    tags: ["v*"]        # v1.0.0, v2.1.3   (current)
    tags: ["*"]         # 1.0.0, 1.0.0-rc.1, v1.0.0
    tags: ["release-*"] # release-1.0.0
    tags: ["**"]        # every tag, including nested ones like build/1.0.0
```

Only the `tags:` value changes. The guard still refuses any tag whose commit is not on `main`,
whatever the pattern, so widening it is safe.

### 4.5 Rename the default branch (`main` → `master`)

Four places, all in `.github/workflows/ci.yml`:

1. Line 20 — `branches: [main]` → `branches: [master]`
2. Line 67 — `refs/heads/main` → `refs/heads/master`
3. Line 74 — `git fetch --no-tags origin main` → `git fetch --no-tags origin master`
4. Line 46 — update the job name text (cosmetic: `"Verify trigger (master, or a tag on master)"`)

If your repository genuinely keeps `main`, nothing here needs to change. Also update the wording in
this guide and the header comment of the workflow so the docs stay truthful.

### 4.6 Stop tags from triggering CI

`.github/workflows/ci.yml`, line 21 — delete this line:

```yaml
    tags: ["v*"]
```

Leave `branches: [main]` and `workflow_dispatch:` in place. The guard's tag rule becomes dead code
but is harmless — you may leave it for later.

### 4.7 Allow **every** branch (temporary, e.g. a migration)

**Edit 1** — `.github/workflows/ci.yml`, `on:` block (lines 19–22):

```yaml
on:
  push:
    branches: ["**"]
    tags: ["v*"]
  workflow_dispatch:
```

**Edit 2** — `.github/workflows/ci.yml`, lines 66–70, replace rule 1 with an unconditional allow:

```yaml
          # 1) Temporary: allow every branch.
          if [ "$REF" != "refs/heads/__never__" ]; then
            echo "Allowed: '$REF_NAME' via $EVENT_NAME ($SHA)."
            exit 0
          fi
```

> Remember to revert both edits. Shipping this to `main` means CI runs on every branch push again
> and consumes Actions minutes for every contributor.

---

## 5. How the guard proves a tag came from `main`

```bash
git fetch --no-tags origin main                       # bring main's latest history
git merge-base --is-ancestor "$SHA" FETCH_HEAD        # is the tagged commit in main's history?
```

- Exit code `0` → the tagged commit is an ancestor of `main`, i.e. it is on `main`. Allowed.
- Exit code `1` → the commit is not on `main` (it was created on a feature branch, or `main` was
  force-pushed and dropped it). Rejected with a red `::error::` annotation.

This is why the guard job checks out with `fetch-depth: 0`: `git merge-base --is-ancestor` needs
the real commit history, and a shallow (depth 1) clone does not have it.

---

## 6. Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Workflow never starts for `develop` | `develop` is missing from `on.push.branches` | §4.1, Edit 1 |
| Workflow starts, then fails instantly with `Ref ... is not allowed` | You changed Place 1 but not the guard | §4.1, Edit 2 |
| A tag run fails with `Tag 'v1.0.0' is not on main` | The tag was created from a feature branch | Re-tag the commit after it is merged into `main` |
| `git fetch origin main` fails with "couldn't find remote ref" | The default branch is not named `main` | §4.5 |
| PRs show no checks | Pull-request triggers are intentionally off | §4.2 |
| Manual run on a feature branch fails | Manual runs are restricted to `main` | §4.3 |
| Editing YAML broke the workflow | Indentation (2 spaces) is significant in YAML | Compare with the snippets above; comments may be reflowed freely |

---

## 7. Verify a change before pushing

There is no local runner for Actions, so validate the pieces you can:

```bash
# 1. YAML must still parse - any YAML-aware editor will flag indentation errors.
#    A quick sanity check is to view the file in VS Code with the YAML extension.

# 2. The exact commands the workflow runs must still pass locally:
npm ci
npm run format:check
npm run lint
npm run ci
npm run build
npm run test:coverage
npm run test:app

# 3. Or all of the gates in one command:
npm run verify
```

Then push to `main` (or open a draft run from the Actions tab) and confirm in the **Actions** tab
that:

1. The run appears with the expected trigger name (branch or tag).
2. The `guard` job logs `Allowed: ...`.
3. Every other job is green.

To test a rejection on purpose, push a throwaway branch and confirm the workflow does **not**
appear, or cut a tag from that branch and confirm the guard reports `is not on main`.

---

## 8. Extra hardening (optional, GitHub settings — not a file in this repo)

The workflow can only restrict what *it* runs. To stop code reaching `main` without a green run,
configure a repository ruleset:

**Settings → Rules → Rulesets → New branch ruleset**, target `main`, then:

- Require a pull request before merging.
- Require status checks to pass, and select the CI checks (`Verify trigger (main, or a tag on main)`,
  `Lint and format (Biome)`, `Unit tests (Node 22.x)`, `Build library and demo app`).
- Restrict who can push and who can create tags, so tags can only be cut from `main`.

That combination gives you what this workflow cannot do by itself: a guarantee that `main` never
receives a commit or a tag that CI has not approved.
