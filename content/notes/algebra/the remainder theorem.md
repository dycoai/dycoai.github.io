+++
title = "The Remainder Theorem"
description = ""
date = 2026-12-10T09:13:24+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "theorem"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[task-instruction title="Task Instruction"]
definition of the remainder theorem with concise explanations in the first paragraph, 5 examples with concise variable explanations in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual variables are placed within the prose, while longer mathematical expressions are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The Remainder Theorem states that when a polynomial \(f(x)\) is divided by a linear divisor of the form \(x - c\), the remainder of that division is exactly equal to \(f(c)\), the value of the polynomial evaluated at \(c\). In other words, you can find the remainder without doing any division at all—just substitute \(c\) into the polynomial and compute. This is closely tied to synthetic division, where the final number below the line is both the remainder and the value \(f(c)\).

**Example 1: A positive value of \(c\).** Find the remainder when \(f(x) = x^3 - 4x^2 + 5x - 3\) is divided by \(x - 2\). Here \(c = 2\), so we evaluate

\[
f(2) = 8 - 16 + 10 - 3 = -1
\]

The remainder is \(-1\), which matches what synthetic division would produce.

**Example 2: A negative value of \(c\).** Find the remainder when \(f(x) = 2x^3 + x^2 - 7x + 4\) is divided by \(x + 3\). Since the divisor is \(x - (-3)\), we use \(c = -3\) and compute

\[
f(-3) = 2(-27) + 9 + 21 + 4 = -54 + 34 = -20
\]

The remainder is \(-20\).

**Example 3: A zero remainder.** Find the remainder when \(f(x) = x^3 - 6x^2 + 11x - 6\) is divided by \(x - 1\). Evaluating gives

\[
f(1) = 1 - 6 + 11 - 6 = 0
\]

A remainder of \(0\) means \(x - 1\) is a factor of the polynomial, which is the Factor Theorem—a special case of the Remainder Theorem.

**Example 4: A fractional value of \(c\).** Find the remainder when \(f(x) = 4x^2 - 8x + 3\) is divided by \(2x - 1\). To use the theorem directly, rewrite the divisor as \(2\left(x - \tfrac{1}{2}\right)\), so the relevant value is \(c = \tfrac{1}{2}\). Then

\[
f\!\left(\tfrac{1}{2}\right) = 4\left(\tfrac{1}{4}\right) - 8\left(\tfrac{1}{2}\right) + 3 = 1 - 4 + 3 = 0
\]

The remainder is \(0\), so \(2x - 1\) is a factor.

**Example 5: A higher-degree polynomial.** Find the remainder when \(f(x) = x^4 - 3x^3 + 2x - 5\) is divided by \(x + 1\). Using \(c = -1\),

\[
f(-1) = 1 + 3 - 2 - 5 = -3
\]

The remainder is \(-3\).

The Remainder Theorem applies whenever the divisor is linear, that is, of the form \(x - c\) with leading coefficient \(1\); if the divisor is \(ax - b\), rewrite it as \(a\left(x - \tfrac{b}{a}\right)\) and evaluate at \(c = \tfrac{b}{a}\), remembering that the actual remainder is the value \(f\!\left(\tfrac{b}{a}\right)\) only when dividing by \(x - \tfrac{b}{a}\). It requires the polynomial to be written in standard form with all powers present (using \(0\) for missing terms) and works for any real or complex value of \(c\). The theorem gives only the remainder, not the quotient; to obtain the quotient you still need synthetic or long division.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
