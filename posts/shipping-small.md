Most of the projects I've seen go wrong didn't fail because of bad code. They failed because the code sat on a branch for too long.

A pull request that touches forty files and lives for three weeks is hard to review, hard to test, and painful to merge. Worse, nobody learns anything from it until it ships. Small changes fix all of that.

## What "small" means

A good rule of thumb: a reviewer should be able to understand the whole change in one sitting, without a coffee break. In practice that usually means:

- **One idea per pull request.** A refactor and a feature are two PRs, not one.
- **A few hundred lines at most.** Generated files and lockfiles don't count.
- **Mergeable on its own.** Every PR leaves `main` in a working state.

## How to ship work that isn't finished

The usual objection is "but the feature isn't done yet." That's fine. You don't need to show it to users to merge it.

1. **Feature flags.** Put the new code path behind a flag that's off by default. Merge often; flip the flag when it's ready.
2. **Build bottom-up.** Land the data model, then the API, then the UI. Each layer is useful and testable before the next exists.
3. **Dark launches.** Run the new code alongside the old one and compare results without anyone seeing them.

```js
if (flags.isEnabled('new-checkout', user)) {
  return renderNewCheckout(cart);
}
return renderCheckout(cart);
```

## Why it's worth it

Small changes get reviewed faster and more carefully. When something breaks, the cause is obvious and the revert is one click. And the team sees progress every day instead of waiting for a big reveal.

It feels slower at first. It isn't.
