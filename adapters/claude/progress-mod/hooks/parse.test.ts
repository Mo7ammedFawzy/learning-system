import { expect, test } from 'claude-code/testing'

import { focus, memory, opener, parse, shownLesson } from './register.tsx'

const PROGRESS = `# Progress
## Current
**java** — Topic: 10 — Streams and lambdas, part 10b: lazy. Step: not started.
**react** — Topic: R01 — JSX. Step: not started.
## Level
| Track | Level | Assessed | Topics | To reach the next level |
|---|---|---|---|---|
| java | beginner+ | 2026-10-20 | 04, 10 | x |
| spring | beginner | 2026-10-20 | 10, 24 | x |
## Completed
| # | Topic | Date | Confidence | Notes |
|---|---|---|---|---|
| 01 | Types | 2026-09-01 | solid | n |
| 04a | Abstract | 2026-09-27 | ok | n |
| 04b | Composition | 2026-09-29 | shaky | n |
## Scratched
| # | Topic | Date | Quiz |
|---|---|---|---|
| R01 | JSX | 2026-10-10 | Partial |
| 23 | IoC | 2026-10-15 | — |
| 04 | OOP | 2026-09-28 | — |
`

const JAVA = `## Track A — Java core
| 01 | Types ★ | x |
| 04 | OOP | x |
| 10 | Streams | x |
## Track F — Spring core
| 23 | IoC | x |
| 24 | Beans | x |
## Lab-specific bonus track
| 99 | Not a topic | x |
`
const REACT = `## Track RA — Core
| R01 | JSX | x |
| R02 | Props | x |
`
const NODE = `## Track NA — Runtime
| N01 | Event loop | x |
`

test('parse: states, levels, next topic, spring split, untouched tracks hidden', async () => {
  const tracks = parse(PROGRESS, { java: JAVA, react: REACT, node: NODE })
  const by = Object.fromEntries(tracks.map(t => [t.name, t]))

  expect(tracks.map(t => t.name)).toEqual(['java', 'spring', 'react'])
  expect(by.java?.level).toBe('beginner+')
  expect(by.java?.sections[0]?.ids).toEqual(['01:solid', '04:shaky', '10:none'])
  expect(by.java?.next).toBe('10 Streams')
  expect(by.spring?.sections[0]?.ids).toEqual(['23:scr', '24:none'])
  expect(by.spring?.next).toBe('23 IoC')
  expect(by.react?.level).toBe(undefined)
  expect(by.react?.next).toBe('R01 JSX')
  // the band's focus is the track studied most recently: spring's 23 (2026-10-15) beats react's R01
  expect(by.java?.last).toBe('2026-09-29')
  expect(focus(tracks)?.name).toBe('spring')
  // gate topics carry their state, even from another track's curriculum
  expect(by.java?.gate.map(g => `${g.id}:${g.state}`)).toEqual(['04:shaky', '10:none'])
  // a scratch is flagged even when a lesson part outranks it (04b shaky, 04 scratched)
  expect(by.java?.gate.map(g => g.scr)).toEqual([true, false])
  expect(by.spring?.gate.map(g => g.name)).toEqual(['Streams', 'Beans'])
  expect(by.react?.gate).toEqual([])
  // the next scratch batch skips completed (01, 04) and scratched (23) rows
  expect(by.java?.scratch).toBe('10 Streams')
  // /scratch walks the whole java file, so both halves name the same row
  expect(by.spring?.scratch).toBe('10 Streams')
  // a Spring row comes before a java section that follows it in the file (26 before 34)
  const late = parse(PROGRESS.replace('| 23 | IoC', '| 10 | Streams | 2026-10-15 | — |\n| 23 | IoC'),
    { java: JAVA.replace('## Lab', '## Track I — JVM\n| 34 | JVM memory | x |\n## Lab') })
  expect(late.map(t => t.scratch)).toEqual(['24 Beans', '24 Beans'])
  expect(by.react?.scratch).toBe('R02 Props')
})

test('memory: how much is still remembered, over the track\'s REVIEW.md rows', async () => {
  const review = `| # | Track | Due | Rung | Last |
|---|---|---|---|---|
| 01 | java | 2026-11-20 | 7 | 2026-11-13 |
| 02 | java | 2026-11-11 | 1 | — |
| R01 | react | 2026-11-01 | 3 | — |
| N01 | node | 2026-12-23 | 40 | 2026-11-13 |`
  // 01: seen today -> 100%. 02: rung 1, last seen 11-10, 3 days -> 0.7^3 = 34%. Average 67%
  expect(memory(review, 'java', '2026-11-13')).toBe(67)
  // on its due date any row keeps 70%
  expect(memory(review, 'react', '2026-11-01')).toBe(70)
  // seen today: fully remembered
  expect(memory(review, 'node', '2026-11-13')).toBe(100)
  expect(memory(review, 'delivery', '2026-11-13')).toBe(undefined)
})

test('the band names only the active lesson', () => {
  const t = { next: '10 Streams and lambdas', scratch: '21 Spring Data JPA' }
  expect(shownLesson(t, 'scratch')?.text).toBe('21 Spring Data JPA')
  expect(shownLesson(t, 'learn')?.text).toBe('10 Streams and lambdas')
  // nothing left to scratch: fall back to the learn lesson
  expect(shownLesson({ next: t.next }, 'scratch')?.text).toBe('10 Streams and lambdas')
})

test('the dashboard opens with the host default app', () => {
  expect(opener('C:/Projects/learning-system/playground/dashboard.html'))
    .toEqual(['explorer.exe', String.raw`C:\Projects\learning-system\playground\dashboard.html`])
  expect(opener('/Users/me/ls/playground/dashboard.html')).toEqual(['open', '/Users/me/ls/playground/dashboard.html'])
  expect(opener('/home/me/ls/playground/dashboard.html')).toEqual(['xdg-open', '/home/me/ls/playground/dashboard.html'])
})
