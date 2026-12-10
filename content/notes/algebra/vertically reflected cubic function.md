+++
title = "Vertically Reflected Cubic Function"
description = ""
date = 2026-12-09T06:32:18+08:00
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





[task-instruction title="Task Instruction"]
definition of vertically reflected cubic function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response"]
A vertically reflected cubic function is a cubic function that has been flipped over the horizontal axis, turning its usual S-shaped curve upside down. If the original cubic is \( y = f(x) \), the vertically reflected version is \( y = -f(x) \), which negates every output. In terms of the standard cubic \( y = ax^3 + bx^2 + cx + d \), the reflection replaces \( a \), \( b \), \( c \), and \( d \) with their opposites, which is equivalent to changing the sign of the entire expression. The key effect is that every point \( (x, y) \) moves to \( (x, -y) \), so peaks become valleys and valleys become peaks, while x-intercepts stay fixed because negating zero changes nothing.

A simple example is comparing \( y = x^3 - 3x \) with its vertical reflection \( y = -(x^3 - 3x) = -x^3 + 3x \). The original cubic rises on the far right and falls on the far left, with a local peak at \( (-1, 2) \) and a local valley at \( (1, -2) \). After reflecting, the new function falls on the far right and rises on the far left, with the peak and valley swapped to \( (-1, -2) \) and \( (1, 2) \). Checking a point confirms the flip: the original passes through

\[
(2, 2) \quad \text{since} \quad 2^3 - 3(2) = 2
\]

while the reflection passes through \( (2, -2) \), the mirror image across the x-axis.

The definition holds for any cubic function, provided the expression is genuinely cubic with a nonzero \( x^3 \) coefficient; negating it keeps the degree 3, since the leading coefficient merely changes sign and stays nonzero. The reflection always changes the sign of every coefficient, so a positive leading coefficient becomes negative and vice versa, which reverses the end behavior: a cubic that rose on the right now falls on the right. Points on the x-axis are fixed, since their height is zero and negating zero leaves them unchanged, so the x-intercepts of the original and the reflection are identical. The reflection preserves the absolute value of every coefficient, so the steepness and overall shape are unchanged, only the vertical orientation is flipped. Reflecting twice returns the original function, since negating twice gives back the original expression. The rule applies whether the cubic is written in standard form or another form, as long as the entire expression is negated.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
