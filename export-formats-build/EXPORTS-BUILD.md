# How to build every export in the E5 Export menu

14 December 2026 · for the engineers building the editor's Export menu

Built from three sources, then checked against the code:

- **Deck Pipeline Lab** (Sumanth's artifact, live version `1795882287-cca4`): where every Export menu row and sub-line came from, word for word. It builds all of them.
- **Mani's design page** (export formats examples, 11 Dec): the target for the pre-read, the evidence appendix and the decision log, on the sample deck "Q3 2026 Sales Review". Live at https://manivasakan-pai.github.io/protos/export-formats-examples/?v=1#preread
- **The app today**: branch `origin/madhu-new-createflow`, head `45f10b6b98` (14 Dec). Files: `TopMenu.jsx` (menu and handler), `ExportRepack.js` (the builders), `outlineRows.js`, `EditorSourcesView.jsx`, `en.json`.

---

## 1. In short

1. **8 of 12 file rows work today.** Editable PowerPoint, Google Slides, PDF and Slide images are built on the server. PowerPoint pictures, Web slideshow, Self-playing slideshow, Kiosk loop and Speaker script are built in the app. The PowerPoint pictures row is free; the rest are on every paid plan.
2. **3 rows are parked as Coming soon:** One-page memo, Pre-read and Decision log (`E5_DOCS_SOON = true`). Their builders work, but they leave out the decisions and the asks.
3. **Evidence appendix was removed on 14 Dec,** along with its strings in 13 language files. The Lab and Mani's design both have it.
4. **The Lab never calls AI at export time, and no export costs credits.** It reads decisions, options, recommendations and asks from the slide text when you export. It recalculates figures from the attached data. Its only saved AI output, the claims check and red team, comes from 2 build steps at 3 credits each.
5. **The Lab's parser only works because the Lab's planner writes decision slides on purpose** (its "decision frame"). Our planner has no decision frame, so copying the parser alone would find few decisions in our decks.
6. **The fix is one server change plus client work:** the planner saves decisions, asks and evidence with the plan, and the exports read them. The Lab's parser stays as the fallback for decks built before that.

---

## 2. Is Madhu's explainer artifact right?

The artifact "Memo, pre-read and decision log exports" is correct about the code: the three Coming soon rows, the single switch that turns them on, what each file holds today, what is missing, and the memo's original menu line. Where it falls short:

| Point | What it says | What is true |
|---|---|---|
| Which exports | Memo, pre-read, decision log; "Evidence appendix is not in the menu" | Mani's design is Pre-read, Evidence appendix, Decision log. Evidence was dropped on 14 Dec; the artifact does not say this departs from the design. The design pre-read ends with "Every calculation is in the evidence appendix", which now points nowhere. |
| "What changed and why" | Listed as built | Design: the 3 to 5 changes that matter. Code: one bullet for every slide after the cover (11 for a 12-slide deck). Lab: the first 6 slide titles that are not the cover, a decision slide or an appendix. |
| Decision log missing items | Decision rows only | Also the meeting line: the design fills "Leadership meeting · Thursday 8 October 2026, 10:00"; the code writes "Meeting: ____ · Date: ____". |
| Plans | Not mentioned | Since 14 Dec all three sit under "On every paid plan" on a free workspace, as in the design. |
| "Without the server: a rough guess" | The weakest option | That parser is exactly what the Lab ships (section 4.2). It is useful as the fallback, but on its own it finds few decisions in our decks. |
| Option cost | "the options with their cost" | The Lab has no cost field; a cost only appears inside an option's own text. The cost columns come from Mani's design and need the server to save them. |
| Samples | Hand-written | The memo sample starts at slide 2, but the code keeps the cover when it has a headline. The row "13.3% conversion rate (Q1 2027) \| 160" shows a real weakness: figures come straight from KPI cards, so a card's label can carry the number. |

---

## 3. Every row at a glance

| Row | Lab | App today | Gap | Server work |
|---|---|---|---|---|
| Editable PowerPoint (.pptx) | Own converter, native shapes, notes | Server, live, notes sent | None to copy | No |
| PowerPoint, pictures (.pptx) | One picture a slide **plus speaker notes** | App repack of the image zip, live, free | No notes; same file name as the editable one | No |
| Google Slides | Not in the Lab | Server .pptx, then Drive | None | No |
| PDF | Picture pages, 960 × 540 pt | Server, live | Sub-line "960 × 540 pt" is true only for the default slide size | No |
| Web slideshow (.html) | Pictures, arrow keys | App repack, live | None | No |
| Self-playing slideshow (.html) | Timed from notes, narration on | App repack, live, narration optional | The narration voice is always English | No |
| Kiosk loop (.html) | Loops, 8 s without notes | App repack, live | None | No |
| Slide images (.zip) | 1920 × 1080 JPEG | Server, live | The size is never requested; the server picks it | Ask for 1920 × 1080 |
| Speaker script (.md) | Clock per slide, audience, fallback lines | App, live | No running clock, no fallback lines, file name | No |
| One-page memo (.md) | Headlines, key figure, **asks**, sources | App, Coming soon | No asks, no lead line; cover and section slides kept | Asks (S1) |
| Pre-read (.md) | Changes, **decisions**, unsupported claims, computed figures | App, Coming soon | No decisions, no meeting line, no prior period, too many changes | S1, S2, S3, S6 |
| Evidence appendix (.md) | Computed figures, claims check, red team, sources | **Removed** | Everything | S3, S4, S5 |
| Decision log (.md) | Rows from decision slides | App, Coming soon | Rows blank, meeting blank | S1, S2 |
| Share a link instead | Not a file | Opens Share | None | No |

Not in our menu on purpose: **Video (.webm)** and **GML bundle (.zip)** (Mani removed both on 4 Dec), and **Deck v2 original** (Lab only).

---

## 4. Where decisions, asks and evidence come from

This is the one gap that keeps the three document rows parked.

### 4.1 How the Lab does it

- **Decisions and options: read from slide text at export (`cQ`).**
  - Only slides whose title has one of these words: decide, decision, approve, approval, choose, fund, ask, recommend, recommendation, option.
  - Options are lines that start "Option A", "A.", "Keep", "Hold", "Stop", "Invest", "Cut", "Raise", "Delay", "Pilot", "Expand", "Roll back", "Revert" or "Do nothing", up to 4 a slide.
  - The recommendation is the first line containing "recommend", "we propose" or "our recommendation".
  - An asks slide ("decide today", "what we need", "decisions needed") makes each line of 3 or more words its own decision, up to 6 a slide.
  - At most 8 decisions per deck.
- **Asks: read from the closing slide.** The memo puts an "asks" slide's lines under "What we ask". That slide is found by its role (a numbered list in the last quarter of the deck) or its title (ask, decision, approve, next steps, what we need, call to action).
- **Why that works: the decision frame.** For decision decks (QBR, board meeting, investor update, business case, budget review and about 12 more), the planner is told to build three slots in this order:
  1. What changed, by how much, against what, and why.
  2. The two or three decisions it forces, one slide each: the question, 2 or 3 options, one line for and against each with the figure that weighs most, and the recommended option.
  3. A "Decide today" slide listing each ask as an imperative, with owner and date only when the request gives them, never invented.
- **Figures: recalculated at export from the attached data.** That gives up to 36 facts, each with its id (C1 to C36) and its calculation: totals, changes, drivers, shares, trends, gaps. "Last period" is only the second-to-last period column in a table.
- **Claims check (build step, AI, 3 credits).** It runs after drafting and tests every cause-and-effect claim against the computed facts. The verdict is supported, contradicted or untested, citing a C id. It rewrites contradicted claims and hedges untested ones. Saved as `deck.claimReport`, up to 16 claims.
- **Red team (build step, code checks plus AI, 3 credits).** Code finds figures that do not reconcile across slides, shares that do not add to 100% and totals the parts do not reach. Then one AI call fixes them and names the weakest claim, says why it is weak and what would sink it. Saved as `deck.redTeam`.
- **Never stored in the Lab:** meeting name, date and attendees, owners and dates as fields, option cost as a field, last period as a field, and slides to read first.

### 4.2 What our app has today

- Nothing marks a decision, an ask, an option, a recommendation, a meeting, a claims check or a red team.
- The plan call (`GET .../decks/{id}/plan`) holds `central_question`, plus `beat`, `main_point` and `support[]` for each slide. No client code reads those yet.
- It also holds the settings (`audience`, `delivery`, `narrative` and more), the sources, `details[]` (estimates and missing items), `plan.plan.figures[]`, and the user's own answers, which the create chat treats as facts.
- The outline's `figureCheck.missing_values[]` has estimates with a `basis`. That is the nearest thing to "a figure and its calculation".
- The server already runs `financial_model`, `plan_review` and `gap_analysis` during the build, but their results are not stored for the client.

### 4.3 What the server should save at build time (proposal; agree the names with the server team)

| Id | Add to the plan | Fields | Fed by |
|---|---|---|---|
| S1 | `decisions[]` | `slide_id`, `question`, `options[{label, for, against, figure, cost}]`, `recommend{option, reason}` | Decision frame in the planner (4.1), for decision decks only |
| S1 | `asks[]` | `slide_id`, `text`, `owner`, `by` (owner and by only when the person gave them; never invented) | Same frame, "Decide today" slot |
| S2 | `meeting` | `name`, `date`, `time`, `minutes` | Create chat, asked only when the deck is for a meeting |
| S3 | `evidence.figures[]` | `id`, `slide_id`, `text`, `calculation`, `source` | `financial_model` output, frozen at build so ids stay stable |
| S4 | `evidence.claims[]` | `slide_id`, `claim`, `result` (backed, not backed, assumption), `note`, `figure_id` | New claims check step (Lab: 3 credits) |
| S5 | `evidence.red_team[]` | `question`, `answer`, `slide_id` | New red team step (Lab: 3 credits) |
| S6 | `changes[]` | `slide_id`, `headline`, `why`, `this_period`, `last_period` | Planner's "what changed" slot plus the data's period columns |

S1 alone unlocks the memo's asks, the pre-read's decisions and the decision log's rows. S3 to S5 unlock the evidence appendix.

**Fallback for decks built before S1:** run the Lab's parser (4.1) on the slide text. It never invents anything; it finds nothing when the deck has no decision slides, and the file then falls back to today's output.

---

## 5. The five text files, one by one

All five are built in the app from the deck (no AI, no credits), saved as `.md`, and named after their heading. Headings use a colon, not the Lab's long dash.

### 5.1 Speaker script (.md) · live

**Menu:** "Speaker script (.md)" / "Each slide's notes, timed, with the hand-off to the next"

**Target**
```
# Speaker script: {deck}

{N} slides · about {M} minutes · for {audience}

## 1. {slide title} · 0:00 to 0:45

{notes as written}

**Next: {next slide title}**

## 2. {slide title} · 0:45 to 2:10

- {slide line}            (no notes: up to 4 lines from the slide)
- {slide line}

**Next: {next slide title}**
```

**Rules**
- Each slide's time: the writer's own seconds when the plan saved them, otherwise note words at the speaking rate. The Lab uses 140 words a minute with at least 20 s; the app uses 130 with at least 5 s (decision 7.4).
- The clock is cumulative, "start to end", so the presenter knows where they should be.
- With no notes, show up to 4 lines from the slide that differ from its title, instead of "*No notes for this slide.*".
- "for {audience}" comes from `plan.settings.audience`; leave it out when empty.

**App today:** "# Speaker script: {name}", total time, "## Slide {n}: {title}", "Speaking time: about {time}", notes or "*No notes for this slide.*", "**Next: {title}**".

**Change**
1. Add the running clock to each slide heading.
2. Add the fallback lines.
3. Add the audience to the top line.
4. Save as `Speaker script {deck}.md`: today it saves as `{deck}.md`, which goes against the code's own comment.

### 5.2 One-page memo (.md) · Coming soon

**Menu:** "One-page memo (.md)" / restore "Every headline, its key figure, the asks and the sources" once asks work. The 14 Dec copy pass changed it to "Every headline, its key figures and the links in the deck".

**Target (Lab layout)**
```
# One-page memo: {deck}

For {audience} · {export date}

{lead line: the cover's subtitle}

## What the deck says

- **{slide title}**: {key figure line}
- **{slide title}**

## What we ask

- {ask}[ · {owner}, by {date}]

## Sources

- {source, day} <{link}>

*From the deck "{deck}" ({N} slides).*
```

**Rules (Lab)**
- Skip the cover, section dividers and the asks slide; the asks slide goes under "What we ask".
- A slide's key figure: none when the title already has a number. Otherwise use the first slide line that has a figure and is 3 to 14 words; KPI cards come first in our app.
- Sources: lines starting "Source:" on any slide, plus the plan's sources with their links, de-duplicated in order.
- "What we ask" and "Sources" appear only when they have lines.
- Asks come from `plan.asks[]` (S1), otherwise from the Lab parser.

**App today:** "## Headlines" with numbered blocks (title, subtitle, up to 3 KPI figures), then "## Sources and links" (web links in slide text). It keeps the cover and section slides, has no asks, no lead line and no footer.

**Change**
1. Switch to the Lab layout above.
2. Skip the cover and section slides.
3. Add "What we ask".
4. Add the plan's sources.
5. Keep the KPI figures as the first choice for the key figure.

### 5.3 Pre-read (.md) · Coming soon

**Menu:** "Pre-read (.md)" / restore "What changed and why, the decisions and their options, key figures" once decisions ship. The 14 Dec copy pass cut it to "What changed and why, with the key figures".

**Target (Mani's design)**
```
# {deck}: pre-read

For the {meeting} on {day date}, {time}. About {n} minutes to read. The deck has {N} slides; read slides {a}, {b} and {c} first.

## What changed and why

- **{change with its number}.** {why, one or two sentences}
  (3 to 5 items)

## Decisions for this meeting

### 1. {decision} (slide {n})

| Option | {measure} | {measure} |
|---|---|---|
| A. {option} | {figure} | {figure} |
| B. {option} | {figure} | {figure} |

{context line}. Recommended: A. {reason with its figure}.

## Key figures

| Figure | {this period} | {last period} |
|---|---|---|
| {figure} | {value} | {value} |

Sources: {source, day} · {source, day}. Every calculation is in the evidence appendix.
```

**Where each part comes from**

| Part | Source | Without the server data |
|---|---|---|
| Meeting, date, time | `plan.meeting` (S2) | "For {audience}." as today |
| Read first | The decision slides plus the first "what changed" slide (inferred rule; the design names 3) | Leave it out |
| What changed and why | `plan.changes[]` (S6), 3 to 5 | Lab rule: the first 6 slide titles after the cover, skipping decision and appendix slides, each with its subtitle as the reason |
| Decisions | `plan.decisions[]` (S1) as option tables | Lab parser, as a list: the question (slide n), options indented, the recommendation in italics |
| Key figures | `evidence.figures[]` with `this_period`/`last_period` (S3, S6) | KPI cards, 2 columns, as today |
| Evidence line | Only when the evidence appendix is on | Leave it out |

**Rules:** about 1 page, reading time at 200 words a minute (as today), at most 8 decisions, sections left out when empty.

**The Lab has, the design does not:** "What the data does not (yet) support", which lists the claims the check found contradicted or untested (decision 7.6).

**App today:** an audience, minutes and slide-count line; a bullet for every slide after the cover; KPI figures in 2 columns; sources without their links.

**Change**
- Now, client only: cap "What changed and why" at 6, skip appendix and decision slides, keep source links.
- Next, with S1: the decisions section.
- Then, with S2, S3 and S6: the meeting line, read first, and last period's numbers.

### 5.4 Evidence appendix (.md) · removed, bring back as Coming soon

**Menu:** "Evidence appendix (.md)" / "Every computed figure and its calculation, the claims check, the red team"

**Target (Mani's design)**
```
# {deck}: evidence appendix

Every figure in the deck and its pre-read, how it was worked out and where it came from. Then each claim checked against the sources, and the hardest questions with their answers.

Sources: {source (detail), day} · {source, day}

## Computed figures

| Slide | Figure | Calculation | Source |
|---|---|---|---|

## Claims check

| Slide | Claim | Result | Note |
|---|---|---|---|
                (Result: Backed, Not backed or Assumption)

## Red team

1. **"{the question a sceptic asks}"** {the answer the deck can give, with its figure}
```

**Where each part comes from:** figures from S3, claims from S4, red team from S5, sources from the plan.

- **The Lab differs in two places:**
  - Its verdicts are supported, contradicted and untested.
  - Its red team is the weakest claim: why it is weak, what would sink it, what was done.
  - Mani's design is the target (decision 7.6).
- **With no data:** the file is the heading plus "No computed figures, claims check or red team for this deck yet." (Lab). Until S3 to S5 exist, keep the row Coming soon.
- **Partial, without the server:** a "Figures and their basis" table from `figureCheck.missing_values[]` (estimates with `basis`) and `details[]`, plus the plan's sources (inferred; not in the Lab or the design).

**App today:** nothing. **Change:** put the row back as Coming soon now (decision 7.1), and build it after S3 to S5.

### 5.5 Decision log (.md) · Coming soon

**Menu:** "Decision log (.md)" / "The decisions to fill in after the meeting: decided, owner, by when"

**Target (Mani's design)**
```
# {deck}: decision log

{meeting} · {day date}, {time}                (else "Meeting: ____ · Date: ____")

Fill this in during the meeting or right after. One row for each decision the deck asks for.

## Decisions

| # | Decision asked for | Slide | Decided | Owner | By when |
|---|---|---|---|---|---|
| 1 | {decision} | {n} |  |  |  |

## Other actions from the meeting

| Action | Owner | By when |
|---|---|---|
|  |  |  |

## Not decided yet

| Question | What it waits for | Next look |
|---|---|---|
|  |  |  |
```

**Rules**
- Rows come from `plan.decisions[]` (S1), otherwise from the Lab parser, at most 8.
- With none found, keep 3 empty numbered rows (today's behaviour). The Lab instead writes one row: "(the deck names no decision slide; add the decisions taken)".
- Asks that carry an owner or date go under "Other actions from the meeting", pre-filled.
- Decided, Owner and By when stay empty for the meeting to fill in.

**The Lab differs:** one table with "Options on the table" and "Notes" columns, a "Present: ____" field, and a "Follow-ups" checklist (decision 7.5).

**App today:** the design's three tables, with only the deck name filled in.

**Change**
1. Fill "Decision asked for" and "Slide" from S1 or the parser.
2. Fill the meeting line from S2.

---

## 6. The other rows

- **Editable PowerPoint (.pptx).** Server, live. Nothing to take from the Lab: its converter is its own. Keep it free for education workspaces.
- **PowerPoint, pictures (.pptx).**
  - Built in the app from the server's image zip; free.
  - The Lab adds speaker notes to each picture slide; add them.
  - Save as `{deck} (pictures).pptx`, so it no longer shares a name with the editable file.
- **Google Slides.** App only. Nothing to change.
- **PDF.** Server, live. The sub-line "960 × 540 pt pages" holds only for the default 1280 × 720 slide size. Show the deck's real size, or drop the figure from the sub-line.
- **Web slideshow (.html).** App repack, live, matches its sub-line. The Lab also plays the mood's slide transitions (later, optional).
- **Self-playing slideshow (.html).**
  - App repack, live. Each slide gets at least 8 s.
  - Narration is optional and waits for speech to finish, which is better than the Lab: the Lab's timer moves on mid-sentence.
  - Fix: narration speaks with `lang="en"` on every deck. Set it to the deck's language.
  - Timing and pictures are matched by position, so they drift if the image zip ever has a different count. Check the counts and fall back to even timing.
- **Kiosk loop (.html).** App repack, live, matches the Lab: 8 s a slide without notes, notes timing otherwise, loops forever.
- **Slide images (.zip).** Server, live. The sub-line promises 1920 × 1080, but the request sends the slide size and never asks for it. Ask the server for 1920 × 1080 explicitly.
- **Share a link instead.** Opens Share. Nothing to change.

**Plans (keep as is):** PowerPoint pictures and sharing a link are free; education also gets the editable PowerPoint free; everything else is on every paid plan. The Lab has no plan gating at all.

**Lab features outside the menu (later, not in scope):**
- The "Would you present this as is?" prompt after an export.
- The Send pack: one zip with the PowerPoint, PDF, pre-read, evidence appendix (named "sources"), decision log and release note.
- Copy buttons for the five text files in the deck's Studio tab.

**Lab bugs not to copy:**
- Its Agent API "editable-pptx" returns the picture file.
- Its self-playing and kiosk files share one file name.

---

## 7. Decisions for Mani

1. **Evidence appendix:** put it back in the menu as Coming soon, to match the design? Madhu removed it on 14 Dec.
2. **Ship order:** lift Coming soon on the memo, pre-read and decision log once the client parser fallback is in? Or wait for the server's decision data (S1)? With the parser alone, most of our decks show no decisions, because our planner writes no decision slides yet.
3. **Menu sub-lines:** restore the original memo and pre-read lines when asks and decisions ship.
4. **Speaking rate:** keep 130 words a minute (app, also used for kiosk timing) or move to the Lab's 140?
5. **Decision log layout:** keep the design's three tables, or add the Lab's "Options on the table" column and "Present: ____"?
6. **Claims and red team wording:** design (Backed, Not backed, Assumption; sceptic questions with answers) or Lab (supported, contradicted, untested; the weakest claim)? And add the Lab's "What the data does not (yet) support" section to the pre-read?
7. **Decision log menu line:** it says "fill in after the meeting"; the file and the design say "during or right after".
8. **Build-step cost:** the claims check and red team cost 3 credits each in the Lab. Charge them in the app, or include them in the build?

---

## 8. Build order

| Step | Who | Work | Unlocks |
|---|---|---|---|
| 1 | Client | Script clock, fallback lines, file name · picture PowerPoint notes and file name · narration language · pre-read capped at 6 changes, source links kept · memo in the Lab layout without asks | Better live rows; memo and pre-read closer to target |
| 2 | Client | The Lab's decision and ask parser as a shared helper | Decisions, asks and decision-log rows on decks that have decision slides |
| 3 | Server | S1 decision frame and `decisions[]`, `asks[]` · S2 meeting fields | Full memo, pre-read decisions, filled decision log |
| 4 | Server | S3 figures with calculations · S6 changes with last period | Pre-read key figures against last period |
| 5 | Server | S4 claims check · S5 red team | Evidence appendix |
| 6 | Client | Read S1 to S6 into the templates in section 5; lift Coming soon | All five text files to design |

---

Detail behind this file (kept locally, not published): `lab-exports.md` (every Lab writer with exact strings and offsets, and both build-step prompts) and `build-exports.md` (every app row with file:line), in `~/code/handoff/export-formats-build/sources/`.
