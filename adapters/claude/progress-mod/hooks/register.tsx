import type { EngineInterface, Register } from 'claude-code'

// The learning-progress band above the prompt, one row about the focus track only: the active
// lesson (scratch in a /scratch session, else the next /learn lesson) on the left; on the right
// its level, the gate topics to the next level, and a meter of its lessons and scratches.
// Everything is read from the repo this mod sits in (adapters/claude/progress-mod -> ../../..),
// on every draw, so it is never out of date with state/PROGRESS.md.

type State = 'solid' | 'ok' | 'shaky' | 'scr' | 'none'
type Section = { name: string; ids: string[] }
// scr: on the Scratched list, even when a lesson part outranks it in `state` (10a shaky, 10 scratched)
type Gate = { id: string; name: string; state: State; scr: boolean }
type Track = { name: string; level?: string; next?: string; scratch?: string; last?: string; sections: Section[]; gate: Gate[] }
type Mode = 'learn' | 'scratch'

const COLOR: Record<State, string> = {
  solid: '#5fb36b', ok: '#d9b44a', shaky: '#e0674f', scr: '#7489e0', none: '#4a4a4a',
}
const RANK: Record<string, number> = { solid: 1, ok: 2, shaky: 3 }

// ponytail: spring is these sections of the java curriculum; give it its own CURRICULUM.md if it grows.
const SPRING = /^## Track [FGH] /

const rowCells = (line: string) => line.split('|').slice(1, -1).map(c => c.trim())

