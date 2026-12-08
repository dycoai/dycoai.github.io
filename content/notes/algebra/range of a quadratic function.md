+++
title = "Range of a Quadratic Function"
description = ""
date = 2026-12-08T15:07:16+08:00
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
range of a quadratic function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The range of a quadratic function is the set of all output values \( y \) that the function can produce, and it depends on the vertex and on whether the parabola opens upward or downward. If the parabola opens upward, the vertex is the lowest point, so the range is all real numbers greater than or equal to the y-coordinate of the vertex, written as

\[
[k, \infty)
\]

If the parabola opens downward, the vertex is the highest point, so the range is all real numbers less than or equal to that y-coordinate, written as

\[
(-\infty, k]
\]

In both cases the value \( k \) is the y-coordinate of the vertex, which is the minimum or maximum output.

A simple example is the function \( y = x^2 - 6x + 5 \). First find the vertex: with \( a = 1 \) and \( b = -6 \), the x-coordinate is

\[
x = -\frac{-6}{2(1)} = 3
\]

Substituting \( x = 3 \) gives \( y = 9 - 18 + 5 = -4 \), so the vertex is \( (3, -4) \). Because \( a = 1 \) is positive, the parabola opens upward and \( -4 \) is the minimum output, so the range is \( [-4, \infty) \). Checking confirms this: \( x = 0 \) gives \( y = 5 \), \( x = 6 \) gives \( y = 5 \), and no input ever produces a value below \( -4 \).

The range rule holds for any quadratic function as long as \( a \neq 0 \); if \( a = 0 \), the function is linear and its range is all real numbers, not a half-line. The value of \( a \) determines which direction the half-line goes: \( a > 0 \) gives a minimum and a range of the form \( [k, \infty) \), while \( a < 0 \) gives a maximum and a range of the form \( (-\infty, k] \). The y-coordinate \( k \) may be positive, negative, or zero, and when \( k = 0 \) the range starts or ends exactly at zero. The range is the same regardless of which form the function is written in, since standard and vertex form describe the same parabola. If the domain is deliberately restricted, the range may shrink accordingly, but that limitation comes from the restriction, not from the quadratic function itself.
[/llm-response]




[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
