/* ==========================================================================
   BLOG POSTS
   To publish a new post:
     1. Write it in Markdown and save it as  posts/<slug>.md
     2. Add an entry below with the same slug.
   Posts are sorted by date automatically (newest first).
   ========================================================================== */

window.POSTS = [
  {
    slug: 'hello-world', // must match the file name: posts/hello-world.md
    title: 'Hello, World',
    description: 'A first post to show how writing on this blog works.',
    date: '2026-12-07', // YYYY-MM-DD
    tags: ['Meta', 'Writing'],
  },
  {
    slug: 'markdown-cheatsheet',
    title: 'Markdown Cheatsheet',
    description: 'Every kind of formatting a post can use, in one place.',
    date: '2026-12-01',
    tags: ['Markdown', 'Reference'],
  },
];
