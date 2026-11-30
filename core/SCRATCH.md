# The scratch contract

A **scratch session** is a fast batch pass: several topics taught back to back, the important part
of each, one quiz at the end. It is an overview, not a lesson. For this session it replaces steps
1–5 of `core/METHODOLOGY.md`: there is no warm-up, no exercise, no hint ladder, no re-test and no
real-world detour.

Two rules from `core/METHODOLOGY.md` still apply: its *Delivery* section, and bridging from
`state/LEARNER.md` instead of re-teaching what the learner already knows.

A scratched topic is **not** a completed topic. It was seen once and quizzed once, never practised.

## 1. Pick the batch

The scope is whatever follows `scratch` in the argument, resolved inside the active track.

| Scope | Batch |
|---|---|
| a curriculum section heading or its theme (`Track B`, `collections`) | that section's rows |
| topic IDs or a range (`07 09`, `08-10`) | those rows |
| `review`, `review N` | not a new batch — re-read the most overdue topics, or past batch *N*; see **Reviewing a past batch** below |
| *(none)* | the next rows in the track's `CURRICULUM.md` row order that are under neither **Completed** nor **Scratched** (a row counts as Completed once any of its lettered sub-lessons is). Scratch is for learning the track fast, in teaching order: neither the **Focus** line nor `state/SOURCES.md` reorders it — they order full lessons only |

- The unit is a curriculum **row**, not the lettered sub-lessons a full lesson splits it into.
- A batch is **3–6 rows**. A larger scope is cut into batches: say so, name the batches, do the
  first.
- Skip rows already under **Completed** unless the learner named them.
- Order inside the batch: curriculum row order.

Open with one line naming the batch, then teach. Do not ask for confirmation.

## 2. Teach — the whole batch in one turn

**First, where the agent can hand work to a background worker** and has a way to build a
**detailed figure** (a standalone, interactive page that shows a mental model as a real working
object, much slower to make than an inline picture): start one in the background for the batch's
hardest topic (the first ★ row, else the first row), then teach without waiting for it. It is
saved as `playground/scratch-<scope>/<id>-figure.html`. One figure per batch, never more. It is a
study aid for while the learner reads and for between sessions. It never replaces a block's inline
picture. When `state/PROGRESS.md` names a second teaching language, every detailed figure (here and
in the atlas) shows at the top of the page a short summary of the whole figure in that language: 2–4 lines
saying what the object is, what each part stands for and what moving it shows, so the figure reads
at a glance. The teaching agent writes those lines to that file's language rules and hands them to
the builder verbatim, set right-to-left where the language is. Every new detailed figure also gives
each part a name and one sentence for its hover popover, in a
`<script type="application/json" id="part-text">{"<data-part>":{"name":"…","text":"…"}}</script>` block;
an existing figure gets this when its topic comes up for review. Where there is no background worker, skip it: building the figure inline would delay the
teach turn by far more than the batch is worth.

One headed block per topic, about 120 words plus one view. Do not wait between blocks and ask
nothing inside them. Where the client can show a picture, the view is a picture of the topic's
mental model — the same rule as a lesson's step 1 — and the snippet stays a fenced block.

| Part | Size |
|---|---|
| Mental model | one sentence |
| Minimal snippet | the smallest code that shows it |
| Classic trap | the line that looks right and is not, and what it really does |
| Interview answer (30 s) | 2–3 sentences, the passing version |
| Source | the row's *Read:* link where it has one, else the primary source by title |
| In the learner's language | when `state/PROGRESS.md` names a second teaching language: 3–5 short lines retelling the mental model and the trap in it, written to that file's language rules. Copied into the cheat sheet entry |

**When a topic does not fit the block, cut in this order:**

1. Sub-topics that are neither marked ★ nor asked in an open `state/SOURCES.md` row — reduce each
   to one "also exists" line (`TreeMap`: sorted, O(log n)), or drop it.
2. History, version notes and rarely used API.
3. The snippet — shrink it to the one line that shows the trap.
4. The mental model's supporting detail, down to its single sentence.

