+++
title = "Rational Functions"
description = ""
date = 2026-12-07T11:04:22+08:00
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





[task-instruction title="Task Instruction - DeepSeek"]
definition of rational functions with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
A rational function is a function formed by dividing one polynomial by another, written as

\[
f(x) = \frac{p(x)}{q(x)}
\]

where \( p(x) \) and \( q(x) \) are polynomials and \( q(x) \) is not the zero polynomial. In plain terms, it is a ratio of two polynomial expressions, much like a fraction but with variables in the numerator and denominator. The key feature is that the input \( x \) appears in the bottom as well as the top, so the function can become undefined wherever the denominator equals zero.

A simple example is

\[
f(x) = \frac{1}{x}
\]

Here the numerator is the constant \( 1 \) and the denominator is \( x \). This says the output is the reciprocal of the input: when \( x \) is large the output is small, and when \( x \) is close to zero the output becomes very large in size. The graph is undefined at \( x = 0 \), where the denominator is zero, and it has a vertical asymptote there — the curve approaches the vertical axis but never touches it. The horizontal axis is a horizontal asymptote, since the output approaches zero as the input grows large in either direction.

These functions hold under general conditions: the numerator \( p(x) \) and denominator \( q(x) \) can be any polynomials, and the function is defined for every real input except the values that make \( q(x) = 0 \). Those excluded values are found by solving \( q(x) = 0 \), and at each one the graph typically has a vertical asymptote or a hole. The degree of the numerator and the degree of the denominator together determine the long-run behavior: if the numerator's degree is lower, the horizontal asymptote is the line \( y = 0 \); if the degrees are equal, the horizontal asymptote is the ratio of the leading coefficients; and if the numerator's degree is higher, there is no horizontal asymptote (the graph may instead follow a slant or curved asymptote). In practice, rational functions model relationships involving rates, averages, and proportions, as long as inputs avoid the values where the denominator vanishes and the polynomials involved are fixed.
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
