# Progress

Maintained by the `/learn` skill. Read at the start of every session, updated after step 5. Confidence is honest, not encouraging: `solid` / `ok` / `shaky`.

**Current is one line, not a log.** It names the topic and the step in progress, plus anything needed to resume. Detail about what went wrong belongs in `state/WEAK-SPOTS.md` when the topic closes.

**Keep progress lightweight.** Update it only when a lesson closes or a two-round re-test identifies a weak spot. Record the next topic, confidence, and specific gap; do not turn each lesson into a task log or require a real-world exercise or formal code review to mark it complete. `./check.sh` caps this file at 150 lines.

## Current

One line per track; a lesson changes only its own track's line.

**Focus** — java: 10, 12, 14, 37, 38, 40, 35, 36, 42, 23, 24, 25, 26, 27, 30, 31, 46, 33, 16, 44, 18, 19, 20, 22. Other tracks paused.

**java** — Topic: 10 — Streams and lambdas, part 10b: lazy pipelines, intermediate vs terminal, `map` vs `flatMap`, `stream` vs `parallelStream` (SOURCES rows 20, 40, 41). Step: not started. (06b — `final`, nested classes — 08c — `HashMap` resizing and load factor — and 09b — iteration and fail-fast iterators — have no source rows and wait behind the PDFs.)

**react** — Topic: R01 — JSX. Step: not started. Paused — focus is java.

**delivery** — Topic: D01 — Images, containers and the Dockerfile. Step: not started. Install Docker Desktop first (not on this machine as of 2026-10-20). Paused — focus is java.

**node** — Topic: N01 — The event loop and async code. Step: not started. Paused — focus is java.

Last review: 2026-12-28 (scratch review, re-read 10 12 14 07 11 17) · 2026-11-30 (scratch review, re-read 45 04b 04c 09a 02b 04a) · 2026-11-24 (scratch review, re-read 10a 02a 13 15 16 44) · 2026-11-17 (scratch review, re-read 02b 04a 05a 05b 06a 08b, then 11 17 03a 04b 08a 09a) · 2026-11-16 (scratch review, re-read 17 04c 10 12 14 07, then 11 03a 04b 08a 09a 10a, then 13 15 16 44 45 02a) · 2026-11-15 (scratch review, re-read 09a 10a 02a 02b 04a 05a, then 05b 06a 13 15 08b 01, then 03a 04b 08a 16 44 45) · 2026-11-11 (quiz, scratched 10 12 14 07 11) · 2026-10-20 (placement quiz) · 2026-09-06 (topic 01).

## Level

Scale: `beginner` → `intermediate` → `advanced` → `senior`; a trailing `+` means close to the next.
Measured by a placement quiz, not claimed. Re-assess when a curriculum track (A, B, … ) closes. `progress.ps1` prints this column; a track with no row is not assessed yet. *Topics* are the curriculum IDs that close the gap; the progress band counts how many of them are done.

| Track | Level | Assessed | Topics | To reach the next level |
|---|---|---|---|---|
| java | beginner+ | 2026-10-20 | 10, 12, 37, 40 | Exceptions, streams and `groupingBy`, `ConcurrentHashMap`, `volatile` vs atomic `count++` |
| spring | beginner | 2026-10-20 | 22, 24, 25, 27, 30 | Constructor injection, auto-configuration, `@Transactional` self-call, N+1, prototype-in-singleton |
| react | beginner | 2026-10-20 | R05, R07, R11, R13, R16 | `useEffect` dependencies, batching and updater functions, keys, memoisation, Context re-renders |

## Completed

