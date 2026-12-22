+++
title = "Imaginary Unit"
description = ""
date = 2026-12-20T11:08:31-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what the imaginary unit \( i \) is, defined by the equation \( i^2 = -1 \), and how it allows square roots of negative numbers to be written and simplifies powers through a repeating cycle of four, as shown through worked examples that simplify powers of \( i \) and rewrite and square the square root of a negative number.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The imaginary unit is a special number, written as \( i \), defined by the equation

\[
i^2 = -1
\]

which means that \( i \) is a number whose square is \( -1 \), something no real number can do. Because no real number squares to a negative result, \( i \) extends the real number system and provides a way to write square roots of negative numbers, with \( \sqrt{-a} = i\sqrt{a} \) for any positive real number \( a \). The powers of \( i \) repeat in a cycle of four, so \( i^1 = i \), \( i^2 = -1 \), \( i^3 = -i \), and \( i^4 = 1 \), and then the pattern starts over, which makes simplifying powers of \( i \) straightforward.

**Worked example 1: simplifying powers of the imaginary unit.** Find the values of \( i^3 \), \( i^6 \), and \( i^9 \).

Step 1 — Simplify \( i^3 \) using the defining equation. Write \( i^3 = i^2 \cdot i \) and replace \( i^2 \) with \( -1 \):

\[
i^3 = i^2 \cdot i = (-1)i = -i
\]

Step 2 — Simplify \( i^6 \) by breaking off a multiple of 4. Since \( i^4 = 1 \), write \( i^6 = i^4 \cdot i^2 \) and substitute:

\[
i^6 = i^4 \cdot i^2 = (1)(-1) = -1
\]

Step 3 — Simplify \( i^9 \) by breaking off the largest multiple of 4. Since \( 9 = 8 + 1 \) and \( i^8 = 1 \), write \( i^9 = i^8 \cdot i \) and substitute:

\[
i^9 = i^8 \cdot i = (1)(i) = i
\]

so the three powers simplify to \( -i \), \( -1 \), and \( i \) respectively, matching the repeating cycle \( i, -1, -i, 1 \).

**Worked example 2: simplifying a square root of a negative number and squaring it.** Simplify \( \sqrt{-36} \) and then find \( (\sqrt{-36})^2 \).

Step 1 — Rewrite the negative radicand using the imaginary unit. Separate the negative sign from the positive factor:

\[
\sqrt{-36} = \sqrt{-1 \cdot 36} = \sqrt{-1} \cdot \sqrt{36}
\]

Step 2 — Replace \( \sqrt{-1} \) with \( i \) and take the square root of 36:

\[
\sqrt{-36} = i \cdot 6 = 6i
\]

so the square root of \( -36 \) is \( 6i \).

Step 3 — Square the result. Multiply \( 6i \) by itself:

\[
(6i)^2 = 36i^2
\]

Step 4 — Replace \( i^2 \) with \( -1 \):

\[
36i^2 = 36(-1) = -36
\]

which returns the original negative number, confirming that \( (6i)^2 = -36 \) and that \( 6i \) is indeed the square root of \( -36 \).

In both examples the defining equation \( i^2 = -1 \) is the key tool. Powers of \( i \) are simplified by using the repeating cycle of four, breaking off the largest multiple of 4 and reducing the remaining power to \( i \), \( -1 \), \( -i \), or 1. Square roots of negative numbers are rewritten as \( i \) times the square root of the positive factor, and squaring the result replaces \( i^2 \) with \( -1 \) to recover the original negative radicand. When these steps are followed, calculations involving the imaginary unit are simplified accurately and the results are checked.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
