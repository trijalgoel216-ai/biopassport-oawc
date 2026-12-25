# This name has moved

The site that was here is QuietGene, which was called BioPassport until 25 December 2026.

- The site: https://trijalgoel216-ai.github.io/quietgene-oawc/
- The code: https://github.com/trijalgoel216-ai/quietgene-oawc

This repository holds one page, which forwards the old address to the new one. It exists
because GitHub does not forward a published project site when its repository is renamed, and
creating this repository at the old name ends GitHub's own forwarding of the old code links,
so the two addresses above are written out here in full.

Two files here are not forwarding pages but working ones: `prescreen-badge.js` and
`output-screen.js`. A forward only works for a page a person opens. A file another site
imports, or fetches, gets the forwarding page's HTML instead and fails. Both of those were
published with a copy-and-paste snippet carrying this old address, so each one here loads the
real file from the new address and keeps those snippets working.

Everything else at this address forwards a browser and nothing more. A machine reading this
site's manifest, its network file or its `.well-known` files should read them at the new
address, because a fetch does not follow this kind of forward.
