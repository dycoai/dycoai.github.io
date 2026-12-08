+++
title = "Horizontal Shift of a Parabola"
description = ""
date = 2026-12-08T13:26:21+08:00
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
horizontal sift of a parabola with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A horizontal shift of a parabola is a left or right movement of the entire graph along the x-axis, with no change to its shape or vertical position. In vertex form \( y = a(x - h)^2 + k \), the value \( h \) controls this shift: the vertex sits at \( (h, k) \), so the parabola moves right by \( h \) units when \( h \) is positive and left by the absolute value of \( h \) when \( h \) is negative. A useful way to remember the direction is that the sign inside the parentheses is opposite to the direction of the shift, so \( (x - 5)^2 \) shifts right 5 while \( (x + 5)^2 \) shifts left 5. The stretch factor \( a \) and the vertical position \( k \) are unaffected by the horizontal shift.

A simple example is comparing \( y = x^2 \) with \( y = (x - 3)^2 \). The basic parabola \( y = x^2 \) has its vertex at \( (0, 0) \). In \( y = (x - 3)^2 \), the value \( h = 3 \), so the vertex moves to \( (3, 0) \) and every point shifts right by 3 units. To confirm, the point \( (0, 0) \) on the basic parabola becomes

\[
y = (0 - 3)^2 = 9 \quad \text{at} \quad x = 0
\]

which corresponds to the point \( (0, 9) \), exactly 3 units left of the new vertex \( (3, 0) \), just as \( (0, 0) \) was 3 units left of \( (3, 0) \)'s counterpart in the original graph. The shape is identical; only the position changed.

The horizontal shift rule holds for any quadratic function written in vertex form, provided that \( a \neq 0 \); if \( a = 0 \), the squared term vanishes and the graph is a line, not a parabola. The value \( h \) may be positive, negative, or zero, and \( h = 0 \) means no horizontal shift at all, leaving the vertex on the y-axis. The shift is always measured from the basic position where the vertex would sit before shifting, and it applies equally whether the parabola opens upward or downward. In standard form \( y = ax^2 + bx + c \), the horizontal shift is not visible directly but can be found from the vertex formula

\[
h = -\frac{b}{2a}
\]

so the same rule holds once the function is rewritten in vertex form.
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
