+++
title = "Power of a Product Rule"
description = ""
date = 2026-12-18T08:33:30-08:00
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
Understand what the power of a product rule is and when it applies, and explore this rule through examples showing how an exponent outside parentheses distributes to every factor inside a product—whether numbers, variables, fractions, or negative values—while noting that the rule does not apply to sums.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The power of a product rule states that when a product is raised to a power, the exponent applies to each factor in the product separately. Its general mathematical form is

\[
(ab)^n = a^n b^n
\]

where \( a \) and \( b \) are the factors and \( n \) is the exponent outside the parentheses. The rule works because raising the product to the power \( n \) means multiplying \( ab \) by itself \( n \) times, which rearranges into \( n \) copies of \( a \) times \( n \) copies of \( b \). The exponent is distributed to every factor, and the rule extends to products with more than two factors, as in \( (abc)^n = a^n b^n c^n \).

**Example 1: whole-number factors.** Raising the product \( 2 \cdot 3 \) to the power 2 gives

\[
(2 \cdot 3)^2 = 2^2 \cdot 3^2 = 4 \cdot 9 = 36
\]

and checking directly gives \( 6^2 = 36 \), confirming the rule.

**Example 2: a variable and a number.** Raising \( 3x \) to the power 2 gives

\[
(3x)^2 = 3^2 x^2 = 9x^2
\]

so the exponent applies to both the coefficient 3 and the variable \( x \), which is a common step in simplifying algebraic expressions.

**Example 3: two variables.** Raising \( xy \) to the power 4 gives

\[
(xy)^4 = x^4 y^4
\]

showing that the exponent applies to each variable factor separately.

**Example 4: a coefficient and two variables.** Raising \( 2xy \) to the power 3 gives

\[
(2xy)^3 = 2^3 x^3 y^3 = 8x^3 y^3
\]

so every factor inside the parentheses receives the exponent 3, including the coefficient.

**Example 5: a negative factor.** Raising \( -4x \) to the power 2 gives

\[
(-4x)^2 = (-4)^2 x^2 = 16x^2
\]

and raising \( -4x \) to the power 3 gives

\[
(-4x)^3 = (-4)^3 x^3 = -64x^3
\]

showing that the sign of the factor is raised to the power along with the number, so an even power makes the result positive and an odd power keeps it negative.

**Example 6: a fractional factor.** Raising \( \frac{2}{3}x \) to the power 2 gives

\[
\left(\frac{2}{3}x\right)^2 = \left(\frac{2}{3}\right)^2 x^2 = \frac{4}{9}x^2
\]

so the exponent applies to the fraction as well as the variable, squaring both the numerator and the denominator.

**Example 7: a non-example with addition.** The expression \( (x + y)^2 \) is not covered by the product rule, since the inside is a sum rather than a product. Expanding gives

\[
(x + y)^2 = x^2 + 2xy + y^2
\]

which is not \( x^2 + y^2 \), showing that the exponent cannot be distributed over addition the way it is distributed over multiplication.

In every example the exponent outside the parentheses applies to each factor inside, whether the factors are numbers, variables, fractions, or negative values. The rule extends to any number of factors, and each factor is raised to the outside power separately. The sign of a negative factor follows the usual power rules, so an even exponent gives a positive result and an odd exponent gives a negative result. The rule fails for sums inside the parentheses, since \( (x + y)^n \) is not \( x^n + y^n \), which is why the parentheses must contain a product for the rule to apply. When these examples are compared, the pattern is clear: an exponent outside a product distributes to every factor in the product.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
