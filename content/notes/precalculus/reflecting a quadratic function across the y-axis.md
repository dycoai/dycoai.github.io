+++
title = "Reflecting a Quadratic Function Across the Y-Axis"
description = ""
date = 2026-12-08T14:08:14+08:00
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
reflecting a quadratic function across the y-axis with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]




[llm-response title="LLM Response - DeepSeek"]
Reflecting a quadratic function across the y-axis means flipping the parabola over the vertical axis so that every point at horizontal position \( x \) moves to position \( -x \). Algebraically, this is done by replacing every \( x \) in the function with \( -x \), so \( y = f(x) \) becomes \( y = f(-x) \). The vertex stays at the same height but its x-coordinate changes sign, and the y-intercept stays fixed because it lies on the axis of reflection. The parabola's width and direction of opening do not change, since only the horizontal orientation is mirrored.

A simple example is comparing \( y = (x - 3)^2 \) with its reflection \( y = (-x - 3)^2 \). The original parabola has vertex \( (3, 0) \). Replacing \( x \) with \( -x \) gives

\[
y = (-x - 3)^2 = (x + 3)^2
\]

so the reflected parabola has vertex \( (-3, 0) \), mirrored across the y-axis. Checking a point confirms the flip: the original passes through \( (4, 1) \), and the reflection passes through \( (-4, 1) \), since

\[
y = (-4 + 3)^2 = 1
\]

The y-intercept of the original is \( (0, 9) \), and the reflection also passes through \( (0, 9) \), because points on the y-axis do not move.

The reflection rule holds for any quadratic function, provided the expression is genuinely quadratic; in standard form \( y = ax^2 + bx + c \), replacing \( x \) with \( -x \) gives \( y = ax^2 - bx + c \), so the sign of \( b \) flips while \( a \) and \( c \) stay the same. If \( b = 0 \), the parabola is already symmetric about the y-axis and the reflection leaves it unchanged. The rule applies whether the parabola opens upward or downward, and it preserves the absolute value of \( a \), so the shape is unchanged. Reflecting twice returns the original function, since replacing \( x \) with \( -x \) twice gives back \( x \).
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
