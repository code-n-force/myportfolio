AI coding assistants have become part of my daily workflow. They're genuinely useful, but only if you treat them as a fast collaborator rather than an oracle. Here's what has worked for me.

## Give it context, not just a command

"Write a function to parse dates" gets you something generic. "Parse the `YYYY-MM-DD` strings from our posts file into `Date` objects, treating them as local time, and return `null` for invalid input" gets you something you can actually use.

The more the assistant knows about your constraints — the language version, the libraries you already use, the edge cases you care about — the less you'll have to fix afterwards.

## Read every line

The output looks confident whether it's right or wrong. That's the trap. I review generated code exactly the way I'd review a pull request from a new teammate:

- Does it handle the empty case, the error case, the huge-input case?
- Did it invent an API that doesn't exist?
- Does it match the style and patterns of the codebase around it?

If I can't explain what a line does, it doesn't get committed.

## Where it shines

- **Boilerplate and glue code** — config files, test scaffolding, type definitions.
- **Translating between things** — SQL to an ORM query, a curl command to `fetch`.
- **Explaining unfamiliar code** — a quick summary before I dive into a legacy module.
- **Rubber-ducking** — describing a bug in writing often reveals it, and sometimes the reply does too.

## Where I'm careful

Security-sensitive code, anything involving money, and subtle concurrency. In those areas a plausible-looking mistake is expensive, so I write it myself or verify it very carefully.

## The takeaway

The skill isn't prompting. It's the same skill as always: knowing what good code looks like. The assistant just lets you get there faster.
