+++
title = "Difference of Cubes"
description = ""
date = 2026-12-18T16:05:40-08:00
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
Understand what the difference of cubes pattern is—one perfect cube subtracted from another factoring into a binomial times a trinomial—and how its "same, opposite, always positive" sign pattern works, and explore this pattern through worked examples that show how to identify the cube roots, write the factorization, simplify the trinomial, and check by multiplying back.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The difference of cubes is a special factoring pattern in which one perfect cube is subtracted from another, and it factors into a binomial times a trinomial. Its general algebraic form is

\[
a^3 - b^3 = (a - b)(a^2 + ab + b^2)
\]

where \( a \) and \( b \) are any real terms. The pattern works because multiplying the two factors cancels the middle terms and leaves only \( a^3 - b^3 \), and the signs are easy to remember as "same, opposite, always positive": the binomial uses the same sign as the original difference, the middle term of the trinomial is opposite, and the last term is always positive. Unlike the difference of squares, the trinomial factor \( a^2 + ab + b^2 \) does not factor further over the real numbers, so the factorization is complete.

**Worked example 1: factor \( x^3 - 27 \).**

Step 1 — Identify the two perfect cubes. The first term is \( x^3 \), which is the cube of \( x \), and the second term is 27, which is the cube of 3, since \( 3^3 = 27 \).

Step 2 — Match the pattern. With \( a = x \) and \( b = 3 \), the expression fits \( a^3 - b^3 \), so it factors as

\[
x^3 - 27 = (x - 3)(x^2 + 3x + 9)
\]

Step 3 — Check by multiplying back. Expanding gives \( (x - 3)(x^2 + 3x + 9) = x^3 + 3x^2 + 9x - 3x^2 - 9x - 27 = x^3 - 27 \), confirming the factorization, so

\[
x^3 - 27 = (x - 3)(x^2 + 3x + 9)
\]

**Worked example 2: factor \( 8x^3 - 125y^3 \).**

Step 1 — Identify the two perfect cubes. The first term is \( 8x^3 \), which is the cube of \( 2x \), since \( (2x)^3 = 8x^3 \). The second term is \( 125y^3 \), which is the cube of \( 5y \), since \( (5y)^3 = 125y^3 \).

Step 2 — Match the pattern. With \( a = 2x \) and \( b = 5y \), the expression fits \( a^3 - b^3 \), so it factors as

\[
8x^3 - 125y^3 = (2x - 5y)\left((2x)^2 + (2x)(5y) + (5y)^2\right)
\]

Step 3 — Simplify the trinomial factor. Squaring and multiplying give

\[
(2x)^2 = 4x^2, \qquad (2x)(5y) = 10xy, \qquad (5y)^2 = 25y^2
\]

so the factorization becomes

\[
8x^3 - 125y^3 = (2x - 5y)(4x^2 + 10xy + 25y^2)
\]

Step 4 — Check by multiplying back. Expanding cancels the middle terms and returns \( 8x^3 - 125y^3 \), confirming the factorization.

In both examples the procedure is the same: check that each term is a perfect cube, identify the cube roots \( a \) and \( b \), and write the factorization as a binomial times a trinomial using the "same, opposite, always positive" sign pattern. The binomial takes the minus sign of the original difference, the middle term of the trinomial is the product \( ab \) with a plus sign, and the last term is \( b^2 \) with a plus sign. The trinomial factor usually cannot be factored further over the real numbers, so the result is the complete factorization. Checking by multiplying the factors back confirms the answer. When these steps are followed, any difference of cubes is factored quickly and accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
