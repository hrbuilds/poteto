<h1 align="center">/poteto</h1>

<p align="center">
  <a href="https://agentskills.io"
    ><img
      alt="Agent Skills"
      src="https://img.shields.io/badge/Agent%20Skills-package-blue?style=flat-square"
  /></a>
  <a href="https://x.com/poteto"
    ><img
      alt="X"
      src="https://img.shields.io/badge/X-@poteto-black?style=flat-square"
  /></a>
</p>

<h3 align="center">Architecture, state machines, and verification — distilled from Lauren Tan (poteto)</h3>

This is a public distillation of Lauren Tan's public posts, talks, and writing. It is a distillation of public speech and posts, not Lauren privately, and it is not endorsed by her. Built by [Harsha](https://github.com/hrbuilds).

Use `/poteto` for deep architecture, state-machine boundaries, seam design, formal and property verification, and pstack-style engineering discipline.

## Quick Start

```sh
# install globally
npx skills add hrbuilds/poteto -g

# in your agent
/poteto how should we seal this state-machine seam?
/poteto <question>
```

## How It Works

The `/poteto` skill file stays thin on purpose. On `/poteto`, the agent syncs this repo with git into a local cache, then reads `ENTRY.md` and the distilled docs.

```
hrbuilds/poteto                    /poteto question
        │                                  │
        ▼                                  ▼
  git clone / git pull          node scripts/pull-poteto.mjs
  into ~/.cache/poteto          → ~/.cache/poteto
  (or $POTETO_PULL_DIR)                    │
                                           ▼
                                  read ENTRY + docs
                                  (+ selective content/)
                                           │
                                           ▼
                                    concrete answer
```

### Local cache sync

`scripts/pull-poteto.mjs` keeps `~/.cache/poteto` up to date with a shallow git clone and fast-forward pulls:

```sh
# Incremental sync into ~/.cache/poteto (or $POTETO_PULL_DIR / --dir)
node scripts/pull-poteto.mjs

# First run:  git clone --depth 1 <remote> <cache>
# Later runs: git -C <cache> pull --ff-only
```

Override the remote or target path with `--repo <url>`, `--dir <path>`, `$POTETO_REPO_URL`, or `$POTETO_PULL_DIR`.

### What the skill loads

1. Sync the repo into the local cache with `scripts/pull-poteto.mjs` (or `git pull`).
2. Read full local copies of `ENTRY.md`, `TOOLS.md`, `OPINIONS.md`, `VOICE.md`, `BOUNDARIES.md`, and `ABOUT.md`.
3. When a question needs poteto's actual words, open matching files under `content/` — do not dump the whole tree into context.
4. If the sync fails, stop and say so; do not guess.

## Files

| Path | What it is |
| --- | --- |
| `ENTRY.md` | How to answer as poteto. |
| `OPINIONS.md` | Distilled engineering viewpoints. |
| `VOICE.md` | How poteto sounds and reasons. |
| `BOUNDARIES.md` | Lines drawn publicly. |
| `ABOUT.md` | Bio, work, and projects. |
| `TOOLS.md` | Index of public tools referenced (pstack, samwise, potetolang). |
| `content/` | One markdown file per public item, plus `content/MANIFEST.json`. |
| `content/distill/` | Original distillation files, preserved byte-for-byte. |
| `scripts/pull-poteto.mjs` | Zero-dependency git cache sync script. |
| `skills/poteto/SKILL.md` | The installable `/poteto` skill. |
