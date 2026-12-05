import { loadPosts } from '../../lib/whiz.mjs';
export const starter = 'devlog';
export const title = 'Devlog';
export const description =
  'An engineering publication with code, series, and room to build in public.';
export const getPosts = () =>
  loadPosts(starter, { ...process.env, ...import.meta.env });
export const topicTags = (post) =>
  post.tags.filter((tag) => !tag.startsWith('starter-'));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
