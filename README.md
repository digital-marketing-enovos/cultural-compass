# Cultural Compass — team edition

One team workshop, one session at a time, up to ~40 participants on their phones.
The questionnaire is anonymous: no name, initials or email field anywhere.
Next.js (App Router) · TypeScript · Postgres · deployed on Vercel.
Typeface: DM Sans throughout, DM Mono for figures and coordinates.

## Routes

| Route | Who | Purpose |
|---|---|---|
| `/` | facilitator | Create a session. Prints the code and the facilitator key **once**. |
| `/s/[code]` | participant | The 12 trade-offs, then the personal result. |
| `/s/[code]/present` | facilitator | Projected join screen: QR code, join URL, live count. |
| `/s/[code]/results?k=[secret]` | facilitator | The debrief screen, full-screen matrix. A wrong or missing `k` is a 404. |
| `/admin?k=[ADMIN_KEY]` | facilitator | Edit the wording of the twelve items. |
| `/admin/sessions?k=[ADMIN_KEY]` | facilitator | Every past session: results, CSV, delete. |

## Local development

```bash
npm install
npm run dev
```

With no `DATABASE_URL`, the app runs on an in-memory store — fine for a rehearsal,
data is lost on restart. Production refuses to start without a database rather than
losing the workshop silently.

```bash
npm test          # scoring unit tests — run these before touching src/lib/scoring.ts
npm run build
npm run db:migrate                     # applies db/schema.sql
node scripts/seed.mjs --n 15 --burst   # 15 simultaneous submissions against a running server
```

## Checking the deployment

`GET /api/health` reports whether `DATABASE_URL` is set, whether the database
accepts the connection, and whether the tables exist. A misconfigured database
makes every screen fail with the same opaque 500, and the three causes need
three different fixes; this says which one it is. It returns booleans only —
never the connection string or a driver error.

## Deploying

1. Create a Postgres database (Neon or Supabase; any Postgres works).
2. Run the schema against it: `DATABASE_URL=... npm run db:migrate`.
3. Import the repo on Vercel and set `DATABASE_URL` in the project's environment variables.
4. Deploy, open `/`, create the session, and **bookmark the results link** — the key is
   in the URL and is not recoverable.

## On the day

1. Open `/`, create the session, keep that tab.
2. Project `/s/[code]/present`. The count updates every 3 seconds.
3. Open `/s/[code]/results?k=...` on the facilitator laptop. It opens on
   **Individual · Today** and polls every 3 seconds.
4. Drive the debrief with the two controls.
5. `Close session` when the room is done. `Export CSV` for the raw responses.

The CSV carries one row per response: the session code, the team, the four
coordinates and all 24 raw answers (`i1_today`, `i1_next` … `i12_next`). No
timestamps and no ids. The raw answers matter because the two axes are only
independent if their items are — items 5 and 10 both touch the team's
relationship to systematic controls and sit on different axes. If they correlate
strongly, every point drifts along the diagonal, and that can only be checked
from the raw answers after a real session.

## Languages

The participant flow runs in English, French and German; the facilitator and
admin screens stay in English. The switcher sits above the title and redraws
the header, the questionnaire and the personal result at once — no reload, no
answer lost.

The language is picked on first paint in this order: `?lang=fr` in the URL, so
a facilitator can hand out a link already set; then a previous choice, kept in
`localStorage`; then the browser's own languages (`fr-BE` resolves to `fr`);
then English.

**Language never touches the score.** `localiseItems` swaps only `theme`,
`stem`, `low` and `high`; `id`, `axis` and `flip` come from the server in every
language, so the same tap scores the same and a German answer sits in the same
cloud as an English one. `i18n.test.ts` asserts it. Decimals follow the reader —
5.66 in English, 5,66 in French and German — while the stored value is untouched.

The translations live in `src/lib/translations.ts`, not in the database: the
admin screen edits English only, and an English edit does not reach them.

When touching an item's wording in any language, keep **both options costing
something**. Every option carries an "even if…" clause naming what it
sacrifices. Soften one side and everybody picks it: the item then measures
nothing, and nothing on screen looks broken. A test greps for that clause in all
three languages, which catches a dropped one but not a weakened one.

## Anonymity

No name, initials or email field exists. Several items — how a failure is owned,
how a long-running project is stopped — only tell the truth if nothing can be
traced back to a person, and the manager is often in the room.