Never cut the classic trap or the interview answer. If those two alone do not fit, the row is too
big for a scratch block: split it into two blocks and say so.

## 3. Quiz — one message, then wait

Skip this section when the notes in `state/PROGRESS.md` say the learner wants scratch without a
quiz. The close then records `—` as the quiz result and adds no weak spots.

About one question per topic, **six at most**, numbered, each with its view. At least half are
predict-the-output or spot-the-bug; ask for the reason every time.

Answer with **one** verdict message. Each verdict repeats its question above the learner's answer
and the correct one. A wrong answer gets the correction in one or two lines and a named
misconception. No re-teach beyond that and no re-test: a miss is what a full lesson is for.

## 4. Close

- Write `<learning-home>/playground/scratch-<scope>/CHEATSHEET.md` and give the path: one entry of
  4–5 lines per topic (mental model, trap, interview answer), quiz misses marked.
- **Write nothing else to `state/`.** Running a pass does not mean the learner read it. Record the
  batch only when the learner says they finished it — in this session or a later one — and then
  do the steps below.
- In `state/PROGRESS.md`, add each row to **Scratched** with today's date and its quiz result, and
  add each miss to `state/WEAK-SPOTS.md` in that file's line format.
- Add each topic to `state/REVIEW.md` at rung 1, due tomorrow.
- Leave **Completed**, every **Current** line and `state/SOURCES.md` untouched.

Then offer the next batch, or a full lesson on the weakest topic. Start neither.

If a detailed figure was started in section 2 and has finished, give its path here and list it in
the cheat sheet. If it is still running, say so; give the path when it lands.

## Reviewing a past batch

`review` (`scratch review`, `scratch java review`) re-reads the topics most in need of it;
`review N` (`scratch review 2`) re-reads one batch already recorded. Both are a re-read, not a
lesson and not a quiz.

- **No `N`: most overdue.** The 6 rows of `state/REVIEW.md` with the oldest `Due` date (ties:
  lowest rung first), completed and scratched topics alike — all tracks, or the named track only.
  Open with one line naming them. With nothing due, take the 6 due soonest and say so.
- **Batch N.** In the active track's rows under **Scratched** in `state/PROGRESS.md`, rows that
  share a date are one batch, numbered oldest first from 1. Without a track, take the track of the
  most recent scratch.
- **Content.** Per topic, from its cheat sheet entry (for a completed topic, its
  `playground/<id>-*/SUMMARY.md`): mental model, trap, interview answer and the learner-language lines, about a
  third of a teach block, with a picture where the client can show one. One turn, nothing asked.
  Then the friend questions (**Friend questions** in `core/BOOTSTRAP.md`; they are for the learner's
  friends, so "nothing asked" still holds). Close with one line suggesting `review` in
  `core/BOOTSTRAP.md` to move those rows.
- **The atlas.** `playground/review-atlas.html` holds one section per topic ever re-read, most
  overdue first: the mental model in view, then trap, interview answer and learner-language lines
  behind a reveal toggle, so the learner recalls before reading. At each re-read, add a section for
  every topic not yet in it and re-sort by `state/REVIEW.md`. Where the agent can build a detailed
  figure in the background (section 2), start one for each re-read topic that has none, saved as
  `playground/atlas/<id>-figure.html`; until it lands, the section shows a "figure pending" note.
  Grown a batch at a time, never built for every topic at once.
- **Recorded at the end of the turn**, nothing asked first. On each re-read row of `state/REVIEW.md`,
  set `Last` to today and `Due` to tomorrow, and move `Rung` one step up the ladder, **no higher than
  7**: a re-read refreshes the topic, so it earns some credit, but only a passed `review` question
  takes a topic to 21 and 40. A row already at 7 or above keeps its rung. At most one climb per topic
  per day. `node review.mjs reread <id>...` from the learning home applies this; do not edit the rows
  by hand. It queues the topic for tomorrow's `review` question and rotates it out of the next
  `scratch review`. Prepend the date and the IDs to `Last review` in `state/PROGRESS.md`,
  and commit `state/` and `playground/FRIENDS.md` as at close.
