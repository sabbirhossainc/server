# git_test

my first git github ssh repo
hello Odin!

[Check](https://dummyjson.com/c/1c8e-6911-41ca-9bcf)
[post](https://dummyjson.com/c/f23b-7820-43e3-9092)
[put](https://dummyjson.com/c/d216-bcab-45bc-af17)
[patch](https://dummyjson.com/c/540b-faa6-4588-86e8)
[delete](https://dummyjson.com/c/403b-3bc3-402a-b555)

## Mock API

Two backends:

| Data | Base URL | Endpoints |
|------|----------|-----------|
| Generated (`mockend.yml`) | `https://mockend.com/api/sabbirhossainc/server` | `/posts`, `/comments` |
| Custom (`db.json`) | `http://localhost:3001` | `/Items`, `/blogs`, `/jobs` |

### Run the custom endpoints

```bash
npm install
npm start
```

Then use `api.js` in the frontend:

```js
import { getPosts, getComments, getItems, getBlogs, getJobs } from './api.js';

const posts = await getPosts();     // Mockend
const items = await getItems();     // local db.json
```

Notes:

- Mockend accepts writes but does not persist them; every request starts from the same generated dataset.
- If you ever want the custom data hosted too, Mockend supports a `data:` key per model in `mockend.yml` — paste records there and they are served from the same base URL.

