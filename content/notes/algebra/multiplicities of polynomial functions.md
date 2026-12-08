+++
title = "Multiplicities of Polynomial Functions"
description = ""
date = 2026-12-09T03:56:37+08:00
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
definition of multiplicities of polynomial functions with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The multiplicity of a zero of a polynomial function is the number of times its corresponding factor appears in the fully factored form. If a polynomial factors as \( y = a(x - r)^m \cdots \), then the zero \( x = r \) has multiplicity \( m \), where \( m \) is a positive whole number. The multiplicity tells how the graph behaves at that x-intercept: an odd multiplicity means the graph crosses the axis there, while an even multiplicity means the graph touches the axis and turns around. A multiplicity of 1 is called simple, and larger multiplicities are called repeated.

A simple example is the polynomial \( y = (x - 2)^3(x + 1)^2 \). The factor \( (x - 2)^3 \) gives the zero \( x = 2 \) with multiplicity 3, which is odd, so the graph crosses the x-axis at \( (2, 0) \). The factor \( (x + 1)^2 \) gives the zero \( x = -1 \) with multiplicity 2, which is even, so the graph touches the axis at \( (-1, 0) \) and turns back without crossing. The total degree is

\[
3 + 2 = 5
\]

which matches the sum of the multiplicities, and the graph shows the flattening near \( x = 2 \) that comes from the higher odd power.

The definition holds for any zero of any polynomial function once the polynomial is fully factored over the real numbers, with each multiplicity being a positive whole number. The sum of all multiplicities equals the degree of the polynomial, counting complex zeros as well, which is why a degree-\( n \) polynomial has exactly \( n \) zeros when multiplicities are counted. Odd multiplicities produce crossing behavior and even multiplicities produce touching behavior, and higher multiplicities make the graph flatter near the intercept, with multiplicity 3 flattening more than multiplicity 1. A zero with multiplicity 1 crosses the axis at a nonzero angle, while higher odd multiplicities cross but with the curve momentarily leveling off. Multiplicities cannot be zero or negative, since a factor either appears or does not, and a factor raised to the power 0 would simply be 1 and contribute no zero. If a polynomial is not fully factored, the multiplicity of a zero may be hidden, so complete factorization is needed to read multiplicities correctly.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
