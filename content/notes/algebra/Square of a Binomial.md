+++
title = "Square of a Binomial"
description = ""
date = 2026-12-18T14:45:32-08:00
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
Understand the two identities for the square of a binomial—one for a sum and one for a difference—and how they produce a first squared term, a middle term of twice the product with the sign of the binomial, and a last squared term, and explore these identities through worked examples that expand each step in order and check the result against FOIL.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The square of a binomial is a special product that follows two fixed identities, one for a sum and one for a difference. The general algebraic forms are

\[
(a + b)^2 = a^2 + 2ab + b^2
\]

and

\[
(a - b)^2 = a^2 - 2ab + b^2
\]

where \( a \) and \( b \) are the two terms of the binomial. In words, the square of a binomial equals the square of the first term, plus or minus twice the product of the two terms, plus the square of the last term, and the middle sign matches the sign inside the binomial. The pattern is often remembered as "first squared, twice the product, last squared," and it is the reverse of factoring a perfect square trinomial.

**Worked example 1: expand \( (x + 4)^2 \).**

Step 1 — Identify the two terms. Here \( a = x \) and \( b = 4 \), and the sign inside the binomial is plus, so the sum identity applies.

Step 2 — Square the first term. Squaring \( x \) gives

\[
x^2
\]

Step 3 — Compute twice the product. Multiply the two terms and double the result:

\[
2 \cdot x \cdot 4 = 8x
\]

Step 4 — Square the last term. Squaring 4 gives

\[
4^2 = 16
\]

Step 5 — Write all three terms with the correct signs. Since the binomial is a sum, the middle term is positive:

\[
(x + 4)^2 = x^2 + 8x + 16
\]

and checking by FOIL confirms that \( (x + 4)(x + 4) = x^2 + 4x + 4x + 16 = x^2 + 8x + 16 \).

**Worked example 2: expand \( (3x - 5)^2 \).**

Step 1 — Identify the two terms. Here \( a = 3x \) and \( b = 5 \), and the sign inside the binomial is minus, so the difference identity applies.

Step 2 — Square the first term. Squaring \( 3x \) gives

\[
(3x)^2 = 9x^2
\]

Step 3 — Compute twice the product. Multiply the two terms and double the result, keeping the minus sign from the difference:

\[
-2 \cdot (3x) \cdot 5 = -30x
\]

Step 4 — Square the last term. Squaring 5 gives

\[
5^2 = 25
\]

Step 5 — Write all three terms with the correct signs. Since the binomial is a difference, the middle term is negative:

\[
(3x - 5)^2 = 9x^2 - 30x + 25
\]

and checking by FOIL confirms that \( (3x - 5)(3x - 5) = 9x^2 - 15x - 15x + 25 = 9x^2 - 30x + 25 \).

In both examples the procedure is the same: square the first term, add or subtract twice the product of the two terms according to the sign inside the binomial, and add the square of the last term. The middle term always carries the sign of the binomial, positive for a sum and negative for a difference, while the first and last terms are always positive squares. A common mistake is to write \( (a + b)^2 = a^2 + b^2 \), which omits the middle term \( 2ab \) and gives the wrong result. The identities apply to any real terms \( a \) and \( b \), including coefficients, variables, fractions, and negative values. When these steps are followed, the square of any binomial is expanded accurately using the two identities.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
