+++
title = "Rational Expressions"
description = ""
date = 2026-12-18T16:14:02-08:00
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
Understand what a rational expression is—a ratio of polynomials with a nonzero denominator—and how it behaves like an ordinary fraction, and explore this concept through examples that show how to identify its numerator and denominator, determine excluded values that make the denominator zero, and simplify by cancelling common factors while noting that excluded values remain excluded.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A rational expression is a fraction in which the numerator and the denominator are polynomials, with the denominator not equal to the zero polynomial. Its general mathematical form is

\[
\frac{P(x)}{Q(x)}
\]

where \( P(x) \) and \( Q(x) \) are polynomials and \( Q(x) \neq 0 \). The variable or variables appear in the numerator, the denominator, or both, and the expression is defined only for values that do not make the denominator zero. Rational expressions behave like ordinary fractions: they can be simplified by cancelling common factors, added and subtracted using a common denominator, and multiplied and divided using the usual fraction rules. They are called rational because they are ratios of polynomials, just as rational numbers are ratios of integers.

**Example 1: a rational expression with a linear denominator.** The expression

\[
\frac{x + 2}{x - 3}
\]

is a rational expression with numerator \( x + 2 \) and denominator \( x - 3 \), both polynomials. It is defined for every real value of \( x \) except \( x = 3 \), since substituting \( x = 3 \) makes the denominator zero, and it cannot be simplified further because the numerator and denominator share no common factor.

**Example 2: a rational expression that simplifies and has excluded values.** The expression

\[
\frac{x^2 - 9}{x^2 - 5x + 6}
\]

is a rational expression whose numerator factors as \( (x - 3)(x + 3) \) and whose denominator factors as \( (x - 2)(x - 3) \). The common factor \( x - 3 \) cancels, leaving the simplified form

\[
\frac{x^2 - 9}{x^2 - 5x + 6} = \frac{x + 3}{x - 2} \qquad \text{for} \quad x \neq 3
\]

The original expression is undefined at both \( x = 2 \) and \( x = 3 \), so both values are excluded from its domain, even though the simplified form is defined at \( x = 3 \). This shows that simplifying a rational expression never restores excluded values, which must still be noted from the original denominator.

In both examples the rational expression is a ratio of polynomials, and its domain excludes every value that makes the original denominator zero. Simplifying a rational expression means factoring the numerator and denominator and cancelling common factors, which changes the form but not the value wherever the expression is defined. Excluded values must be identified before cancelling, since a cancelled factor still corresponds to a value missing from the original domain. The same fraction rules apply as with ordinary fractions, including finding common denominators for addition and subtracting and multiplying by reciprocals for division. When these features are checked, any ratio of polynomials is identified as a rational expression, simplified correctly, and described with its proper domain.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
