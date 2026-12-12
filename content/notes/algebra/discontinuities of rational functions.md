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



[task-instruction title="Task Instruction"]
Define discontinuities of rational functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A discontinuity of a rational function is a point where the graph is not connected, meaning the function is undefined there or the graph breaks, jumps, or has a hole. Rational functions have the form

\[
f(x) = \frac{P(x)}{Q(x)}
\]

where \( P \) and \( Q \) are polynomials, and discontinuities occur wherever the denominator \( Q(x) \) equals zero, since division by zero is undefined. There are two main types: a vertical asymptote, where the graph shoots off toward infinity and the break cannot be repaired, and a hole, where a single point is missing but the rest of the graph is continuous and the gap could be filled by redefining the function at that one point. The key is to factor the denominator and check whether the factor that makes it zero also appears in the numerator.

A simple example is the rational function

\[
f(x) = \frac{x - 2}{x^2 - 4}
\]

The denominator factors as \( (x - 2)(x + 2) \), so it equals zero at \( x = 2 \) and \( x = -2 \). The numerator also contains the factor \( x - 2 \), so at \( x = 2 \) the factor cancels, leaving

\[
f(x) = \frac{1}{x + 2} \quad \text{for} \quad x \neq 2
\]

which means \( x = 2 \) is a hole, a single missing point. At \( x = -2 \) the factor does not cancel, so the denominator is zero while the numerator is not, producing a vertical asymptote where the graph shoots off without bound.

The idea holds for any rational function once both the numerator and denominator are fully factored, with discontinuities located exactly at the zeros of the denominator. A factor that appears in the denominator but not the numerator produces a vertical asymptote, while a factor that appears in both produces a hole at that x-value, since the cancellation removes the division by zero but leaves the original function undefined there. A factor that appears more times in the denominator than in the numerator still produces a vertical asymptote, and repeated factors can change how the graph approaches the asymptote without changing its location. The function's domain excludes every zero of the denominator, whether the discontinuity is a hole or an asymptote, so the domain is all real numbers except those values. A rational function may have several discontinuities, and each must be checked separately by factoring and comparing the numerator and denominator. If the denominator has no real zeros, as with \( x^2 + 1 \), the function has no discontinuities and its graph is continuous everywhere. When these conditions are met, the factored form identifies each discontinuity as either a hole or a vertical asymptote and gives its exact location.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
