+++
title = "Square Roots of Negative Numbers"
description = ""
date = 2026-12-20T15:29:23-08:00
draft = false
# Empty author fields inherit the site defaults.
# A nonempty author uses its own author_url (empty means no link).
author = ""
author_url = ""
# For multiple authors, replace [] with [{ name = "Name", url = "" }, ...].
authors = []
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
Understand how to calculate the square root of a negative number within the complex number system by splitting the radicand into \(-1\) times a positive number, replacing \(\sqrt{-1}\) with \(i\), and simplifying the positive part by pulling out perfect square factors—and explore this procedure through worked examples that check each result by squaring it back to the original negative number.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
To calculate the square root of a negative number within the complex number system, use the fact that the square root of \( -1 \) is defined as the imaginary unit \( i \), so the negative radicand is split into a factor of \( -1 \) and a positive factor. The procedure is to write \( \sqrt{-a} = \sqrt{-1 \cdot a} = \sqrt{-1} \cdot \sqrt{a} = i\sqrt{a} \) for any positive real number \( a \), then simplify \( \sqrt{a} \) by pulling out perfect square factors. The mathematical basis is the definition \( i^2 = -1 \), which makes \( i\sqrt{a} \) a valid number whose square is \( (i\sqrt{a})^2 = i^2 \cdot a = -a \), confirming that it is indeed the square root of \( -a \). The result is written in standard complex form \( a + bi \) as \( 0 + i\sqrt{a} \), a pure imaginary number unless the positive part simplifies to a whole number.

**Worked example 1: simplifying \( \sqrt{-16} \).**

Step 1 — Split the negative radicand. Write \( -16 \) as the product of \( -1 \) and the positive number 16:

\[
\sqrt{-16} = \sqrt{-1 \cdot 16}
\]

Step 2 — Apply the product rule for square roots. Separate the radical into the product of two square roots:

\[
\sqrt{-16} = \sqrt{-1} \cdot \sqrt{16}
\]

Step 3 — Replace \( \sqrt{-1} \) with \( i \) and evaluate \( \sqrt{16} \):

\[
\sqrt{-16} = i \cdot 4 = 4i
\]

Step 4 — Check by squaring. Squaring the result gives \( (4i)^2 = 16i^2 = 16(-1) = -16 \), confirming that \( 4i \) is the square root of \( -16 \), so

\[
\sqrt{-16} = 4i
\]

**Worked example 2: simplifying \( \sqrt{-72} \).**

Step 1 — Split the negative radicand. Write \( -72 \) as the product of \( -1 \) and the positive number 72:

\[
\sqrt{-72} = \sqrt{-1 \cdot 72}
\]

Step 2 — Apply the product rule for square roots:

\[
\sqrt{-72} = \sqrt{-1} \cdot \sqrt{72}
\]

Step 3 — Replace \( \sqrt{-1} \) with \( i \):

\[
\sqrt{-72} = i\sqrt{72}
\]

Step 4 — Simplify \( \sqrt{72} \) by pulling out the largest perfect square factor. Since \( 72 = 36 \cdot 2 \),

\[
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}
\]

Step 5 — Write the final result:

\[
\sqrt{-72} = i \cdot 6\sqrt{2} = 6i\sqrt{2}
\]

Step 6 — Check by squaring. Squaring gives \( (6i\sqrt{2})^2 = 36i^2 \cdot 2 = 36(-1)(2) = -72 \), confirming the result, so

\[
\sqrt{-72} = 6i\sqrt{2}
\]

In both examples the negative radicand is split into \( -1 \) times a positive number, the square root of \( -1 \) is replaced by \( i \), and the positive part is simplified by pulling out perfect square factors. The result is written as a coefficient times \( i \), possibly with a radical factor, and squaring the result returns the original negative number, which confirms the calculation. When these steps are followed, square roots of negative numbers are calculated accurately and expressed in standard complex form.
[/detailed-explanation]







[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