| # | Topic | Date | Confidence | Notes |
|---|---|---|---|---|
| 01 | Types, values and references | 2026-09-01, reviewed 2026-09-06 | solid | Review closed four of five weak spots. Exercise and task both clean on first attempt, diagnosed from symptoms with no TODOs. |
| 02a | Strings — immutability, the pool, `==` vs `equals` | 2026-09-21 | ok | Exercise clean in one attempt. Drill: Q1 fully right with mechanism; Q2a answered the rule not the question; Q2b still ticked the blank final. |
| 02b | Strings — `StringBuilder` and loop concatenation | 2026-09-22 | ok | Spotted the disguised `new StringBuilder(sb)` bug unprompted and fixed it. But located the cost in allocation rather than copying, and left the headline `toCsv` case untouched after writing the identical fix one method below. |
| 03a | equals and hashCode — the contract, and how breaking it corrupts a `HashMap` | 2026-09-23 | shaky | Step 2 capped at two rounds. Needed a full Arabic step-by-step re-teach before step 3; Report B then took two wrong tries and two hints. Drill: Q1 right on `==` but opened with "`equals` compares values"; Q2 called `equals` without `hashCode` "not a bug". |
| 04a | Abstract class vs interface | 2026-09-27 | ok | Step 2 capped on `private` interface methods. Step 3: first put the counter in `FileSink`, corrected without a hint, then clean fix (abstract hooks, own field per class) with the right reason. Drill: Q1 right; Q2 listed state, constructors, visibility but missed `final` methods. |
| 04b | Composition over inheritance + OOP | 2026-09-29 | shaky | Step 2: Set size wrong, leaking getter called composition; two re-tests capped (GC reachability, "designed for extension"). Step 3: one level-1 hint, composition fix right first try, then closed two leaks (`public` field, `public final`). Why `ArrayList` skipped the limit: "return type boolean". Drill: Q2 passed with the right conditions. (Q1 on the four OOP concepts was drilled without being taught — not graded; SOURCES row 1 moved to 05.) |
| 04c | Constructors | 2026-09-30 | shaky | Mechanics good, articulation not. Step 2: Q1 called the hidden `super()` failure a "missing field", then passed the re-test with reasons. Step 3 clean first try, and did not add a no-arg constructor to the parent. Drill: both questions failed after one probe ("why not inherited", "what does a constructor return"). |
| 05a | Overriding vs overloading, static hiding | 2026-10-02 | ok | Step 2: Q1 and Q2 wrong, re-test A passed, re-test B output right but reason missed, Q3 right. Step 3: one level-1 hint, then all three reports fixed, with B moved onto the receiver rather than `instanceof`; `equals(Object)` cast without a type check. Drill: both passed with the mechanism (declared type, compile time), no probe needed. Never said the word "hiding". |
| 05b | Dynamic dispatch, the four OOP concepts, varargs | 2026-10-03 | ok | Dispatch and encapsulation landed, varargs resolution did not. Step 2: one of three right; re-tests on dispatch and encapsulation passed with reasons, varargs capped. Step 3: all three reports fixed first try, no hints, validation shared by constructor and setter; `@Override` left off. Drill: Q1 passed after one probe; Q2 failed, answer flipped when the declarations were swapped. |
| 06a | `static` and class initialisation | 2026-10-04 | ok | Step 2: one of three right (static vs instance access); both re-tests passed with reasons. Step 3: all three reports fixed first try, no hints, told "per class" from "per object" in both directions; dropped `private` from `Ticket.next`. Drill: both base answers passed, both probes failed (first use of the main class; said static binding happens at runtime). |
| 08a | List and Set, backing structure and Big O | 2026-10-07 | shaky | Sets landed, the headline list question did not. Step 2: Q1 wrong (`LinkedHashSet` read as `LinkedList`, `HashSet` order called known), re-test capped on "`contains` walks the links". Step 3: A and B first try, C after one level-1 hint, fixed by copying into an `ArrayList` rather than for-each. Drill: Q1 (`ArrayList` vs `LinkedList` middle insert) failed, still O(1) for `LinkedList` after the probe; Q2 passed (O(n²), `HashSet`, bucket reason), its *Then* got "slower" with no Big O. |
| 08b | Maps: `HashMap`, `LinkedHashMap`, `TreeMap`, `Hashtable` | 2026-10-12 | ok | Choosing a map landed, describing `Hashtable` did not. Step 2: order question right with reasons; worst-case costs swapped and "no map takes a `null` key", both re-tests passed with reasons. Step 3: all three reports fixed first try, no hints, each with the reason in a comment. Drill: Q2 (is `get` O(1)?) passed on the second asking with the tree reason; Q1 opened with "the difference is the Big O" and never said "synchronized", even when probed for it. Resizing and load factor not taught (08c). |
| 09a | `Comparable` vs `Comparator` | 2026-10-14 | shaky | Hands right, words wrong. Step 2: one of three (Comparator for `String` by length); `TreeSet` zero-means-duplicate and subtraction overflow both capped. Step 3: all three reports fixed first try, no hints (`thenComparing`, `Comparable` by name, `comparingInt`). Drill: lives-where and when-to-pick passed; the method names swapped in both questions and stayed swapped after both probes. Q2 got "no, size 1, returned 0" right. Iteration and fail-fast not taught (09b). |
| 10a | Lambdas, functional interfaces, method references | 2026-10-19 | shaky | The rule landed, the mechanism didn't. Step 3: A (plain loop instead of capturing `count`) and B (`String::startsWith` receiver order) fixed first try, with no *why* comments. C (`() -> EMPTY` shared list) needed the solution after hint 1. Drill: Q1 got "the lambda copies the value" but not the stack frame, and said a field is copied too. Q2 called a functional interface "an annotation" (corrected after a probe) and never reached why `equals` doesn't count. Streams not taught (10b), so SOURCES row 20 stays open. |

