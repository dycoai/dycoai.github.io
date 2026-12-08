+++
title = "Finding the Vertex of a Quadratic Function"
description = ""
date = 2026-12-08T14:17:20+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
finding the vertex of a quadratic function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
The vertex of a quadratic function is the highest or lowest point on its parabola, and it can be found directly from either common form. In vertex form \( y = a(x - h)^2 + k \), the vertex is simply the point \( (h, k) \), which is why this form is so convenient. In standard form \( y = ax^2 + bx + c \), the x-coordinate of the vertex is found with the formula

\[
x = -\frac{b}{2a}
\]

and then the y-coordinate is found by substituting that x-value back into the function. The vertex is a minimum when the parabola opens upward and a maximum when it opens downward.

A simple example is the function \( y = x^2 - 6x + 5 \), which is in standard form with \( a = 1 \), \( b = -6 \), and \( c = 5 \). Using the formula gives

\[
x = -\frac{-6}{2(1)} = 3
\]

Substituting \( x = 3 \) back in gives \( y = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4 \), so the vertex is \( (3, -4) \). As a check, rewriting the same function in vertex form by completing the square gives

\[
y = (x - 3)^2 - 4
\]

which confirms the vertex \( (3, -4) \) directly. Because \( a = 1 \) is positive, this vertex is the lowest point on the parabola.

The vertex formula holds for any quadratic function as long as \( a \neq 0 \); if \( a = 0 \), the function is linear and has no vertex in the parabolic sense. The formula works whether \( b \) and \( c \) are positive, negative, or zero, and it gives the same vertex regardless of which form the function is written in. The vertex always lies on the axis of symmetry, the vertical line

\[
x = -\frac{b}{2a}
\]

so the parabola is a mirror image on either side of that line. When the function is already in vertex form, no formula is needed, since \( h \) and \( k \) are read directly from the expression.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
