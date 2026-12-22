+++
title = "Horizontal Asymptotes of Rational Functions"
description = ""
date = 2026-12-13T11:02:33-08:00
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
Define horizontal asymptotes of rational functions, illustrate with a simple example, and state the conditions under which they occur.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A horizontal asymptote of a rational function is a horizontal line \(y = L\) that the graph approaches ever more closely as the input grows very large in either the positive or negative direction, describing the function's long-run behavior rather than any point it actually reaches. It arises from comparing the degrees of the numerator and denominator: the leading terms dominate for large inputs, so their ratio determines the limiting height. The graph may cross a horizontal asymptote at finite points, unlike a vertical asymptote, and the line describes only where the curve settles at the far left and far right.

A simple example makes this concrete. Consider

\[
f(x) = \frac{3x^2 + 5x - 1}{2x^2 - 7}
\]

The numerator and denominator both have degree 2, so the horizontal asymptote is the ratio of the leading coefficients:

\[
y = \frac{3}{2}
\]

Checking a large input confirms the trend. At \(x = 1000\), the function equals

\[
\frac{3{,}000{,}000 + 5000 - 1}{2{,}000{,}000 - 7} \approx \frac{3{,}005{,}000}{1{,}999{,}993} \approx 1.5025
\]

which is very close to \(1.5\), and at \(x = -1000\) the value is again close to \(1.5\), so the graph flattens toward the line \(y = \tfrac{3}{2}\) in both directions. Now compare a case where the degrees differ. For

\[
g(x) = \frac{4x + 1}{x^2 - 9}
\]

the numerator has degree 1 and the denominator has degree 2, so the denominator grows faster and the outputs shrink toward zero:

\[
g(x) \to 0 \ \text{as} \ x \to \pm\infty
\]

giving the horizontal asymptote \(y = 0\).

These asymptotes follow clear conditions. The function must be a rational function with its numerator and denominator written in standard form, since the degrees are read from the highest powers present. When the numerator's degree is less than the denominator's, the horizontal asymptote is \(y = 0\). When the two degrees are equal, the asymptote is the ratio of the leading coefficients, as in the first example. When the numerator's degree is exactly one more than the denominator's, there is no horizontal asymptote but a slant asymptote instead, and when the numerator's degree exceeds the denominator's by two or more, the graph grows without bound and has no horizontal or slant asymptote. Any shared factors should be canceled before comparing degrees, since canceling can lower the effective degrees and change the asymptote. The asymptote describes behavior only as \(x \to \pm\infty\) and says nothing about the graph near the origin or near vertical asymptotes, and the graph may cross the horizontal line at finite inputs even though it approaches it at the far ends. Finally, a rational function has at most one horizontal asymptote, since the leading-term ratio is a single fixed value, and the same line governs both the positive and negative directions.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
