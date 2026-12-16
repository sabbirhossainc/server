# git_test

my first git github ssh repo
hello Odin!

[Check](https://dummyjson.com/c/1c8e-6911-41ca-9bcf)
[post](https://dummyjson.com/c/f23b-7820-43e3-9092)
[put](https://dummyjson.com/c/d216-bcab-45bc-af17)
[patch](https://dummyjson.com/c/540b-faa6-4588-86e8)
[delete](https://dummyjson.com/c/403b-3bc3-402a-b555)

## Mock API

Everything is hosted by Mockend from `mockend.yml` — no local server needed.

Base URL: `https://mockend.com/api/sabbirhossainc/server`

| Data | Endpoints |
|------|-----------|
| Generated posts and comments (`fake`) | `/posts`, `/posts/:id`, `/comments` |
| Food items (`data`) | `/items`, `/items/:id` |
| Blogs (`data`) | `/blogs`, `/blogs/:id` |
| Jobs (`data`) | `/jobs`, `/jobs/:id` |

Use `api.js` in the frontend:

```js
import { getPosts, getComments, getItems, getBlogs, getJobs } from './api.js';

const posts = await getPosts();
const items = await getItems();
```

Notes:

- Edit the `data:` sections in `mockend.yml` to change the custom records; push to `main` and Mockend serves the update.
- `db.json` is kept as the original data snapshot but is not read by Mockend.
- Mockend accepts writes but does not persist them; every request starts from the same dataset.
