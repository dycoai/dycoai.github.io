+++
title = "Minimum Values of Quadratic Functions"
description = ""
date = 2026-12-08T15:12:52+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "characteristics"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[task-instruction title="Task Instruction - DeepSeek"]
minimum values of quadratic functions with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The minimum value of a quadratic function is the lowest output the function can produce, and it occurs at the vertex when the parabola opens upward. A quadratic function \( y = ax^2 + bx + c \) opens upward exactly when \( a > 0 \), which means the vertex is the bottom of the parabola and its y-coordinate is the smallest value of \( y \). The minimum value is therefore the y-coordinate of the vertex, found by first computing

\[
x = -\frac{b}{2a}
\]

and then substituting that x-value back into the function. In vertex form \( y = a(x - h)^2 + k \), the minimum value is simply \( k \) when \( a > 0 \).

A simple example is the function \( y = 2x^2 - 8x + 3 \), where \( a = 2 \), \( b = -8 \), and \( c = 3 \). Because \( a = 2 \) is positive, the parabola opens upward and has a minimum. The x-coordinate of the vertex is

\[
x = -\frac{-8}{2(2)} = 2
\]

Substituting \( x = 2 \) gives \( y = 2(2)^2 - 8(2) + 3 = 8 - 16 + 3 = -5 \), so the minimum value is \( -5 \), occurring at \( x = 2 \). As a check, completing the square gives \( y = 2(x - 2)^2 - 5 \), where \( k = -5 \) confirms the minimum.

The minimum value exists only when \( a > 0 \); if \( a < 0 \), the parabola opens downward and the vertex is a maximum instead, so the function has no minimum because its outputs decrease without bound. If \( a = 0 \), the function is linear, and a non-constant line has no minimum either. The minimum value may be positive, negative, or zero, and it equals zero exactly when the vertex touches the x-axis. It is the same value regardless of which form the function is written in, since standard and vertex form describe the same parabola. The minimum is also the smallest value in the function's range, so the range takes the form

\[
[k, \infty)
\]

where \( k \) is that minimum value.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]