export function parse(progress: string, curricula: Record<string, string>): Track[] {
  const state: Record<string, State> = {}
  const levels: Record<string, string> = {}
  const gates: Record<string, string[]> = {}
  const current: Record<string, string> = {}
  const last: Record<string, string> = {}
  const scratched = new Set<string>()
  let section = ''
  for (const line of progress.split(/\r?\n/)) {
    if (line.startsWith('## ')) { section = line.slice(3).trim(); continue }
    const cur = line.match(/^\*\*(\w+)\*\* — Topic: ([A-Z]*\d{2})[a-z]? — ([^,.:(]+)/)
    if (cur) current[cur[1]!] = `${cur[2]} ${cur[3]!.trim()}`
    if (!line.startsWith('| ')) continue
    const c = rowCells(line)
    const c0 = c[0] ?? ''
    const id = c0.match(/^([A-Z]*\d{2})[a-z]?$/)?.[1]
    if (section === 'Level' && /^[a-z]+$/.test(c0)) { levels[c0] = c[1] ?? ''; gates[c0] = c[3]?.match(/[A-Z]*\d{2}/g) ?? [] }
    // newest date on a Completed or Scratched row ("2026-09-01, reviewed 2026-09-06" counts the review)
    const date = (c[2]?.match(/\d{4}-\d{2}-\d{2}/g) ?? []).sort().at(-1)
    if (id && date && (section === 'Completed' || section === 'Scratched') && date > (last[id] ?? '')) last[id] = date
    if (section === 'Completed' && id) {
      // a split topic (04a, 04b, 04c) shows its weakest part
      const conf = c[3] as State
      if (!state[id] || state[id] === 'scr' || (RANK[conf] ?? 0) > (RANK[state[id]] ?? 0)) state[id] = conf
    }
    if (section === 'Scratched' && id) { scratched.add(id); if (!state[id]) state[id] = 'scr' }
  }

  const tracks: Track[] = []
  const names: Record<string, string> = {}
  for (const [name, text] of Object.entries(curricula)) {
    const own: Section[] = [], spring: Section[] = [], rows: string[] = []
    let sec: Section | undefined
    for (const line of text.split(/\r?\n/)) {
      if (line.startsWith('## Track ')) {
        sec = { name: line.replace(/^## Track /, ''), ids: [] }
        ;(name === 'java' && SPRING.test(line) ? spring : own).push(sec)
        continue
      }
      if (line.startsWith('## ')) { sec = undefined; continue }
      const row = line.match(/^\| ([A-Z]*\d{2})[a-z]? \| ([^|★☆]*)/)
      const id = row?.[1]
      if (sec && id && !sec.ids.includes(id)) { sec.ids.push(id); rows.push(id); names[id] = row?.[2]?.trim() ?? '' }
    }
    // the next scratch lesson: the curriculum's first row under neither Completed nor Scratched.
    // /scratch walks the whole file in row order, so java and spring share it
    const scratchId = rows.find(i => !state[i])
    const scratch = scratchId && `${scratchId} ${names[scratchId]}`.trim()
    tracks.push({ name, scratch, sections: own.filter(s => s.ids.length), gate: [] })
    if (spring.length) tracks.push({ name: 'spring', scratch, sections: spring, gate: [] })
  }

  for (const t of tracks) {
    t.level = levels[t.name]
    // a gate topic can live in another track's curriculum (spring's N+1 is java's 22)
    t.gate = (gates[t.name] ?? []).map(id => ({ id, name: names[id] ?? '', state: state[id] ?? 'none', scr: scratched.has(id) }))
    const ids = t.sections.flatMap(s => s.ids)
    const fromCurrent = current[t.name]?.split(' ')[0]
    const nextId = fromCurrent && ids.includes(fromCurrent) ? fromCurrent : ids.find(i => !RANK[state[i] ?? ''])
    t.next = nextId && `${nextId} ${names[nextId]}`.trim()
    t.last = ids.map(i => last[i] ?? '').sort().at(-1) || undefined
  }
  return tracks.filter(t => t.level || t.sections.some(s => s.ids.some(i => state[i])))
    .map(t => ({ ...t, sections: t.sections.map(s => ({ ...s, ids: s.ids.map(i => `${i}:${state[i] ?? 'none'}`) })) }))
}

/**
 * How much of a track is remembered right now, 0-100, from state/REVIEW.md rows
 * `| id | track | due | rung | last |`: the average of what each topic still keeps since it was
 * last seen (a lesson, a review question or a scratch-review re-read). A higher rung fades slower.
 * Undefined when the track has no rows.
 */
export function memory(review: string, track: string, today: string): number | undefined {
  const day = (s: string) => Date.parse(s) / 864e5
  const kept = review.split(/\r?\n/).filter(l => l.startsWith('| ')).map(rowCells)
    .filter(c => c[1] === track && /^\d{4}-/.test(c[2] ?? '') && Number(c[3]) > 0)
    .map(c => {
      const rung = Number(c[3])
      // a row never reviewed was last seen one rung before its due date
      const last = /^\d{4}-/.test(c[4] ?? '') ? day(c[4]!) : day(c[2]!) - rung
      // ponytail: toy forgetting curve, 70% kept on the due date; fit it to quiz results if it feels off
      return Math.pow(0.7,Math.max(0, day(today) - last) / rung)
    })
  return kept.length ? Math.round(100 * kept.reduce((a, k) => a + k, 0) / kept.length) : undefined
}

// The installers link ~/.claude/skills/learning-progress to this folder, so follow the link
// back to the repo: <repo>/adapters/claude/progress-mod.
async function repoOf($: EngineInterface): Promise<string> {
  const real = (await $.fs.stat($.plugin.root, { resolve: true }).catch(() => undefined))?.realPath ?? $.plugin.root
  return real.replace(/[\\/]adapters[\\/]claude[\\/]progress-mod[\\/]?$/, '')
}

const slash = (p: string) => p.replace(/\\/g, '/').toLowerCase()
async function inRepo($: EngineInterface, repo: string): Promise<boolean> {
  return slash(await $.session.cwd()).startsWith(slash(repo))
}

async function load($: EngineInterface, repo: string): Promise<{ tracks: Track[]; review: string }> {
  const curricula: Record<string, string> = {}
  for (const d of await $.fs.list(`${repo}/core`)) {
    if (d.kind !== 'dir') continue
    const f = `${repo}/core/${d.name}/CURRICULUM.md`
    if (await $.fs.exists(f)) curricula[d.name] = await $.fs.read(f)
  }
  const review = await $.fs.read(`${repo}/state/REVIEW.md`).catch(() => '')
  return { tracks: parse(await $.fs.read(`${repo}/state/PROGRESS.md`), curricula), review }
}


const LEVELS = ['beginner', 'beginner+', 'intermediate', 'intermediate+', 'advanced', 'advanced+', 'senior']
const SHORT: Record<string, string> = {
  beginner: 'beg', 'beginner+': 'beg+', intermediate: 'int', 'intermediate+': 'int+', advanced: 'adv', 'advanced+': 'adv+', senior: 'sen',
}
const ACCENT = '#d97757'
const METER = 10

const counts = (t: Track) => {
  const all = t.sections.flatMap(s => s.ids)
  return {
    n: all.length,
    done: all.filter(x => RANK[x.split(':')[1] ?? '']).length,
    scr: all.filter(x => x.endsWith(':scr')).length,
  }
}

/** Does this gate topic count as closed on the way to the next level? */
export function passes(g: Gate): boolean {
  // strict: a shaky lesson or a scratch does not unlock a level
  return g.state === 'solid' || g.state === 'ok'
}

/** The track studied most recently; the first one when none has a date. */
export const focus = (tracks: Track[]) =>
  tracks.reduce<Track | undefined>((a, t) => (!a || (t.last ?? '') > (a.last ?? '') ? t : a), undefined)

/** The one lesson the band names: the scratch lesson in a scratch session, else the next full lesson. */
export const shownLesson = (t: Pick<Track, 'next' | 'scratch'>, mode: Mode) =>
  mode === 'scratch' && t.scratch
    ? { text: t.scratch, icon: '⚡ ', color: COLOR.scr }
    : t.next ? { text: t.next, icon: '▶ ', color: ACCENT } : undefined

/** How the host opens a file with its default app: the page lands in the default browser. */
export function opener(file: string): string[] {
  if (/^[A-Za-z]:[\\/]/.test(file)) return ['explorer.exe', file.replace(/\//g, '\\')]
  return [file.startsWith('/Users/') ? 'open' : 'xdg-open', file]
}

// Rebuild the dashboard's data from the state files, then open the page, so it is never stale.
async function openDashboard($: EngineInterface, repo: string) {
  const built = await $.process.run(['node', `${repo}/dashboard.mjs`], { cwd: repo }).catch(() => undefined)
  if (!built || built.exitCode !== 0) $.ui.toast('dashboard.mjs failed: opening the last data')
  // explorer.exe exits 1 even when it opened the file, so its exit code says nothing
  await $.process.run(opener(`${repo}/playground/dashboard.html`)).catch(() => $.ui.toast('Could not open playground/dashboard.html'))
}

// Redraw now, and every 30 s to pick up lessons that close while the session is open. Called from
// the first prompt too: a desktop session can admit this mod after session.start fired, and then
// nothing redrew the band until the second message.
let isTicking = false
function tick($: EngineInterface) {
  if (!isTicking) $.clock.every(30_000, () => $.ui.invalidate('ui.render'))
  isTicking = true
  $.ui.invalidate('ui.render')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => { tick($); return next(e) })
  on('prompt.submit', async ($, e, next) => { tick($); return next(e) })

  // ponytail: kept in memory, so a reloaded or resumed session shows the learn lesson until the next command
  let mode: Mode = 'learn'
  on('skill.prompt', async ($, e, next) => {
    if (e.skill === 'learn' || e.skill === 'scratch') { mode = e.skill; $.ui.invalidate('ui.render') }
    return next(e)
  })

  // Only inside the learning repo; elsewhere it would be noise above every chat.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const repo = await repoOf($)
    if (e.props.hasSurvey || !(await inRepo($, repo))) return next(e)
    const loaded = await load($, repo).catch(() => undefined)
    const f = loaded && focus(loaded.tracks)
    if (!loaded || !f) return next(e)
    const mem = memory(loaded.review, f.name, new Date().toLocaleDateString('sv'))
    // shown as what is left to review (100 - remembered); colour still keyed on remembered
    const toReview = mem === undefined ? undefined : 100 - mem
    const memColor = mem === undefined ? COLOR.none : mem >= 70 ? COLOR.solid : mem >= 40 ? COLOR.ok : COLOR.shaky
    const { Box, Button, Text } = $.ui.resolve(e)
    const c = counts(f)
    const at = LEVELS.indexOf(f.level ?? '')
    // cumulative rounding, so done + scratched cells never overshoot the meter
    const doneW = Math.round(c.done * METER / c.n), scrW = Math.round((c.done + c.scr) * METER / c.n) - doneW
    const lesson = shownLesson(f, mode)

    // one row, split: the active lesson pinned left, the focus track's status pinned right. The row is
    // one cell tall and clips, so a narrow window drops whole words of the topic, never adds "…"
    return (
      <Box height={1} overflow="hidden" justifyContent="space-between" gap={3}>
        {/* truncate: the desktop band does not clip a wrapped second line, it shows half of it */}
        <Text wrap="truncate-end">
          {lesson ? <Text><Text color={lesson.color}>{lesson.icon}</Text><Text bold>{lesson.text}</Text></Text> : ''}
        </Text>
        <Box flexShrink={0}>
          <Text>
            {f.level ? <Text color={ACCENT}>{SHORT[f.level] ?? f.level}</Text> : <Text dimColor>{f.name}</Text>}
            {f.gate.length && LEVELS[at + 1] ? <Text>
              <Text dimColor>→{SHORT[LEVELS[at + 1]!]} </Text>
              {/* a scratch is shown half-filled but never counted: it does not unlock a level */}
              {f.gate.map(g => <Text color={passes(g) ? COLOR.solid : g.scr ? COLOR.scr : COLOR.none}>{passes(g) ? '■' : g.scr ? '◧' : '▢'}</Text>)}
            </Text> : ''}
            <Text> </Text>
            {/* full blocks only: the desktop band is HTML, so a ▀ + backgroundColor half-cell never lines up */}
            <Text color={COLOR.solid}>{'█'.repeat(doneW)}</Text><Text color={COLOR.scr}>{'█'.repeat(scrW)}</Text>
            <Text color={COLOR.none}>{'░'.repeat(METER - doneW - scrW)}</Text>
            <Text> </Text><Text color={COLOR.solid}>{c.done}</Text><Text dimColor>/{c.n}</Text>
            {c.scr ? <Text color={COLOR.scr}> ◌{c.scr}</Text> : ''}
            {toReview !== undefined ? <Text color={memColor}> ↻{toReview}%</Text> : ''}
            <Text> </Text>
          </Text>
          {/* the whole dashboard (playground/dashboard.html), rebuilt from the state files on press */}
          <Button key="dashboard" label="▦ dashboard" plain onPress={() => { void openDashboard($, repo) }} />
        </Box>
      </Box>
    )
  })
}