## Scratched

Fast batch pass only (`/scratch`): seen once, quizzed once, not practised. Still open for a full lesson.

| # | Topic | Date | Quiz |
|---|---|---|---|
| 10 | Streams — lazy pipelines, intermediate vs terminal, `map` vs `flatMap`, `parallelStream` | 2026-10-27 | — |
| 12 | Exceptions — hierarchy, checked vs unchecked, `throw` vs `throws`, catch ordering | 2026-10-27 | — |
| 14 | Immutability and defensive copying | 2026-10-27 | — |
| 07 | Generics and erasure — erasure, invariance, PECS, bridge methods | 2026-10-28 | — |
| 11 | Optional — return type only, `map` chains, `orElse` vs `orElseGet` | 2026-10-28 | — |
| 13 | Records, sealed types, pattern matching — exhaustive switch, shallow immutability | 2026-10-28 | — |
| 15 | Testing — JUnit 5 and Mockito, what to mock, spy stubbing | 2026-10-28 | — |
| 16 | SQL fundamentals — logical order, WHERE vs HAVING, `NOT IN` with `NULL` | 2026-11-09 | — |
| 44 | Schema design and DDL — constraints, `DELETE` vs `TRUNCATE` vs `DROP` | 2026-11-09 | — |
| 45 | Advanced SQL — window functions, `ROW_NUMBER`/`RANK`/`DENSE_RANK`, Nth highest, duplicates | 2026-11-09 | — |
| 17 | Indexes and isolation — B-tree seek vs scan, leftmost prefix, function on a column, isolation levels | 2026-11-09 | — |
| 47 | PostgreSQL for a SQL Server / MySQL developer — types, case-folded identifiers, sequences over `IDENTITY` | 2026-11-23 | — |
| 48 | Schema migrations with Flyway — versioned files, checksums, baseline, why not `ddl-auto=update` | 2026-11-23 | — |
| 18 | JPA and Hibernate mapping — owning side, `mappedBy`, lazy `@ManyToOne`, `@MappedSuperclass` | 2026-11-23 | — |
| 19 | Persistence context and lazy loading — entity states, dirty checking, `merge`, `LazyInitializationException` | 2026-11-23 | — |
| 20 | Queries — JPQL vs native SQL, Criteria, projections, pagination | 2026-11-23 | — |
| 21 | Transactions — proxy, propagation, rollback rules, self-invocation | 2026-11-23 | — |
| 22 | N+1 and caching — fetch joins, entity graphs, paging trap, cache levels | 2026-11-23 | — |
| 23 | IoC and DI — container, `BeanFactory` vs `ApplicationContext` | 2026-11-23 | — |
| 24 | Beans — declaration, scopes, lifecycle, stateful singleton trap | 2026-11-23 | — |
| 25 | Injection styles — constructor wins, `@Qualifier`, `@Primary`, `@Inject`, cycles | 2026-11-23 | — |
| 30 | Spring Boot auto-configuration — `@SpringBootApplication` unpacked, `@ConditionalOnClass`/`OnMissingBean`, `--debug` report, scan-package trap | 2026-12-28 | — |
| 31 | REST controllers — binding annotations, `ResponseEntity` and `201`, DTOs not entities | 2026-12-28 | — |

## Notes to self

- **Teaching language: English + light Egyptian Arabic.** Arabic for the room — and more Arabic than feels natural in English prose. Framing, encouragement, corrections and the nudge at the end of a step go in light Egyptian dialect: "خلينا نشوف", "واضح كده؟", "برافو", "غلط، وهقولك ليه". **Technical content stays English**: code, terms (reference, heap, proxy, bean, erasure), the step-1 explanation, and the reasoning for *why* something breaks. That is the exact vocabulary needed in the interview itself, so it never gets translated. Rule of thumb: **Arabic for the room, English for the material.**

- **Never mix Arabic and English in the same line.** A line is either pure Arabic — a short standalone phrase, with no English words, no `code`, no backticks, no trailing English punctuation — or pure English. Mixed right-to-left lines get visually scrambled in the terminal: words and punctuation jump to the wrong end and the sentence becomes unreadable. If a thought needs an English term or a code token, write that whole thought in English.

