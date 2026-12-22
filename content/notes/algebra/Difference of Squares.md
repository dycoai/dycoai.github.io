+++
title = "Difference of Squares"
description = ""
date = 2026-12-18T14:49:32-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the difference of squares is—a perfect square subtracted from another perfect square that factors into a sum times a difference—and why the middle terms cancel, and explore this pattern through worked examples that show how to identify the two square roots, write the factorization, and check it by multiplying back, while noting that a sum of squares does not factor over the reals.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The difference of squares is a special factoring pattern in which one perfect square is subtracted from another, and it factors into the product of a sum and a difference. Its general algebraic form is

\[
a^2 - b^2 = (a + b)(a - b)
\]

where \( a \) and \( b \) are any real terms. The pattern works because multiplying the two binomials produces the middle terms \( ab \) and \( -ab \), which cancel, leaving only \( a^2 - b^2 \). It is the reverse of the FOIL process for the conjugate pair, and it applies only to a difference of two squares, never to a sum of squares such as \( a^2 + b^2 \), which does not factor over the real numbers.

**Worked example 1: factor \( x^2 - 25 \).**

Step 1 — Identify the two perfect squares. The first term is \( x^2 \), which is the square of \( x \), and the second term is 25, which is the square of 5.

Step 2 — Match the pattern. With \( a = x \) and \( b = 5 \), the expression fits \( a^2 - b^2 \), so it factors as

\[
x^2 - 25 = (x + 5)(x - 5)
\]

Step 3 — Check by multiplying back. Using FOIL gives \( (x + 5)(x - 5) = x^2 - 5x + 5x - 25 = x^2 - 25 \), confirming the factorization.

**Worked example 2: factor \( 9x^2 - 16y^2 \).**

Step 1 — Identify the two perfect squares. The first term is \( 9x^2 \), which is the square of \( 3x \), since \( (3x)^2 = 9x^2 \). The second term is \( 16y^2 \), which is the square of \( 4y \), since \( (4y)^2 = 16y^2 \).

Step 2 — Match the pattern. With \( a = 3x \) and \( b = 4y \), the expression fits \( a^2 - b^2 \), so it factors as

\[
9x^2 - 16y^2 = (3x + 4y)(3x - 4y)
\]

Step 3 — Check by multiplying back. Using FOIL gives \( (3x + 4y)(3x - 4y) = 9x^2 - 12xy + 12xy - 16y^2 = 9x^2 - 16y^2 \), confirming the factorization.

In both examples the procedure is the same: check that each term is a perfect square, identify the square roots \( a \) and \( b \), and write the factorization as the product of a sum and a difference. The middle terms cancel when the factors are multiplied back, which is why only the two squared terms remain. A sum of squares such as \( x^2 + 25 \) does not fit the pattern and cannot be factored over the real numbers, so the minus sign between the terms is essential. The pattern applies to whole numbers, variables, coefficients, fractions, and negative terms, as long as both terms are perfect squares and the operation between them is subtraction. When these steps are followed, any difference of squares is factored quickly and checked by expanding the result.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
