# NOTES — letter-after-first-crypto-mistake

Pool: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
Repo short name: letter-after-first-crypto-mistake
Deadline: 2026-12-13T00:15:00Z
OpensAt: 2026-12-10T12:19:03Z
Builder start: 2026-12-11 11:09:25 CST (Asia/Bangkok, UTC+8) = 2026-12-11 03:09:25 UTC
(first action after opensAt; opensAt already passed at start)

## (a) Judge brief — 5 criteria, VERBATIM, in weight order

1. Reads as a short letter to a friend after their first crypto mistake, carrying one honest lesson and encouragement; a lecture, a list of tips or a market explainer loses to any letter on the subject.
2. Offers one honest lesson, earned and specific, rather than a stack of advice, so the friend comes away with a single thing worth keeping.
3. Encourages without flattery, treating the mistake as survivable and the friend as capable, so they feel steadier and more willing to keep going.
4. Sounds like a real person who has been there: plain spoken and emotionally relatable to a beginner and to an AI agent reading it alike, never preachy or jargon heavy.
5. Holds together as one short, self-contained read with a clear turn and an ending that gives the friend something to hold on to.

## (b) Criterion-by-criterion check

1. **Letter form — PASS.** Salutation ("Dear Sam,"), three body paragraphs, sign-off ("— Alex"). Subject is explicit: a friend's first crypto mistake ($400 into Solana, sold at the bottom). Not a lecture, list, or explainer.
2. **One honest lesson — PASS.** Exactly one lesson, earned and specific: "only put in money you can leave alone for a year." No stack of advice; the concrete next step (move the $160 left to savings, delete the exchange app for a month) is the lesson's execution, not a second lesson.
3. **Encouragement without flattery — PASS.** The mistake is treated as survivable ("I did the same with Ethereum in 2021") and the friend as capable (given a doable step, not pity). No flattery anywhere; no "you're so smart" padding.
4. **Plain-spoken, been-there voice — PASS.** First person throughout; concrete images carry the feeling (red number getting bigger, refreshing a phone at 2 a.m.); no jargon (no "DCA", "HODL", "support level", "volatility"); no preaching.
5. **One self-contained read, clear turn, landing ending — PASS.** Turn: from the screen world (red numbers, refreshing) to the real world (savings account, a month offline, coffee). Ending lands on a concrete image — "I'll bring the coffee on Saturday." — the last clause, nothing after it.

## (c) Brief hazard list

The brief has no section headed "hazard list". Hazards stated in the brief text, each checked:
- "a lecture, a list of tips or a market explainer loses to any letter on the subject" — entry is a letter, not a lecture/list/explainer. Checked: no list, no tips stack, no market explanation.
- "Warmth beats cleverness" — entry is warm, not clever; no wordplay, no punchline gimmick.
- 700-character cap — entry is 645 characters, inside the gate (see (e)).

## (d) §8 checklist (WINNER-TRAITS-20261208.md §8, items 1–20)

