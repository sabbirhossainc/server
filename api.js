// Two backends, one helper.
// Generated data (mockend.yml) is hosted by Mockend.
// Custom data (db.json) is served locally by json-server.

export const MOCKEND_URL = 'https://mockend.com/api/sabbirhossainc/server';
export const LOCAL_URL = 'http://localhost:3001';

const get = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} - ${url}`);
    return res.json();
  });

// Generated endpoints (mockend.yml)
export const getPosts = () => get(`${MOCKEND_URL}/posts`);
export const getPost = (id) => get(`${MOCKEND_URL}/posts/${id}`);
export const getComments = () => get(`${MOCKEND_URL}/comments`);

// Custom endpoints (db.json, run `npm start` first)
export const getItems = () => get(`${LOCAL_URL}/Items`);
export const getBlogs = () => get(`${LOCAL_URL}/blogs`);
export const getJobs = () => get(`${LOCAL_URL}/jobs`);
