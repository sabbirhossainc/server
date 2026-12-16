// Every endpoint is hosted by Mockend.
export const API_URL = 'https://mockend.com/api/sabbirhossainc/server';

const get = (url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} - ${url}`);
    return res.json();
  });

// Generated endpoints (mockend.yml `fake` config)
export const getPosts = () => get(`${API_URL}/posts`);
export const getPost = (id) => get(`${API_URL}/posts/${id}`);
export const getComments = () => get(`${API_URL}/comments`);

// Custom data endpoints (mockend.yml `data` config)
export const getItems = () => get(`${API_URL}/items`);
export const getBlogs = () => get(`${API_URL}/blogs`);
export const getJobs = () => get(`${API_URL}/jobs`);