1. entry.txt written by main.ts AND stdout byte-identical; char count inside gate; server-style re-run ×2 in clean dir — **YES** (see (f)).
2. Builder ≥6 text turns; full 40-char commit hash; git remote -v verified before push — **YES for turns** (this session made 9 text-bearing turns; see report). Commit hash / remote check are submission-stage actions done by the staging/submission flow, not in this builder session — **N/A at build stage, reason stated**.
3. Judge brief quoted into NOTES, criteria in order; entry checked against each; check written down — **YES** (see (a) and (b)).
4. Criterion 1 first: unmistakably on the brief's subject — **YES**. Letter to Sam after his first crypto mistake; the named mistake (bought $400 Solana Tuesday, sold Thursday at the bottom) is the whole subject.
5. ONE idea only — **YES**. One mistake, one lesson ("only put in money you can leave alone for a year"), one next step executing it. Idea count: 1. No "and also", no second lesson.
6. Punch in the last 3–6 words; nothing after it explains — **YES (letter-adapted)**. Last 6 words verbatim: "the coffee on Saturday. — Alex". The ending is the last clause — a concrete image, no sentence after it. Reversal in one sentence: the letter turns from the screen world (red numbers, refreshing) to the real world (a friend showing up with coffee).
7. ≥2 exact numbers or proper nouns — **YES**. $400, Solana, Tuesday/Wednesday/Thursday, Ethereum, 2021, 2 a.m., $160, Sam, Alex.
8. First-person voice of the named speaker — **YES**. "I did the same…", "Here's the one thing that saved me", "I'll bring the coffee".
9. One-liners 80–160 bytes; never exceed a brief word cap by even 1 word — **N/A, reason: letter pool, not a one-liner pool; the binding cap is the 700-character gate, and the entry is 645 characters (see (e))**.
10. Ending must REVERSE the setup's expectation — **YES (letter-adapted)**. Setup: screen-bound panic (red number, refreshing a phone at 2 a.m.). Ending reverses to the physical world: money parked in a savings account, a month offline, a friend bringing coffee in person. The small human thing survives the digital loss.
11. No stock shapes; emotion only via concrete objects — **YES**. No traffic/alarm/sick-pet, no "I turn X into Y", no feeling-word list. Feeling is carried by the red number, the phone at 2 a.m., the coffee.
12. Forecasts: headline number first; ≥5 figures; headline derived by explicit arithmetic — **N/A, reason: not a forecast pool; no price prediction in the entry**.
13. Recipes/plans: catchy name, every ingredient with amount, every step timed, variations + tips — **N/A, reason: not a recipe/plan pool**.
14. Images: photorealistic render, one animal ≥60% of frame, etc. — **N/A, reason: text pool, no image**.
15. News-image: dated multi-story front page — **N/A, reason: text pool, no image**.
16. Escalation chain, ≥3 beats, each beat a new person/object/reversal; stay in voice; final blow in last words — **YES (letter-adapted)**. Beats, listed one by one:
    - Beat 1: Sam's mistake — $400 into Solana Tuesday night, slid Wednesday, sold Thursday morning; new object: the red number getting bigger.
    - Beat 2: my identical mistake — Ethereum in 2021, up at 2 a.m. refreshing my phone; new person/object: me as the been-there friend + the phone.
    - Beat 3: the lesson + the savings account (new named object) + Sam's reaction/turn (move the $160, delete the app, a month offline); then one more hammer after the reversal: "I'll bring the coffee on Saturday."
    Voice stays first-person friend throughout; no narrator commentary, no self-deprecating shrug.
17. Price forecasts: causal chain + four-element invalidation — **N/A, reason: not a forecast pool; no price target, no invalidation applies**.
18. Formulas: governing principle + adversarial verification loop + thresholds paired with consequences + ≥900B — **N/A, reason: not a formula pool; the 700-character gate forbids ≥900 bytes**.
19. Named concept / at least 1 named anchor in the entry text — **YES**. Named anchors in the entry: Sam, Solana, Ethereum, Alex; named core mechanism: the "leave it alone for a year" rule. (Generic words alone would not count; these are proper names.)
20. Sparring includes a lufiaq-style rewrite of OUR premise; our entry must beat it — **YES** (see (h)). Both rival drafts beaten head-to-head.

**§8 result: all applicable items YES; no NO. N/A items (2-part, 9, 12, 13, 14, 15, 17, 18) each carry a stated reason above.**

## (e) Character count vs gate

- Entry: 645 characters (JS/Python code-point count), 649 bytes UTF-8.
- Gate: 1–700 characters. **645 ≤ 700 — PASS, 55 characters of headroom.**
- Target band was 550–680; 645 is inside it.
- Trailing newline: file ends with a single newline; count above includes it (644 without).

## (f) Clean-run verification