- **A sentence worth memorising is given twice** — the English line, then the Arabic line directly
  underneath it, never on the same line:

  ```
  A HashMap never searches — hashCode picks the bucket, equals picks the entry.
  ‫الـ HashMap مابيدورش، الـ hashCode بيختار الـ bucket والـ equals بيختار العنصر.‬
  ```

  **Nothing technical is ever spelled in Arabic letters** (asked for on 2026-10-28, widened to concept words on 2026-11-01). A concept or term (immutable object, constructor, final, reference, list, bean, proxy) and any code (`isPresent()`, `orElse`, `List<Integer>`, `@Mock`) are written in English, inline in the Arabic line, with `الـ` in front where Arabic needs it: "الـ immutable object", not "الأوبجكت الإيموتابل"; "الـ constructor", not "الكونستركتور". Only the glue words are Arabic. The English half is where the exact terms live — the Arabic is the memory hook, not the source of truth.

- **Scratch is information only: no quiz.** Asked for on 2026-10-10, after two batches where the quiz came back mostly "I don't know": "just tell me the info in a good way". The goal is to get
  productive on a real React project quickly. Teach the batch, write the cheat sheet, and stop. Record
  the rows under Scratched, with `—` in the Quiz column, only once the learner says they finished
  reading it (asked for on 2026-10-26). Questions belong to `/learn`.

- **Every topic gets an Egyptian Arabic explanation — in scratch and in `/learn`** (asked for on
  2026-10-26, widened to lessons on 2026-10-27): 3–5 lines retelling the mental model and the
  trap, in the same line rules as above — every technical term stays in English, never in Arabic letters. In
  scratch it ends every block; in a lesson it ends step 1. The cheat sheet entry or summary card
  carries the same lines. **Make it impossible to miss**: its own heading (`بالمصري`), and a blank
  line between Arabic lines — consecutive lines collapse into one scrambled paragraph when rendered
  (missed on 2026-10-27 for exactly that reason).
  **Layout** (picked 2026-10-28): terms and short names sit inline in English, as above; anything
  longer than a name (a statement, a call with arguments) goes in a fenced code block right under
  the line, `// ❌` the trap and `// ✅` the fix.

- **Every topic's English part is one idea per line** (picked 2026-10-28, scratch and a lesson's
  step 1). Paragraph bullets of 3–4 sentences were a wall to read. Shape, in order, each label bold
  on its own line: **In one line:** the takeaway · **How it works** 2–4 one-sentence bullets ·
  **⚠️ Trap:** one line, then a `❌`/`✅` code block instead of prose · **🎤 Interview:** numbered
  points in the order said aloud, not a quoted paragraph · then `بالمصري`.

- **One focus queue: Java/Spring interviews** (decided 2026-10-27). Five open tracks and four
  "what's next" rules caused churn — about six scratch batches written and reverted. The **Focus**
  line under Current is the only order for `/learn next` (PDF-driven, for interviews); react, node
  and delivery are paused until it is done. Change the Focus line, not the rules.
  **Scratch walks curriculum row order instead** (asked for on 2026-10-27): it is for learning a
  track fast and easily for day-to-day work, not for the PDFs.

- **A verdict ends the message in a review or quiz.** Next question only once the learner approves it (2026-11-30). **The solution after a verdict is in Egyptian Arabic** (asked for on 2026-12-07): what was right, what was wrong and *Passes*, under the line rules above (terms and code stay English). The question itself stays English, as an interviewer asks it.
- **Keep lessons to 20–30 minutes.** Requested on 2026-09-16: five steps, no mandatory real-world task, no formal code-review step, and no drilling one detail past two rounds. If a concept will
  not fit, split it into two lessons rather than overrunning.

- **The real-world detour is the exception, not the routine.** Take it only when it clears the bar
  in `core/METHODOLOGY.md`. When it is taken, a lab extract is *illustration* only — a task is never
  modelled on the lab codebase, no lab domain names, no lab-flavoured tickets. Write a
  self-contained task in a neutral domain instead (asked for on 2026-09-01).

- **Symptom-driven exercises land better than TODO-driven ones.** Both in the 01 review and in 02a,
  the starter gave bug reports and no TODOs — the learner had to work out which method each symptom
  came from, and got them all in one attempt. Use that shape.

- **The summary card is step 4, and it is not optional.** Requested on 2026-09-06 so there is
  something to study from between sessions.

- **The interview PDFs in `sources/` take priority.** Added on 2026-09-23 — the learner wants them
  finished first. `state/SOURCES.md` maps every question to a topic and decides what comes next.
  **The PDF also decides the lesson content, not only the topic** (asked for on 2026-09-24). Before
  step 2, open the mapped question in the PDF (`pdftotext -layout`) and build steps 2 and 5 from
  what it actually asks and claims. Anything beyond the PDF is a follow-up, never the core.
