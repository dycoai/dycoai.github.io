+++
title = "Graphs of Rational Functions"
description = ""
date = 2026-12-12T14:06:34+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "graph"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction"]
Define graphs of rational functions with concise explanations of their general characteristics in the first paragraph. Explain their essential components concisely in the second paragraph, and describe common shapes of rational function graphs with concise explanations in the third paragraph. Place individual mathematical variables within the prose and center longer mathematical expressions or calculation steps on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The graph of a rational function—one polynomial divided by another—is a curve that is continuous everywhere its denominator is nonzero, but that can break into separate branches wherever the denominator equals zero. Unlike polynomials, whose graphs are unbroken curves stretching across all inputs, rational function graphs are defined only on the parts of the horizontal axis where the bottom is not zero, so their domains often have gaps. The curves typically split into pieces separated by vertical lines the graph never touches, and at the far left and right the graph settles toward a horizontal or slanted line rather than growing without bound.

The essential components of a rational function graph are the asymptotes, the intercepts, and the holes. A vertical asymptote is a line \(x = c\) where the denominator is zero and no factor cancels, and the graph shoots toward \(+\infty\) or \(-\infty\) on either side of it; a horizontal asymptote is a line \(y = L\) that the graph approaches for large inputs, found by comparing the degrees of the numerator and denominator; and a slant asymptote is a slanted line the graph approaches when the numerator's degree is exactly one more than the denominator's. The \(x\)-intercepts come from zeros of the numerator that do not also zero the denominator, while the \(y\)-intercept comes from substituting \(x = 0\), and a hole appears at any input where a factor cancels from both top and bottom, leaving a single missing point rather than an asymptote. For example, the vertical asymptote satisfies

\[
\text{denominator} = 0
\]

while the horizontal asymptote is read from the leading terms, and the intercepts satisfy

\[
\text{numerator} = 0 \quad \text{and} \quad x = 0
\]

respectively.

Common shapes follow from these components. The simplest case, \(y = \frac{1}{x}\), has a vertical asymptote at \(x = 0\) and a horizontal asymptote at \(y = 0\), producing two branches in opposite corners that mirror each other. When the denominator has a repeated factor, as in \(y = \frac{1}{x^2}\), both branches rise on the same side of the vertical asymptote, giving a shape that looks like it bounces off the line instead of flipping through it. When the numerator's degree exceeds the denominator's by one, the graph follows a slanted line at the far ends while still breaking at the vertical asymptotes, as with \(y = \frac{x^2 + 1}{x}\). When numerator and denominator share a factor, the graph is an otherwise ordinary curve with a single point removed—a hole—rather than a full asymptote. Across all these cases, the graph never crosses a vertical asymptote, may cross a horizontal or slant asymptote at finite points, and always approaches its far-end line more and more closely without settling exactly onto it.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