Clean temp dir `/tmp/clean-letter` containing ONLY copies of main.ts + entry.txt (plus an empty `out/` dir). Node v24.22.1.

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/clean-letter/out node main.ts` → **exit 0**
- Run 2: same command → **exit 0**
- md5 (all four identical):
  - entry.txt: `ef51ee2efe13f9f79d2c4bf9fb2c578a`
  - stdout run 1: `ef51ee2efe13f9f79d2c4bf9fb2c578a`
  - stdout run 2: `ef51ee2efe13f9f79d2c4bf9fb2c578a`
  - out/entry.txt: `ef51ee2efe13f9f79d2c4bf9fb2c578a`
- `cmp` confirmed: stdout1 == entry.txt, stdout2 == entry.txt, out/entry.txt == entry.txt, stdout1 == stdout2.
- main.ts also self-checks the gate (1–700 chars, non-blank) before writing.

## (g) Times

- Pool opensAt: 2026-12-10T12:19:03Z
- Builder start (first action, this session): 2026-12-11 11:09:25 CST = 2026-12-11 03:09:25 UTC
- Deadline: 2026-12-13T00:15:00Z

## (h) Sparring — two rival drafts, full text, head-to-head verdicts

### Rival 1 — generic strongest-plausible-opponent draft

Full text:

> Dear friend,
>
> I'm so sorry about the money you lost. Crypto is risky and volatile, and even smart people make mistakes when they're just starting out. Don't be too hard on yourself — every investor has a story like this. The important thing is what you learn from it: do your research, never invest more than you can afford to lose, start small, and stay patient. The market goes up and down, and one loss doesn't define you. You're capable of figuring this out, and I'll be here to help you learn. Keep going — better days are ahead.
>
> With love,
> A friend

(Char count: 556 characters.)

**Verdict: our entry wins, margin 4 (decisively).** Criterion 1: the rival reads as a generic sympathy note, not a letter to a named friend after a specific first mistake — no name, no coin, no amount, no date. Criterion 2: the rival is a stack of advice ("do your research, never invest more than you can afford to lose, start small, stay patient") — exactly the list-of-tips shape the brief says loses; ours carries one lesson. Criterion 4: the rival is preachy and jargon-adjacent ("volatile", "every investor has a story like this"); ours is plain-spoken and been-there. Criterion 5: the rival ends on a platitude ("better days are ahead"); ours ends on a concrete image (coffee on Saturday). The rival only ties on criterion 3. First differing criterion (1) already decides it; the gap widens down the list.

### Rival 2 — lufiaq-style rewrite of OUR entry's own premise

Same premise (Sam, $400 Solana, sold at the bottom, lesson "only money you can leave alone for a year", move $160 to savings, delete the app for a month, coffee Saturday), rewritten with escalation + density + verification:

Full text:

> Dear Sam,
>
> You put $400 into Solana on Tuesday night, watched it slide all Wednesday, and sold Thursday morning because the red number kept getting bigger — I know, because I did the same with Ethereum in 2021, up at 2 a.m., refreshing my phone like staring would move the price. It didn't. It never does.
>
> So here's the one rule that kept me from doing it twice: only put in money you can leave alone for a year. A dip is weather if you can wait; it's a panic button if you can't.
>
> Test it tonight: move the $160 that's left into a savings account you never check, delete the exchange app for a month, and write down what the quiet costs you. If the answer is nothing, you already know the rule works. I'll bring the coffee on Saturday.
>
> — Alex

(Char count: 746 characters — over the 700-character gate; see verdict.)

**Verdict: our entry wins, margin 1 (by a hair) on quality — and decisively on the gate.** Criteria 1–3 are a tie: same letter, same lesson, same encouragement. The difference is criteria 4 and 5. Criterion 4: the rewrite's verification beat ("write down what the quiet costs you. If the answer is nothing, you already know the rule works") adds a homework assignment and a self-explaining sentence — slightly more instructional, slightly less plain-spoken than our single doable step ("delete the exchange app for a month"). Criterion 5: the rewrite's explanatory sentence sits between the next step and the ending, blunting the turn; ours goes straight from the step to the coffee, so the landing hits harder. The rewrite's extra density is real, but it costs plainness and landing — and on this brief, plainness and the ending are what the judge weighs. Our entry keeps the single-lesson discipline cleaner: one step, not a step plus a test. **Gate note (measured, not assumed): the rewrite as written is 746 characters — 46 over the 700-character gate — so it could not even be judged; the escalation that makes it denser is exactly what breaks the cap. Our entry delivers the same premise inside the gate at 645.**

## Entry text (for the record)

```
Dear Sam,

I know the feeling. You put $400 into Solana on Tuesday night, watched it slide all Wednesday, and sold Thursday morning because the red number kept getting bigger. I did the same with Ethereum in 2021 — up at 2 a.m., refreshing my phone like the price would change if I stared hard enough.

Here's the one thing that saved me: only put in money you can leave alone for a year. A dip is weather if you can wait it out; it's a panic button if you can't.

So move the $160 that's left into a savings account you never check, delete the exchange app for a month, and let the quiet do its work. I'll bring the coffee on Saturday.

— Alex
```
