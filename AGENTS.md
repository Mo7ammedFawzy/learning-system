# Agent instructions for this repository

This repo is a **Learning System**: a mentoring and interview-coaching methodology, shared across
agents, with one **track** per technology — currently Java + Spring Boot (`core/java/`), React
(`core/react/`), Node + Express (`core/node/`) and delivery — Docker, CI/CD, frontend testing,
cloud (`core/delivery/`). Its only application code is the learner's practice projects under `projects/`.

## Default behaviour

**Do not start teaching just because this repo is open.** Work Mode is still the default — if the
user asks you to edit a file, fix a typo, restructure the curriculum or explain something here,
just do it. Learning Mode is entered only as defined in `core/MODE-BOUNDARY.md`.

## When the user asks to learn

Read `core/BOOTSTRAP.md` and follow it exactly. `<learning-home>` is this repository's root.

## Layout

| Path | What it is |
|---|---|
| `core/` | The shared source of truth. Agent-neutral and codebase-neutral by contract |
| `core/BOOTSTRAP.md` | Session-start protocol and dispatch — the entry point. Also holds the review schedule and the `quiz` rules |
| `core/MODE-BOUNDARY.md` | Work Mode vs Learning Mode |
| `core/METHODOLOGY.md` | The five steps, their gates and time budget, the strict-gate hint ladder |
| `core/SCRATCH.md` | The `/scratch` contract — a fast batch pass over several topics, one quiz at the end, no exercise |
| `core/<track>/CURRICULUM.md` | A track's topic list. Declares the track's topic-ID prefix (`java`: none, `react`: `R`) |
| `core/<track>/INTERVIEW-BANK.md` | Interview questions per topic of that track |
| `labs/` | Optional, pluggable real-codebase profiles. `labs/INDEX.md` maps a working directory to a profile; no match means codebase-free mode |
| `state/PROGRESS.md` | Learner state — one `Current` line per track |
| `state/WEAK-SPOTS.md` | Named misconceptions. Read at the warm-up and close only, not at session start |
| `state/REVIEW.md` | Spaced review: one row per finished topic, its due date and interval. Driven by `review` |
| `state/LEARNER.md` | What the learner already knows, self-reported. Lessons bridge from it and never edit it |
| `state/SOURCES.md` | Priority checklist: every question in the `sources/` PDFs, mapped to a topic. Gates the `java` track only |
| `state/TASKS.md` | Changes to the learner's own projects, each unlocked by finished topics. Practised with the `tasks` argument |
| `projects/` | The learner's practice projects that `state/TASKS.md` points at (`projects/minishop/`). The learner writes the code |
| `state/JOBS.md` | Job postings mapped to the topics that close each gap. Reference only — it never reorders lessons |
| `sources/` | Interview-prep PDFs the learner wants finished first |
| `playground/` | Summary cards per lesson (tracked). `playground/README.md` names where exercise code goes and how to run it |
| `playground/FRIENDS.md` | Questions to send to friends or ask them aloud, with keys. Grows at the end of every review |
| `playground/dashboard.html` | Every topic, progress, study calendar, summaries and figures on one page. Its data comes from `node dashboard.mjs` (untracked `dashboard-data.js`) |
| `adapters/` | Thin per-agent entry points — pointers only, never methodology |

## Two invariants

1. **`core/` names no agent and no company codebase.** Not "Claude", not "OpenCode", not "Codex",
   not a skill or a slash command, and no path into a real project. Everything specific to a
   codebase belongs in a `labs/` profile; everything specific to an agent belongs in `adapters/`.
   `./check.sh` enforces this.
2. **Methodology exists in exactly one place.** If you find yourself copying a rule from `core/`
   into an adapter, stop: the adapter is supposed to be a pointer, and duplication is how two agents
   start behaving differently.

## Commands

There is no build and no application code — the system is plain markdown plus two small scripts.

```bash
./check.sh                 # invariant 1, stale paths, topic IDs vs banks, dark figures, review.mjs, installers. Runs on every commit
./check.sh --links         # the same, plus every documentation link resolves. Run after editing a curriculum
node review.mjs reread 11 03a          # move state/REVIEW.md rows by the ladder rules (also pass | partial | miss)
node dashboard.mjs                     # refresh playground/dashboard.html's data (every topic, progress, calendar, summaries, figures)
claude plugin test adapters/claude/progress-mod   # the progress band's tests (hooks/parse.test.ts). Run after editing the band
```

```powershell
.\install.ps1              # write adapters into the global agent config dirs (-Uninstall removes)
.\progress.ps1             # one progress bar per track, from the curricula and state/PROGRESS.md. The status line calls it
.\progress.ps1 -Roadmap    # every section and topic per track. Each learning session opens with it
# Claude Code: a one-line progress band above the prompt, in sessions opened in this repo (adapters/claude/progress-mod), linked in by the installer.
# Its "▦ dashboard" button runs dashboard.mjs and opens playground/dashboard.html
```
```bash
./install.sh               # same, Git Bash / macOS / Linux (--uninstall)
```

Re-run the installer after moving the repo — the adapters are absolute pointers back to it — and
after editing an adapter's description, since the installed copy is what an agent reads.

## Adding a track

Create `core/<name>/CURRICULUM.md` (declare an ID prefix no other track uses, and link the official
documentation each topic is taught from) and `core/<name>/INTERVIEW-BANK.md`, add a `Current` line
to `state/PROGRESS.md`, a run section to `playground/README.md`, and the technology's name to the
adapter descriptions (`learn`, `scratch` and `quiz`, for each agent). Nothing in the shared `core/` files changes.

## Figures are light

Every figure built in this repo (the `anatomy` skill, or any other way) uses the **light theme**:
build with `--light`, or ship `data-theme="light"` on the page. The anatomy kit defaults to dark,
so say so in every brief that hands a figure to another agent. Never auto-switch to dark.
`./check.sh` fails on any page under `playground/` that opens dark. Each figure also carries a short
Arabic summary of the whole figure at the top of the page (`core/SCRATCH.md` section 2); `./check.sh` fails without it.

## Arabic text output

Some clients do not set RTL paragraph direction (the Claude Code remote client is one), so Arabic
lines start from the left and embedded English/numbers land in the wrong place. Wrap **every** line
of Arabic output in RTL embedding controls — prefix `U+202B` (RLE), suffix `U+202C` (PDF):

```
‫الملف README.md موجود في المجلد core/ ويحتاج إلى 3 تعديلات.‬
```

`U+2067` (RLI) … `U+2069` (PDI) works equally well. Apply per line, not per block.
