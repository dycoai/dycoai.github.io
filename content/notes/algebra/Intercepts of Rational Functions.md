+++
title = "Intercepts of Rational Functions"
description = ""
date = 2026-12-12T13:58:53+08:00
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






[task-instruction title="Task Instruction"]
Define intercepts of rational functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]

[llm-response title="LLM Response - DeepSeek"]
The intercepts of a rational function are the points where its graph crosses the horizontal axis and the vertical axis: the \(x\)-intercepts are the inputs that make the function's value zero, and the \(y\)-intercept is the output when the input is zero. For a rational function written as one polynomial divided by another, an \(x\)-intercept occurs where the numerator equals zero while the denominator does not, since a fraction is zero exactly when its top is zero. The \(y\)-intercept is found by substituting \(x = 0\), which simply evaluates the constant terms of the numerator and denominator, provided the denominator is not zero there.

A simple example makes this concrete. Consider

\[
f(x) = \frac{x^2 - 4}{x - 3}
\]

To find the \(x\)-intercepts, set the numerator equal to zero:

\[
x^2 - 4 = 0 \ \Rightarrow \ x = 2 \ \text{or} \ x = -2
\]

Check that neither value makes the denominator zero: at \(x = 2\) the denominator is \(-1\), and at \(x = -2\) it is \(-5\), so both are genuine intercepts. The graph crosses the horizontal axis at \((2, 0)\) and \((-2, 0)\). To find the \(y\)-intercept, substitute \(x = 0\):

\[
f(0) = \frac{0 - 4}{0 - 3} = \frac{-4}{-3} = \frac{4}{3}
\]

So the graph crosses the vertical axis at \(\left(0, \tfrac{4}{3}\right)\). Now compare a case where a numerator zero is not an intercept. Consider

\[
g(x) = \frac{x^2 - 4}{x - 2}
\]

Setting the numerator to zero again suggests \(x = 2\) and \(x = -2\), but at \(x = 2\) the denominator is also zero, so that value is excluded from the domain and produces a hole rather than an intercept. After canceling, \(g(x) = x + 2\) for \(x \neq 2\), leaving only \((-2, 0)\) as a true \(x\)-intercept, while the \(y\)-intercept is \(g(0) = 2\).

These intercepts follow clear conditions. The function must be a rational function with its numerator and denominator factored, since canceling shared factors determines which numerator zeros survive as actual intercepts; a factor that appears in both top and bottom cancels and leaves a hole at that input rather than a crossing. An \(x\)-intercept requires the numerator to be zero while the denominator is nonzero at that same input, so every candidate from the numerator must be checked against the denominator before being accepted. The \(y\)-intercept requires the denominator to be nonzero at \(x = 0\); if the denominator is zero there, the graph has a vertical asymptote or hole on the vertical axis and no \(y\)-intercept exists. A rational function can have several \(x\)-intercepts, at most one per distinct surviving numerator factor, but it can have at most one \(y\)-intercept, since a function assigns only one output to the input zero. Finally, the degree of the numerator limits how many \(x\)-intercepts are possible, though some may be repeated or complex and therefore not visible as crossings on the graph.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
