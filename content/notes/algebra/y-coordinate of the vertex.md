+++
title = "Y-Coordinate of the Vertex"
description = ""
date = 2026-12-08T14:58:03+08:00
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
y-coordinate of the vertex with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The y-coordinate of the vertex of a quadratic function is the vertical position of the parabola's highest or lowest point, and it equals the minimum or maximum output of the function. In vertex form \( y = a(x - h)^2 + k \), the y-coordinate of the vertex is simply \( k \), read directly from the expression. In standard form \( y = ax^2 + bx + c \), it is found by first computing the x-coordinate with

\[
x = -\frac{b}{2a}
\]

and then substituting that value back into the function to get the output. The sign of \( a \) tells whether this y-value is a minimum (when \( a > 0 \)) or a maximum (when \( a < 0 \)).

A simple example is the function \( y = x^2 - 4x + 1 \), which is in standard form with \( a = 1 \), \( b = -4 \), and \( c = 1 \). First find the x-coordinate:

\[
x = -\frac{-4}{2(1)} = 2
\]

Then substitute \( x = 2 \) back into the function:

\[
y = 2^2 - 4(2) + 1 = 4 - 8 + 1 = -3
\]

So the y-coordinate of the vertex is \( -3 \), and the vertex is \( (2, -3) \). As a check, completing the square gives \( y = (x - 2)^2 - 3 \), where \( k = -3 \) matches. Because \( a = 1 \) is positive, this y-value is the minimum output of the function.

The rule holds for any quadratic function as long as \( a \neq 0 \); if \( a = 0 \), the function is linear, has no turning point, and therefore no vertex. The y-coordinate may be positive, negative, or zero, and it is zero exactly when the vertex lies on the x-axis, meaning the parabola touches the axis at one point. It is always the same value regardless of which form the function is written in, since standard and vertex form describe the same parabola. When the parabola opens upward the y-coordinate is the smallest output, and when it opens downward it is the largest output, so it also defines one endpoint of the function's range.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]



