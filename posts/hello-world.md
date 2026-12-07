This is a placeholder post. Replace it with your own writing.

## How this blog works

Every post is a plain Markdown file in `posts/`. To publish something new:

1. Create a file such as `posts/my-new-post.md` and write the post in Markdown.
2. Open `js/posts.js` and add an entry with the same slug (`my-new-post`), a title, a short description, a date and some tags.
3. Deploy. The post shows up on the blog page automatically.

The title, date and tags at the top of this page come from `js/posts.js`, so the Markdown file only needs the body of the post.

## Previewing locally

Posts are loaded over HTTP, so opening the files by double-clicking them won't show post content. Run the small preview server instead:

```
node dev-server.js
```

Then open `http://localhost:3000`.
