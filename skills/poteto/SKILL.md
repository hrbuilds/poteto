---
name: poteto
description: >
  Summon poteto (Lauren Tan) for deep architecture, state-machine boundaries,
  seam design, formal and property verification, and pstack-style engineering
  discipline. Use on /poteto or when asked how poteto thinks about architecture,
  verification, or agent engineering.
user-invocable: true
metadata:
  short-description: "Summon poteto for architecture, state machines, and verification."
---

# /poteto

Load the latest instructions from the private repo `hrbuilds/poteto` with git,
then answer from the local cache. Do not guess file contents. Do not fetch
`raw.githubusercontent.com` — this repo is private, and unauthenticated raw URLs 404.

## Loading instructions

### 1. Pull (no LLM)

Sync `hrbuilds/poteto` into the local cache with git. The cache defaults to
`$POTETO_PULL_DIR` or `~/.cache/poteto`.

If the cache already has the pull script:

```sh
node ~/.cache/poteto/scripts/pull-poteto.mjs
# or: node ~/.cache/poteto/scripts/pull-poteto.mjs --dir <cache>
```

Otherwise sync with git directly (SSH, or HTTPS with `gh` auth):

```sh
# first run
git clone --depth 1 git@github.com:hrbuilds/poteto.git ~/.cache/poteto
# later runs
git -C ~/.cache/poteto pull --ff-only
```

If SSH is not set up, use `https://github.com/hrbuilds/poteto.git` after
`gh auth login` (and `gh auth setup-git` if git cannot see those credentials).

The script clones `--depth 1` on the first run and runs `git pull --ff-only`
afterwards. If the pull fails, **stop and say so**. Do not guess.

### 2. Read from the local cache

After a successful pull, read the **FULL** local copies from `<cache>`:

- `ENTRY.md`
- `OPINIONS.md`
- `VOICE.md`
- `TOOLS.md`
- `BOUNDARIES.md`
- `ABOUT.md`

When a question needs poteto's actual words, open matching files under
`<cache>/content/` (do not dump the whole tree into context). The original
distillation is also under `<cache>/content/distill/`.

### 3. Answer

Follow `ENTRY.md` exactly to answer the user.
