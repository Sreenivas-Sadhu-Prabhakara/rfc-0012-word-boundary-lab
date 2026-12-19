# Word Boundary Lab — promotion kit

## One-sentence benefit

See why the last part of a message may need a whole storage word and why extra slots are not extra message data.

## Short share post

Try Word Boundary Lab: See why the last part of a message may need a whole storage word and why extra slots are not extra message data. A free interactive lesson inspired by RFC 12, with explicit historical limits and no tracking. https://sreenivas-sadhu-prabhakara.github.io/rfc-0012-word-boundary-lab/

## Community post

Early networking ideas become easier to discuss when you can change an example yourself. Word Boundary Lab is a browser utility for digital-literacy teachers and learners exploring binary data. Group an editable symbolic incoming bit sequence into user-selected word widths, mark unknown fill slots, and inspect a receive trace with optional consumer waits.

See why the last part of a message may need a whole storage word and why extra slots are not extra message data. Everything runs locally after loading. You can download a worksheet for class or discussion. The project cites the original RFC and labels every teaching assumption. Official status is UNKNOWN; it is not a current standard or a full protocol implementation.

Try it: https://sreenivas-sadhu-prabhakara.github.io/rfc-0012-word-boundary-lab/
Source and feedback: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0012-word-boundary-lab
Original: https://www.rfc-editor.org/rfc/rfc12.txt

## Small teaching exercise

Enter 10110 with width 4 and last-bit enabled. Predict two words: 1011 and 0???. Turn last-bit off: the final 0 is now incomplete and waits for more data. Try 1011 with last-bit on: there is no extra fill word.

Ask learners to separate what the source actually says from the model's stated assumptions. Original educational interpretation: the word-length test means a full word, and the final supplied bit may carry the last-bit indication. ? marks a fill slot of unspecified value, never an asserted zero. Consumer waits are chosen sample counts, not time. Only the PAD route is modeled; LAST, IMP readiness/error behavior and exact hardware signal meanings need definitions outside this text. Widths 1–64 and the 256-bit limit are teaching controls, not historical limits.

Prepared copy only. No messages or social posts are sent by this project.
