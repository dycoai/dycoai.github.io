+++
title = "Removable Discontinuities of Rational Functions"
description = ""
date = 2026-12-13T13:47:30-08:00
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
Define removable discontinuities of rational functions, illustrate with a simple example, and state the conditions under which they occur.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A removable discontinuity of a rational function is a single missing point on an otherwise continuous graph, created when cancellation removes every denominator factor that vanishes at that input. For a rational function

\[
f(x) = \frac{P(x)}{Q(x)}
\]

a removable discontinuity occurs at a value \( x = c \) where both \( P(c) = 0 \) and \( Q(c) = 0 \), so the original function is undefined there, but the shared factor cancels and the simplified expression has a finite limit at \( c \). The gap is called removable because the function could be made continuous at that point by defining its value to equal that limit, filling in the single missing point. On the graph, a removable discontinuity appears as a hole rather than a break or an asymptote.

A simple example is the rational function

\[
f(x) = \frac{x^2 - 4}{x - 2}
\]

The numerator factors as \( (x - 2)(x + 2) \), so both the numerator and denominator are zero at \( x = 2 \). Cancelling the shared factor gives

\[
f(x) = x + 2 \quad \text{for} \quad x \neq 2
\]

so the graph is the line \( y = x + 2 \) with a single hole at \( x = 2 \), where the original function is undefined. The hole is at the point \( (2, 4) \), and defining \( f(2) = 4 \) would fill the gap and make the function continuous there. By contrast, the function

\[
g(x) = \frac{1}{x - 2}
\]

has a factor in the denominator only, so \( x = 2 \) is a vertical asymptote rather than a removable discontinuity.

To identify removable discontinuities, cancel all common factors of the numerator and denominator, while retaining the original domain restrictions. An excluded input is a removable discontinuity only if the simplified denominator is nonzero there. If the factor \(x - c\) occurs in the original denominator, its multiplicity in the numerator must be at least as large as its multiplicity in the denominator for a hole to occur at \(x = c\). If its denominator multiplicity is larger, a denominator factor remains after cancellation, producing a vertical asymptote rather than a hole. At a removable discontinuity, substitute \(c\) into the simplified expression to find the missing y-coordinate. If a numerator factor \(x - c\) remains, that coordinate is zero, so the hole lies on the x-axis; the original graph still excludes the point. Several excluded inputs may satisfy these conditions, producing several holes. Defining the function at each hole to equal the corresponding finite limit makes it continuous at those inputs.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