The specification also called for the results screen to render nothing below
five responses. That gate was removed at the facilitator's request: with it
gone, the first person to submit is briefly alone on the grid and identifiable
to the room, so do not project the results screen until the responses are in.

One rule remains, enforced on the server:

- **Arrival order never leaves the server.** Responses are read `ORDER BY id`, a
  uuid that carries no timestamp, so the order is arbitrary but stable across
  polls. `createdAt` is not in the results payload and not in the CSV. In a room
  where everyone answers within the same few minutes, arrival order identifies
  people as reliably as a name.

## Forty participants on one grid

Each axis is the mean of six answers from `{-3,-1,1,3}`, so a coordinate can only
take **nineteen values**: the grid is a 19×19 lattice, about 37px apart on a
projected compass. Marks never *nearly* overlap — they sit well apart or land on
exactly the same spot. At forty participants roughly a sixth would be hidden
underneath another.

So identical positions are merged into one mark whose **area** grows with the
count, with the count shown on hover. `clusterPoints` is a pure function and
`scoring.test.ts` asserts that the counts always sum back to the number of
responses. Past twenty trajectories the arrows fade so the marks stay readable.

## Tomorrow-only sessions

The **Tomorrow only** switch at session creation asks participants for one
position per item — what would help the team work best tomorrow — instead of
two. Twelve answers instead of 24.

The session's `mode` (`both` or `target`) is fixed at creation and decides
everything downstream, on the server: a tomorrow-only session refuses a today
value outright rather than dropping it, and a regular session refuses a
tomorrow-only payload. `today_x`/`today_y` are stored as null.

On the results screen a tomorrow-only session keeps Individual / Aggregate but
has no *What is shown* selector — there is only Tomorrow to show — and only the
*Spread on tomorrow* read-out, since the other three need a today position.

Databases created before this existed are upgraded by the app on first use
(`src/lib/db.ts`): it reads the catalogue, and only if something is missing adds
the `mode` column and relaxes `today_x`/`today_y` to nullable. `npm run
db:migrate` applies the same changes.

## How scoring works

Each item belongs to axis X (collectivism ↔ individualism) or Y (integration ↔
fragmentation) and carries a `flip` flag meaning its **high pole is rendered on the
left**. A raw answer is the tapped position: `-3, -1, 1, 3`, no midpoint. Flipped items
are negated before aggregating; the mean of the six signed answers per axis maps to a
coordinate with `3 + (mean / 3) * 2`, giving `[1, 5]`. Today and tomorrow are scored
independently, server-side on submit — never on the phone.

One item is worth 0.67 of the 4-point span on its axis, about 17 %. A "Somewhat"
answer is worth a third of a "Strongly". Maximum vector length between today and
tomorrow: √32 = 5.657.

Three of the six items on each axis are flipped, so answering everything with the same
button scores dead centre (3, 3). That is the anti-position-bias device working, and
`src/lib/__tests__/scoring.test.ts` asserts it.

Items are stored grouped by axis but rendered interleaved via `DISPLAY_ORDER` in
`src/lib/items.ts` — change it there and nowhere else.

## Editing the wording

`/admin?k=...` edits the title, the statement and the two propositions of each item.
Set `ADMIN_KEY` in the environment; without it there is no admin screen in production
(every request 404s), and local development falls back to `dev`.

Item ids, axis and `flip` are deliberately **not** editable: they decide which axis an
answer lands on and whether it is negated, so a typo there would silently rewrite every
coordinate, including those of responses already collected. `content.test.ts` asserts
that rewording all twelve items leaves the scores identical.

Each item carries a "Restore default" button, and there is one for all twelve.

## Past sessions

`/admin/sessions` lists every session with its response count, and rebuilds the
results and CSV links from the stored secret — so a session survives losing the
link printed at creation. Deleting one destroys its responses with it: Postgres
cascades through the foreign key, and `store.test.ts` asserts the in-memory
store does the same rather than leaving orphans behind.

Both admin screens ask for the key when the URL does not carry one, because the
link that reaches them cannot. The API routes behind them still answer 404
without it.

## Where things live

```
src/lib/items.ts      the twelve items, DISPLAY_ORDER, the four worlds
src/lib/scoring.ts    signing, coordinates, validation, group statistics
src/lib/store.ts      data layer — Postgres, with an in-memory dev fallback
src/components/       Compass, AxisBar, ItemCard, PersonalResult, ResultsBoard
src/lib/content.ts    editable wording, merged over the code defaults
db/schema.sql         sessions, responses, item_texts
```
