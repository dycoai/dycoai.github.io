+++
title = "Reflecting a Quadratic Function Across the X-Axis"
description = ""
date = 2026-12-08T13:54:06+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
reflecting a quadratic function across the x-axis with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.

[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Reflecting a quadratic function across the x-axis means flipping the parabola over the horizontal axis so that every point at height \( y \) moves to height \( -y \). Algebraically, this is done by multiplying the entire function by \( -1 \), so \( y = f(x) \) becomes \( y = -f(x) \). In terms of the coefficients, the sign of \( a \) flips while the magnitude of \( a \) stays the same: an upward-opening parabola becomes downward-opening and vice versa. The vertex stays at the same x-coordinate but its y-coordinate changes sign, and the x-intercepts, if any, remain in place because points on the axis do not move.

A simple example is comparing \( y = x^2 - 4 \) with its reflection \( y = -(x^2 - 4) = -x^2 + 4 \). The original parabola opens upward with vertex \( (0, -4) \) and x-intercepts at \( x = -2 \) and \( x = 2 \). After reflecting, the new parabola opens downward with vertex \( (0, 4) \), while the x-intercepts stay at \( x = -2 \) and \( x = 2 \). Checking a point confirms the flip: the original passes through \( (1, -3) \), and the reflection passes through

\[
y = -(1)^2 + 4 = 3
\]

which is the point \( (1, 3) \), the mirror image across the x-axis.

The reflection rule holds for any quadratic function, provided that \( a \neq 0 \); if \( a = 0 \), the function is linear and reflecting it produces another line rather than a parabola. The value of \( a \) may be positive or negative before reflection, and the rule simply changes its sign while leaving its absolute value unchanged, so the width of the parabola is preserved. The reflection applies whether the function is written in standard form \( y = ax^2 + bx + c \) or vertex form \( y = a(x - h)^2 + k \); in both cases, negating the whole expression is equivalent to replacing \( a \) with \( -a \). Points on the x-axis are fixed, since their height is zero and negating zero changes nothing.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
