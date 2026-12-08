+++
title = "Axis of Symmetry of a Parabola"
description = ""
date = 2026-12-07T13:44:11+08:00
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
definition of axis of symmetry of a parabola with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The axis of symmetry of a parabola is the vertical line that divides the parabola into two mirror-image halves. Every parabola has exactly one such line, and it passes through the vertex, the highest or lowest point of the curve. For a quadratic function written in general form \( f(x) = ax^{2} + bx + c \), the axis of symmetry is the vertical line

\[
x = -\frac{b}{2a}
\]

In words, you take the coefficient \( b \), change its sign, and divide by twice the coefficient \( a \). Reflecting the parabola across this line maps the curve onto itself.

A simple example is

\[
f(x) = x^{2} - 4x + 3
\]

Here \( a = 1 \) and \( b = -4 \), so the axis of symmetry is

\[
x = -\frac{-4}{2(1)} = 2
\]

The vertical line \( x = 2 \) splits the parabola into two matching halves, and the vertex lies on it. Since the zeros are at \( x = 1 \) and \( x = 3 \), the axis sits exactly halfway between them at \( x = 2 \), where the vertex is \( (2, -1) \). Points on one side mirror points on the other: for instance, \( f(1) = 0 \) and \( f(3) = 0 \), and \( f(0) = 3 \) mirrors \( f(4) = 3 \).

The axis of symmetry holds for every parabola described by a quadratic function, provided \( a \neq 0 \); if \( a \) were zero the graph would be a straight line, not a parabola, and the formula would involve division by zero. The axis is always a vertical line because the parabola opens upward or downward, never sideways, and it always passes through the vertex, so finding the axis is the standard first step to locating the vertex. The formula \( x = -\tfrac{b}{2a} \) applies whenever the quadratic is written in general form \( f(x) = ax^{2} + bx + c \); if the function is given in vertex form \( f(x) = a(x - h)^{2} + k \), the axis is simply the line \( x = h \), read directly from the expression.
[/llm-response]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
