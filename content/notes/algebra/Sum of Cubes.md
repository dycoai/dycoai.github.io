+++
title = "Sum of Cubes"
description = ""
date = 2026-12-18T15:59:16-08:00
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
Understand what the sum of cubes pattern is—two perfect cubes added together factoring into a binomial times a trinomial—and how its "same, opposite, always positive" sign pattern works, and explore this pattern through worked examples that show how to identify the cube roots, write the factorization, simplify the trinomial, and check by multiplying back.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The sum of cubes is a special factoring pattern in which two perfect cubes are added, and it factors into a binomial times a trinomial. Its general algebraic form is

\[
a^3 + b^3 = (a + b)(a^2 - ab + b^2)
\]

where \( a \) and \( b \) are any real terms. The pattern works because multiplying the two factors cancels the middle terms and leaves only \( a^3 + b^3 \), and the signs are easy to remember as "same, opposite, always positive": the binomial uses the same sign as the original sum, the middle term of the trinomial is opposite, and the last term is always positive. Unlike the difference of squares, the trinomial factor \( a^2 - ab + b^2 \) does not factor further over the real numbers, so the factorization is complete.

**Worked example 1: factor \( x^3 + 8 \).**

Step 1 — Identify the two perfect cubes. The first term is \( x^3 \), which is the cube of \( x \), and the second term is 8, which is the cube of 2, since \( 2^3 = 8 \).

Step 2 — Match the pattern. With \( a = x \) and \( b = 2 \), the expression fits \( a^3 + b^3 \), so it factors as

\[
x^3 + 8 = (x + 2)(x^2 - 2x + 4)
\]

Step 3 — Check by multiplying back. Expanding gives \( (x + 2)(x^2 - 2x + 4) = x^3 - 2x^2 + 4x + 2x^2 - 4x + 8 = x^3 + 8 \), confirming the factorization, so

\[
x^3 + 8 = (x + 2)(x^2 - 2x + 4)
\]

**Worked example 2: factor \( 27x^3 + 64y^3 \).**

Step 1 — Identify the two perfect cubes. The first term is \( 27x^3 \), which is the cube of \( 3x \), since \( (3x)^3 = 27x^3 \). The second term is \( 64y^3 \), which is the cube of \( 4y \), since \( (4y)^3 = 64y^3 \).

Step 2 — Match the pattern. With \( a = 3x \) and \( b = 4y \), the expression fits \( a^3 + b^3 \), so it factors as

\[
27x^3 + 64y^3 = (3x + 4y)\left((3x)^2 - (3x)(4y) + (4y)^2\right)
\]

Step 3 — Simplify the trinomial factor. Squaring and multiplying give

\[
(3x)^2 = 9x^2, \qquad (3x)(4y) = 12xy, \qquad (4y)^2 = 16y^2
\]

so the factorization becomes

\[
27x^3 + 64y^3 = (3x + 4y)(9x^2 - 12xy + 16y^2)
\]

Step 4 — Check by multiplying back. Expanding cancels the middle terms and returns \( 27x^3 + 64y^3 \), confirming the factorization.

In both examples the procedure is the same: check that each term is a perfect cube, identify the cube roots \( a \) and \( b \), and write the factorization as a binomial times a trinomial using the "same, opposite, always positive" sign pattern. The middle term of the trinomial is the product \( ab \) with a minus sign, and the last term is \( b^2 \) with a plus sign. The trinomial factor usually cannot be factored further over the real numbers, so the result is the complete factorization. Checking by multiplying the factors back confirms the answer. When these steps are followed, any sum of cubes is factored quickly and accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
