# Mockend Mock API

A hosted mock REST API powered by [Mockend](https://mockend.com). Custom data
is maintained as plain JSON in [`db/`](#repository-structure); a small sync
script generates the Mockend config (`mockend.yml`) from those files. There is
no local server to run — push to `main` and Mockend serves the update.

**Base URL:** [https://mockend.com/api/sabbirhossainc/server](https://mockend.com/api/sabbirhossainc/server)

**API Explorer:** [https://raw.githack.com/sabbirhossainc/server/main/docs/index.html](https://raw.githack.com/sabbirhossainc/server/main/docs/index.html) — interactive page with live endpoint responses.

## Live endpoints

| Endpoint | Method | Description | Records |
|----------|--------|-------------|---------|
| `/posts` | GET | Blog posts (generated) | 10 |
| `/posts/:id` | GET | Single post | — |
| `/comments` | GET | Comments (generated) | 25 |
| `/comments/:id` | GET | Single comment | — |
| `/items` | GET | Food menu items (custom data) | 8 |
| `/items/:id` | GET | Single item | — |
| `/blogs` | GET | Blog articles (custom data) | 8 |
| `/blogs/:id` | GET | Single blog | — |
| `/jobs` | GET | Job listings (custom data) | 6 |
| `/jobs/:id` | GET | Single job | — |
| `/flexfastphysios` | GET | FlexfastPhysio parent model (nested root) | 1 |
| `/globals` | GET | FlexfastPhysio site global config | 1 |
| `/globals/:id` | GET | Single global config | — |
| `/physioblogs` | GET | FlexfastPhysio blog articles | 64 |
| `/physioblogs/:id` | GET | Single physio blog | — |
| `/faqs` | GET | FlexfastPhysio FAQ groups | 2 |
| `/faqs/:id` | GET | Single FAQ group | — |

Mockend also supports filtering, sorting, and pagination via query parameters,
plus full CRUD routes and a GraphQL endpoint — see the
[Mockend REST docs](https://mockend.com/docs/rest).

### FlexfastPhysio models (nested under a parent model)

The `flexfastphysio-server` `db.json` content lives here as Mockend models
nested under a single parent: `Flexfastphysio` (`hasMany: [Global, Physioblog,
Faq]` in `templates/Flexfastphysio.yml`); each child `belongsTo: [Flexfastphysio]`
(emitted by `scripts/sync-mockend.js`) in `db/Global.json` (the singleton
`global` object as a 1-record collection), `db/Physioblog.json` (64 records),
and `db/Faq.json` (2 records).

Mockend constraints that shape the REST surface (verified):

- Endpoints are the flat model routes in the table above; nesting is via the
  parent relation. Relations add flat FK filters, e.g. `?flexfastphysioId_eq=1`
  to fetch children of a given parent.
- GraphQL has **no nested field** access on `Flexfastphysio` or its children
  (the `__type` introspection above confirms only `id` and `sitename` fields).
- Nested objects/arrays are served as **JSON strings** (the sync script
  stringifies them whole for these models): `blogbody`, `blogheading`,
  `faqitems`, `homecards`, … must be `JSON.parse`d client-side. The
  `getGlobal` / `getPhysioblogs` / `getPhysioblog` / `getFaqs` helpers in
  [`api.js`](#frontend-usage) do this for you; `getGlobals` / `getPhysioblogsRaw`
  / `getFaqsRaw` return the raw records.

To update: regenerate `db/Global.json`, `db/Physioblog.json`, `db/Faq.json`
from the upstream `db.json` (singleton wrapped in a 1-element array), then
`npm run sync`, commit and push.

### Examples

```bash
# List all items
curl https://mockend.com/api/sabbirhossainc/server/items

# Single blog post
curl https://mockend.com/api/sabbirhossainc/server/posts/1

# Filter (field equality)
curl "https://mockend.com/api/sabbirhossainc/server/items?IsRecommended=true"
```

## Quick start

```bash
git clone git@github.com:sabbirhossainc/server.git
cd server
npm install        # once — installs js-yaml for the sync script
npm run sync       # regenerates mockend.yml from db/ + templates/
git add . && git commit -m "Update data" && git push
```

After pushing, Mockend rebuilds from `mockend.yml` and the API above serves
the new data. No server process needs to stay running.

## Repository structure

```
server/
├── db/                    # Custom data — EDIT THESE FILES
│   ├── Item.json          #   "items" collection (8 records)
│   ├── Blog.json          #   "blogs" collection (8 records)
│   ├── Job.json           #   "jobs" collection (6 records)
│   ├── Global.json        #   FlexfastPhysio "globals" (1 record, nested root child)
│   ├── Physioblog.json    #   FlexfastPhysio "physioblogs" (64 records)
│   └── Faq.json           #   FlexfastPhysio "faqs" (2 records)
├── templates/             # Fixed models (YAML fragments, not JSON)
│   ├── Post.yml           #   generated posts (fake generators)
│   ├── Comment.yml        #   generated comments (fake generators)
│   └── Flexfastphysio.yml #   parent model: hasMany [Global, Physioblog, Faq]
├── scripts/
│   └── sync-mockend.js    # Centralized sync logic (all transforms here)
├── mockend.yml            # GENERATED — do not hand-edit
├── api.js                 # Frontend fetch helpers
├── package.json           # "sync" script + js-yaml devDependency
└── README.md
```

## Editing the data

Edit only the JSON files in `db/`. Each file is named after its model
(singular, CamelCase) and contains a JSON array of records:

```json
// db/Item.json
[
  {
    "Id": "1ac400fd-98bd-46ee-b4e8-d2f983f2bbc2",
    "Name": "Cake",
    "Price": 11,
    "ImageUrl": "images/Cake.jpg",
    "IsPopular": true,
    "IsRecommended": true
  }
]
```

Then regenerate and deploy:

```bash
npm run sync
git add db mockend.yml
git commit -m "Update items"
git push
```

### How the sync script transforms your data

Mockend's `data:` handling has constraints that are handled for you in
`scripts/sync-mockend.js` — keep them in mind when editing:

- **`id` is dropped.** Mockend assigns its own sequential ids (`1..N`) and
  ignores any `id` in your data. (Jobs were `2..7` in the source data and
  are served as `1..6`.)
- **Arrays become comma-separated strings.** Mockend rejects array-valued
  fields in `data:` — this caused full deployment failures (HTTP 500) when
  tested. Blog `tags` is served as `"javascript, nodejs, react"`. Split on
  `", "` in the frontend to recover an array.
- **Nested objects become JSON strings.** Exception: the FlexfastPhysio models
  (`Global`, `Physioblog`, `Faq`) JSON-stringify arrays whole instead of
  comma-joining, so `JSON.parse(field)` recovers them losslessly.
- **`_count` is set automatically** to each file's record count. Without it,
  Mockend pads responses with empty `{ "id": N }` records.
- All other scalars (strings, numbers, booleans) pass through unchanged,
  including fields like the items' `Id`.

### Adding a record

Append an object to the relevant `db/<Model>.json` array, then run the sync
and push. The record count updates automatically.

### Adding a new data model

1. Create `db/<Model>.json` (singular CamelCase name) with a JSON array.
2. Run `npm run sync` and push.
3. The endpoint appears as `/<models>` (e.g. `db/Product.json` → `/products`).

### Changing the fixed models

`Post` and `Comment` are generated data (no custom records). Their
definitions live as YAML fragments in `templates/Post.yml` and
`templates/Comment.yml` — edit those to change generators, counts, or
relations, then sync and push.

### `mockend.yml` is generated — do not edit

`mockend.yml` is produced by `npm run sync`. The script validates its own
output (YAML round-trip parse, count checks, no array/object values in
`data:`) and refuses to overwrite a known-good config on failure. If you
edit `mockend.yml` directly, the next sync will overwrite your changes.

## Frontend usage

`api.js` in this repo provides ready-made fetch helpers:

```js
import { getPosts, getComments, getItems, getBlogs, getJobs } from './api.js';

const posts = await getPosts();   // generated
const items = await getItems();   // custom data
const physioblogs = await getPhysioblogs(); // nested fields JSON-parsed for you
```

Or call the base URL directly from any HTTP client. CORS is enabled.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run sync` | Regenerate `mockend.yml` from `db/*.json` + `templates/*.yml` |

Node >= 18 required (for the sync script only).

## Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| All endpoints return 500 / HTML page after a push | Invalid config deployed (e.g. array field in `data:`) | `git revert` the bad commit and push; re-run `npm run sync` and check its validation output |
| Old data still served after push | Deployment lag | Wait ~10–60s and retry; check `/posts` returns JSON as a build-health signal |
| Extra empty `{ "id": N }` records | `_count` larger than `data:` length | Regenerate with `npm run sync` (counts are derived from `db/*.json`) |
| My `id` values changed | Mockend renumbers ids sequentially | Expected — do not rely on source `id` values; use another field (e.g. items' `Id`) as the stable key |
| `tags` is a string, not an array | Mockend rejects array fields in `data:` | `tags.split(", ")` in the frontend |

## Notes

- Mockend accepts writes (POST/PUT/PATCH/DELETE) but does not persist them;
  every request starts from the same dataset.
- Branch deployments: Mockend can serve per-branch APIs at
  `…/api/sabbirhossainc/server/tree/<branch>/…` (see
  [Mockend branch docs](https://mockend.com/docs/branches)).
- Documentation: [mockend.com/docs](https://mockend.com/docs) ·
  [Custom data](https://mockend.com/docs/data) ·
  [Configuration](https://mockend.com/docs/config)
