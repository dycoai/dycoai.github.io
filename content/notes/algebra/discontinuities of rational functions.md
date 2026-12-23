+++
title = "Discontinuities of Rational Functions"
description = ""
date = 2026-12-12T12:55:21+08:00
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
Understand what discontinuities of a rational function are—values of \( x \) where the graph is broken, located at the real zeros of the original denominator—and how to distinguish a hole (removable discontinuity), which occurs when a factor making the denominator zero also appears in the numerator and cancels, from a vertical asymptote, which occurs when the denominator is zero but the numerator is not or the factor remains after cancelling—as shown through worked examples that identify and classify each discontinuity while noting that every zero of the original denominator stays excluded from the domain.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A discontinuity of a rational function is a value of \(x\) where the graph is not connected, and for a rational function written as \(P(x)/Q(x)\) these occur at the real zeros of the original denominator \(Q(x)\), where the function is undefined. There are two main types: a hole, or removable discontinuity, occurs when a factor that makes the denominator zero also appears in the numerator and cancels, leaving a single missing point that could be filled in by redefining the function; a vertical asymptote occurs when the denominator is zero but the numerator is not, or when the factor appears more times in the denominator than in the numerator, so the graph grows or falls without bound near that value and the break cannot be repaired. The original denominator determines where the discontinuities are, and every zero of the original denominator is excluded from the domain whether it becomes a hole or an asymptote, while cancelling common factors reduces the multiplicity of a discontinuity and can turn an asymptote into a hole but never restores the excluded value.

**Example 1: a hole and a vertical asymptote in the same rational function.** Identify the discontinuities of

\[
f(x) = \frac{x - 2}{x^2 - 4}
\]

Step 1 — Find the real zeros of the original denominator. Factor the denominator:

\[
x^2 - 4 = (x - 2)(x + 2)
\]

so the original denominator is zero at \(x = 2\) and \(x = -2\), and both values are excluded from the domain.

Step 2 — Factor the numerator and compare with the denominator. The numerator is \(x - 2\), which shares the factor \(x - 2\) with the denominator.

Step 3 — Cancel the common factor and simplify:

\[
f(x) = \frac{x - 2}{(x - 2)(x + 2)} = \frac{1}{x + 2} \qquad \text{for } x \ne 2
\]

Step 4 — Identify the type of each discontinuity. At \(x = 2\) the factor cancels, so the simplified expression has a finite value there, \(1/(2 + 2) = 1/4\), but the original function is undefined at \(x = 2\), so \(x = 2\) is a hole at the point \((2, 1/4)\). At \(x = -2\) the factor does not cancel, so the denominator is zero while the numerator is not, producing a vertical asymptote at \(x = -2\).

Step 5 — State the conclusion. The function has a removable discontinuity, or hole, at \(x = 2\) and a vertical asymptote at \(x = -2\), and both values are excluded from the domain even though only the asymptote remains in the simplified expression.

**Example 2: a repeated factor in the denominator and a hole with a remaining zero.** Identify the discontinuities of

\[
g(x) = \frac{x^2 - 9}{x^3 - 3x^2}
\]

Step 1 — Find the real zeros of the original denominator. Factor the denominator:

\[
x^3 - 3x^2 = x^2(x - 3)
\]

so the original denominator is zero at \(x = 0\) with multiplicity 2 and at \(x = 3\) with multiplicity 1, and both values are excluded from the domain.

Step 2 — Factor the numerator and compare with the denominator. The numerator factors as

\[
x^2 - 9 = (x - 3)(x + 3)
\]

so the factor \(x - 3\) appears once in both numerator and denominator, while the factor \(x^2\) appears only in the denominator.

Step 3 — Cancel the common factor and simplify:

\[
g(x) = \frac{(x - 3)(x + 3)}{x^2(x - 3)} = \frac{x + 3}{x^2} \qquad \text{for } x \ne 3
\]

Step 4 — Identify the type of each discontinuity. At \(x = 3\) the factor cancels, so the simplified expression has the finite value \((3 + 3)/3^2 = 6/9 = 2/3\), but the original function is undefined at \(x = 3\), so \(x = 3\) is a hole at \((3, 2/3)\). At \(x = 0\) the factor \(x^2\) does not cancel and the numerator is nonzero there, so the graph grows without bound and \(x = 0\) is a vertical asymptote, with the even multiplicity of the factor causing the branches on both sides to go in the same direction.

Step 5 — State the conclusion. The function has a hole at \(x = 3\) and a vertical asymptote at \(x = 0\), and both values are excluded from the domain, while the simplified expression retains only the vertical asymptote at \(x = 0\) and the zero at \(x = -3\) from the factor \(x + 3\).

In both examples the discontinuities are located by finding the real zeros of the original denominator, and each zero is classified by whether the corresponding factor cancels with the numerator. A factor that appears in both numerator and denominator produces a hole at the value where it vanishes, with the hole's y-coordinate found by substituting into the simplified expression, while a factor that remains only in the denominator produces a vertical asymptote. The multiplicity of a factor in the simplified denominator affects the shape near the asymptote, with odd multiplicity sending the branches in opposite directions and even multiplicity sending them in the same direction. Every zero of the original denominator is excluded from the domain, and cancelling never restores an excluded value. When these steps are followed, the discontinuities of a rational function are identified and classified accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
