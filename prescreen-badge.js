// The badge, at its old address.
//
// This site has moved to quietgene-oawc. The page beside this file forwards a visitor's
// browser, but a forward like that only works for a page someone opens: a `fetch` or a
// `<script src>` for a file gets the forwarding page's HTML instead of the file it asked
// for, and fails. Anyone who copied the badge's one-line snippet before 25 December 2026
// has this address in it, so this file keeps that snippet working by loading the real one.
//
// The badge is a module with an effect rather than an export: importing it is what runs it.
import "https://trijalgoel216-ai.github.io/quietgene-oawc/prescreen-badge.js";
