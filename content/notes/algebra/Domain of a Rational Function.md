+++
title = "Domain of a Rational Function"
description = ""
date = 2026-12-13T14:35:17+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Define the domain of a rational function simply, then give several worked examples of increasing difficulty for readers with little college algebra background.
[/learning-task]



The domain of a rational function is the set of all input values for which the function is defined, which for a rational function

\[
f(x) = \frac{P(x)}{Q(x)}
\]

means all real numbers except those that make the denominator \( Q(x) \) equal zero. Since division by zero is undefined, each zero of the denominator is excluded from the domain, whether it turns out to be a vertical asymptote or a removable discontinuity. Finding the domain therefore amounts to solving the equation \( Q(x) = 0 \) and removing those values from the real numbers.

**Example 1 (easy): \( f(x) = \frac{1}{x - 3} \).** The denominator is zero when \( x - 3 = 0 \), so \( x = 3 \) is excluded. The domain is all real numbers except 3, written as

\[
(-\infty, 3) \cup (3, \infty)
\]

**Example 2 (easy): \( f(x) = \frac{x + 1}{x^2 - 4} \).** The denominator factors as \( (x - 2)(x + 2) \), so it is zero at \( x = 2 \) and \( x = -2 \). Both values are excluded, and the domain is

\[
(-\infty, -2) \cup (-2, 2) \cup (2, \infty)
\]

**Example 3 (medium): \( f(x) = \frac{x^2 - 9}{x^2 - 5x + 6} \).** The denominator factors as \( (x - 2)(x - 3) \), so \( x = 2 \) and \( x = 3 \) make it zero and are excluded. The numerator also factors as \( (x - 3)(x + 3) \), so the factor \( x - 3 \) cancels, leaving a hole at \( x = 3 \) rather than an asymptote, but \( x = 3 \) is still excluded from the domain because the original expression is undefined there. The domain is

\[
(-\infty, 2) \cup (2, 3) \cup (3, \infty)
\]

**Example 4 (medium): \( f(x) = \frac{5x}{x^2 + 1} \).** The denominator \( x^2 + 1 \) is never zero for real numbers, since \( x^2 \) is never negative. There are no excluded values, so the domain is all real numbers, written as

\[
(-\infty, \infty)
\]

**Example 5 (harder): \( f(x) = \frac{2x + 1}{x^3 - 4x} \).** The denominator factors as \( x(x^2 - 4) = x(x - 2)(x + 2) \), so it is zero at \( x = 0 \), \( x = 2 \), and \( x = -2 \). The numerator is not zero at any of these values, so each produces a vertical asymptote, and all three are excluded. The domain is

\[
(-\infty, -2) \cup (-2, 0) \cup (0, 2) \cup (2, \infty)
\]

**Example 6 (harder): \( f(x) = \frac{x^3 - 1}{x^4 - 5x^2 + 4} \).** The denominator can be treated as a quadratic in \( x^2 \), factoring as \( (x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2) \), so it is zero at \( x = 1 \), \( x = -1 \), \( x = 2 \), and \( x = -2 \). The numerator factors as \( (x - 1)(x^2 + x + 1) \), so the factor \( x - 1 \) cancels and leaves a hole at \( x = 1 \), but \( x = 1 \) is still excluded. All four values are removed, giving the domain

\[
(-\infty, -2) \cup (-2, -1) \cup (-1, 1) \cup (1, 2) \cup (2, \infty)
\]

In every case the procedure is the same: factor the denominator, solve for its zeros, and exclude each one from the real numbers. A cancelled common factor still excludes its value from the domain, since the original function is undefined there, even though the simplified expression is defined. When the denominator has no real zeros, the domain is all real numbers, and when the denominator has repeated zeros, each distinct value is excluded only once in the domain description.


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
