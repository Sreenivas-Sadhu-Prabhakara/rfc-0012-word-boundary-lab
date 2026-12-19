# Word Boundary Lab

See why the last part of a message may need a whole storage word and why extra slots are not extra message data.

[Website](https://sreenivas-sadhu-prabhakara.github.io/rfc-0012-word-boundary-lab/) · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0012-word-boundary-lab) · [RFC 12](https://www.rfc-editor.org/rfc/rfc12.txt) · [Status](https://www.rfc-editor.org/info/rfc12) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=12)

## Use

Group an editable symbolic incoming bit sequence into user-selected word widths, mark unknown fill slots, and inspect a receive trace with optional consumer waits.

Audience: Digital-literacy teachers and learners exploring binary data.

Enter 10110 with width 4 and last-bit enabled. Predict two words: 1011 and 0???. Turn last-bit off: the final 0 is now incomplete and waits for more data. Try 1011 with last-bit on: there is no extra fill word.

## Run locally

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000. There is no build step and no runtime dependency. Run `node --test` (Node 22 or later).

Assets use relative paths. Once loaded, all interactions and worksheet downloads work in the open tab offline. Offline reload is not guaranteed. Inputs remain in memory and are never sent or persistently saved. No analytics, external fonts or tracking.

## Evidence and limitations

RFC 12 IMP to HOST Message, text pages 2-3: last-bit test sets PAD, shift/counter path, PAD loop C, word request, data-taken wait and message-end branch.

Original educational interpretation: the word-length test means a full word, and the final supplied bit may carry the last-bit indication. ? marks a fill slot of unspecified value, never an asserted zero. Consumer waits are chosen sample counts, not time. Only the PAD route is modeled; LAST, IMP readiness/error behavior and exact hardware signal meanings need definitions outside this text. Widths 1–64 and the 256-bit limit are teaching controls, not historical limits.

Official status: UNKNOWN, Legacy stream. UNKNOWN is not the HISTORIC status. This is a historical teaching tool, not a current Internet standard. Official metadata lists no successor or update. The cached text does not include BBN Report 1822 Appendix B logic definitions.

Live official errata searches on 20 December 2026 returned no matching records; this does not establish absence of errors.

## Publication

Prepared for the deterministic daily runner. The runner tests, creates the public repository, pushes files, enables branch-based GitHub Pages and verifies the live URL. This build does not publish. `ci/test.yml` is an inactive optional Actions template; activating it under `.github/workflows/` requires suitable upload permission.

See [PROMOTION.md](PROMOTION.md) for sharing copy and a teaching exercise. Independent project, not affiliated with the IETF or RFC Editor. Project code is MIT licensed. Referenced RFCs retain their notices.
