+++
title = "Vertical Asymptotes of Rational Functions"
description = ""
date = 2026-12-13T10:52:11-08:00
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
Define vertical asymptotes of rational functions, illustrate with a simple example, and state the conditions under which they occur.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A vertical asymptote of a rational function is a vertical line that the graph approaches more and more closely without ever touching, as the input gets near a value where the function is undefined. For a rational function

\[
f(x) = \frac{P(x)}{Q(x)}
\]

vertical asymptotes occur at the values of \( x \) that make the denominator \( Q(x) \) equal zero while the numerator \( P(x) \) does not, since the function then grows without bound or falls without bound on at least one side. The line is written as \( x = c \), where \( c \) is the value causing the denominator to vanish, and the graph splits into separate branches on either side of it.

A simple example is the rational function

\[
f(x) = \frac{1}{x - 3}
\]

The denominator equals zero at \( x = 3 \), and the numerator is 1, which is not zero there, so \( x = 3 \) is a vertical asymptote. As \( x \) approaches 3 from the right, the outputs grow without bound, and as \( x \) approaches 3 from the left, the outputs fall without bound, so the branches on the two sides go in opposite directions. By contrast, the function

\[
g(x) = \frac{x - 3}{x - 3}
\]

also has a zero denominator at \( x = 3 \), but the factor cancels, leaving \( g(x) = 1 \) for \( x \neq 3 \), so there is a hole at \( x = 3 \) rather than a vertical asymptote.

The rule holds for any rational function once both the numerator and denominator are fully factored and any common factors have been cancelled, since a factor that cancels produces a hole instead of an asymptote. A value that makes the simplified denominator zero while the numerator is nonzero produces a vertical asymptote, and the function's domain excludes that value because division by zero is undefined. The multiplicity of the factor in the simplified denominator controls the shape near the asymptote: an odd multiplicity sends the two branches in opposite directions, while an even multiplicity sends them in the same direction. A rational function may have several vertical asymptotes, one for each distinct zero of the simplified denominator, and each must be found separately. If the denominator has no real zeros, as with \( x^2 + 1 \), the function has no vertical asymptotes and its graph is continuous everywhere. When these conditions are met, each zero of the simplified denominator gives the exact location of a vertical asymptote, written as a line \( x = c \).
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
