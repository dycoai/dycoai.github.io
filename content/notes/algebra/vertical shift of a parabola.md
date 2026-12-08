+++
title = "Vertical Shift of a Parabola"
description = ""
date = 2026-12-08T13:37:39+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[task-instruction title="Task Instruction - DeepSeek"]
vertical shift of a parabola with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A vertical shift of a parabola is an up or down movement of the entire graph along the y-axis, with no change to its shape or horizontal position. In vertex form \( y = a(x - h)^2 + k \), the value \( k \) controls this shift: the vertex sits at \( (h, k) \), so the parabola moves up by \( k \) units when \( k \) is positive and down by the absolute value of \( k \) when \( k \) is negative. Unlike the horizontal shift, the sign of \( k \) matches the direction of the movement, so \( +4 \) shifts up 4 and \( -4 \) shifts down 4. The stretch factor \( a \) and the horizontal position \( h \) are unaffected by the vertical shift.

A simple example is comparing \( y = x^2 \) with \( y = x^2 + 4 \). The basic parabola \( y = x^2 \) has its vertex at \( (0, 0) \). In \( y = x^2 + 4 \), the value \( k = 4 \), so the vertex moves to \( (0, 4) \) and every point shifts up by 4 units. To confirm, the point \( (2, 4) \) on the basic parabola becomes

\[
y = 2^2 + 4 = 8
\]

at \( x = 2 \), which is exactly 4 units higher than before. The shape is identical; only the vertical position changed.

The vertical shift rule holds for any quadratic function written in vertex form, provided that \( a \neq 0 \); if \( a = 0 \), the squared term vanishes and the graph is a line, not a parabola. The value \( k \) may be positive, negative, or zero, and \( k = 0 \) means no vertical shift at all, leaving the vertex on the x-axis. The shift is always measured from the basic position where the vertex would sit before shifting, and it applies equally whether the parabola opens upward or downward. In standard form \( y = ax^2 + bx + c \), the vertical shift relative to \( y = ax^2 + bx \) is simply the constant \( c \), since adding \( c \) raises or lowers every output by that amount.
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
