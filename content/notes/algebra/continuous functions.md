+++
title = "Continuous Functions"
description = ""
date = 2026-12-09T03:07:33+08:00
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
definition of continuous functions with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
A continuous function is a function whose graph can be drawn without lifting the pen, meaning it has no holes, jumps, or breaks anywhere in its domain. Informally, small changes in the input produce small changes in the output, so the graph flows smoothly from left to right. Formally, a function \( f \) is continuous at a point \( x = c \) if three things hold: the function is defined at \( c \), the limit of \( f(x) \) as \( x \) approaches \( c \) exists, and that limit equals the function's value, written as

\[
\lim_{x \to c} f(x) = f(c)
\]

A function is called continuous overall if it is continuous at every point in its domain.

A simple example is the polynomial function \( y = x^2 - 3x + 2 \), which is continuous everywhere. At \( x = 2 \), the function value is \( f(2) = 4 - 6 + 2 = 0 \), and as \( x \) approaches 2 from either side the outputs approach 0 as well, so the limit equals the value. The graph is an unbroken parabola with no holes or jumps. By contrast, the function

\[
y = \frac{1}{x}
\]

is not continuous at \( x = 0 \), because it is not defined there and its graph splits into two separate branches with a vertical asymptote between them.

The definition holds for any function at any point where the function is defined and the three conditions are met; if the function is undefined at a point, or if the left and right approaches disagree, or if the limit differs from the function's value, the function is not continuous there. All polynomial functions, including every quadratic function, are continuous for all real numbers, since they involve only addition, subtraction, and multiplication, which never create breaks. Rational functions are continuous wherever their denominators are nonzero, but they fail to be continuous where the denominator equals zero. A function can be continuous on part of its domain and discontinuous elsewhere, so continuity is often described relative to an interval rather than the whole domain. Continuous functions have useful properties, such as the intermediate value property, which guarantees that a continuous function on a closed interval takes every value between its endpoint outputs.
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
