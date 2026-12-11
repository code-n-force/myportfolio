/* ==========================================================================
   BLOG POSTS
   To publish a new post:
     1. Write it in Markdown and save it as  posts/<slug>.md
     2. Add an entry below with the same slug.
   Posts are sorted by date automatically (newest first).
   ========================================================================== */

window.POSTS = [
  {
    slug: 'working-with-ai-assistants', // must match the file name: posts/<slug>.md
    title: 'Working Effectively with AI Coding Assistants',
    description: 'How I use AI tools day to day without letting them write code I don’t understand.',
    date: '2026-12-10', // YYYY-MM-DD
    tags: ['AI', 'Engineering'],
  },
  {
    slug: 'shipping-small',
    title: 'Ship Small, Ship Often',
    description: 'Why small pull requests beat big ones, and how to merge work that isn’t finished yet.',
    date: '2026-11-24',
    tags: ['Engineering', 'Process'],
  },
  {
    slug: 'accessibility-quick-wins',
    title: 'Six Accessibility Quick Wins',
    description: 'Small habits that fix most of the accessibility problems I find on the web.',
    date: '2026-11-05',
    tags: ['Web', 'Accessibility'],
  },
  {
    slug: 'writing-good-commit-messages',
    title: 'Writing Commit Messages Future You Will Thank You For',
    description: 'A simple format for commit messages that explain why, not just what.',
    date: '2026-10-18',
    tags: ['Git', 'Engineering'],
  },
];
