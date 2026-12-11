Six months from now, someone will run `git blame` on a confusing line of your code. That someone is probably you. The commit message is the only note you get to leave them.

## The format

```
Short summary in the imperative, under ~50 characters

A blank line, then a body explaining *why* the change was made.
What was the problem? Why this approach and not another?
Wrap lines at around 72 characters.
```

The summary reads like a command: "Fix date parsing for posts", not "Fixed" or "Fixes". A good test is whether it completes the sentence *"If applied, this commit will…"*

## Explain why, not what

The diff already shows *what* changed. The message should say what the diff can't:

- **Bad:** `Update utils.js`
- **Better:** `Handle empty tag lists in post filter`
- **Best:** the summary above, plus a body like *"Posts without tags crashed the blog page because `tags.map` was called on undefined. Default to an empty array."*

## Keep commits focused

If your message needs the word "and", it might be two commits. Focused commits are easier to review, easier to revert, and make tools like `git bisect` far more useful.

## Small habits that help

- Reference the issue or ticket number when there is one.
- Don't commit with `-m "wip"` on a shared branch — squash or reword before merging.
- Read `git log --oneline` for your project now and then. If it doesn't tell a story, your messages can improve.

Good commit messages cost thirty seconds to write and save hours of archaeology later.
