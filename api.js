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

// FlexfastPhysio endpoints: static JSON files (flexfastphysio/*.json), served
// as-is so nested objects/arrays are preserved. Mockend cannot serve nested
// data or /flexfastphysio/* paths — see README. Static-host alternative:
// https://cdn.jsdelivr.net/gh/sabbirhossainc/server@main/flexfastphysio
export const FLEXFASTPHYSIO_API_URL =
  'https://raw.githack.com/sabbirhossainc/server/main/flexfastphysio';

export const getFlexfastGlobal = () => get(`${FLEXFASTPHYSIO_API_URL}/global.json`);
export const getFlexfastPhysioblogs = () => get(`${FLEXFASTPHYSIO_API_URL}/physioblogs.json`);
export const getFlexfastFaqs = () => get(`${FLEXFASTPHYSIO_API_URL}/faqs.json`);
