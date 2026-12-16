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

// FlexfastPhysio endpoints (Mockend models, nested under the Flexfastphysio
// parent model — see README). Mockend rejects array/object fields in `data:`,
// so nested values are served as JSON strings; the helpers below parse them
// back into objects/arrays. Raw values remain available via the base helpers.
export const getFlexfastphysio = () => get(`${API_URL}/flexfastphysios/1`);
export const getGlobals = () => get(`${API_URL}/globals`);
export const getPhysioblogsRaw = () => get(`${API_URL}/physioblogs`);
export const getFaqsRaw = () => get(`${API_URL}/faqs`);

const parseNestedFields = (rec) =>
  Object.fromEntries(
    Object.entries(rec).map(([k, v]) => {
      if (typeof v !== 'string' || !(v.startsWith('{') || v.startsWith('['))) return [k, v];
      try {
        return [k, JSON.parse(v)];
      } catch {
        return [k, v];
      }
    })
  );

export const getGlobal = async () => parseNestedFields((await getGlobals())[0]);
export const getPhysioblogs = async () =>
  (await getPhysioblogsRaw()).map(parseNestedFields);
export const getPhysioblog = async (id) =>
  parseNestedFields(await get(`${API_URL}/physioblogs/${id}`));
export const getFaqs = async () => (await getFaqsRaw()).map(parseNestedFields);
