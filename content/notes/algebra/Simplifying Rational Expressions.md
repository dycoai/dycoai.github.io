+++
title = "Simplifying Rational Expressions"
description = ""
date = 2026-12-18T16:18:53-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to simplify a rational expression by factoring the numerator and denominator completely, cancelling shared factors, and recording the values that made the original denominator zero, and explore this procedure through worked examples that show each simplification step while emphasizing that excluded values remain excluded.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Simplifying a rational expression means rewriting a ratio of polynomials in lowest terms by factoring the numerator and denominator and cancelling any common factors. The procedure is to factor both polynomials completely, identify the factors they share, cancel those common factors, and then note any values of the variable that must be excluded because they made the original denominator zero. The purpose is to produce a cleaner equivalent expression that is easier to evaluate and combine, while keeping track of the excluded values so the simplified form is not treated as valid where the original was undefined.

**Worked example 1: simplify \( \frac{x^2 - 4}{x^2 + 4x + 4} \).**

Step 1 — Factor the numerator. The numerator is a difference of squares, so it factors as

\[
x^2 - 4 = (x - 2)(x + 2)
\]

Step 2 — Factor the denominator. The denominator is a perfect square trinomial, so it factors as

\[
x^2 + 4x + 4 = (x + 2)^2 = (x + 2)(x + 2)
\]

Step 3 — Identify the common factor. Both the numerator and the denominator contain the factor \( (x + 2) \), so it can be cancelled:

\[
\frac{x^2 - 4}{x^2 + 4x + 4} = \frac{(x - 2)(x + 2)}{(x + 2)(x + 2)} = \frac{x - 2}{x + 2}
\]

Step 4 — Note the excluded value. The original denominator was zero when \( x + 2 = 0 \), that is, at \( x = -2 \), so the simplified expression is valid for

\[
\frac{x - 2}{x + 2} \qquad \text{for} \quad x \neq -2
\]

and the cancellation does not restore \( x = -2 \) to the domain.

**Worked example 2: simplify \( \frac{2x^2 + 7x + 3}{x^2 - 9} \).**

Step 1 — Factor the numerator. The quadratic \( 2x^2 + 7x + 3 \) factors by finding two numbers that multiply to \( 2 \cdot 3 = 6 \) and add to 7, namely 6 and 1, giving

\[
2x^2 + 7x + 3 = (2x + 1)(x + 3)
\]

Step 2 — Factor the denominator. The denominator is a difference of squares, so it factors as

\[
x^2 - 9 = (x - 3)(x + 3)
\]

Step 3 — Identify the common factor. Both the numerator and the denominator contain the factor \( (x + 3) \), so it can be cancelled:

\[
\frac{2x^2 + 7x + 3}{x^2 - 9} = \frac{(2x + 1)(x + 3)}{(x - 3)(x + 3)} = \frac{2x + 1}{x - 3}
\]

Step 4 — Note the excluded values. The original denominator was zero when \( x - 3 = 0 \) or \( x + 3 = 0 \), that is, at \( x = 3 \) and \( x = -3 \), so the simplified expression is valid for

\[
\frac{2x + 1}{x - 3} \qquad \text{for} \quad x \neq 3 \text{ and } x \neq -3
\]

and the cancellation does not restore \( x = -3 \) to the domain.

In both examples the procedure is the same: factor the numerator and denominator completely, cancel any factors they share, and record every value that made the original denominator zero. Cancelling changes only the form of the expression, not its value wherever it is defined, and it never restores an excluded value to the domain. The final answer should be written in lowest terms with the excluded values stated alongside it. When these steps are followed carefully, rational expressions are simplified correctly and their domains remain accurate.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
