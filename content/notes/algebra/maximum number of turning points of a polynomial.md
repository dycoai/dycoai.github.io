+++
title = "Maximum Number of Turning Points of a Polynomial"
description = ""
date = 2026-11-29T04:52:12+08:00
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


[task-instruction title="Task Instruction - DeepSeek"]
definition of maximum number of turning points of a polynomial with concise explanation in one paragraph, multiple concrete examples with concise explanations in multiple paragraphs. Make sure the variables should be placed in prose, while the longer mathematical expressions should be placed in the center of individual lines, for readers without much college math background.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The maximum number of turning points of a polynomial is one less than its degree, meaning a polynomial of degree \( n \) can have at most \( n - 1 \) turning points, where a turning point is a place where the graph changes direction from increasing to decreasing or vice versa; this limit exists because each turning point corresponds to a change in the sign of the slope, and the slope of a polynomial of degree \( n \) is a polynomial of degree \( n - 1 \), which can change sign at most \( n - 1 \) times.

For example, consider the polynomial

\[
f(x) = x^3 - 3x
\]

which has degree 3, so it can have at most \( 3 - 1 = 2 \) turning points. Looking at its graph, it rises, then falls, then rises again, giving exactly one local maximum and one local minimum — two turning points — which matches the maximum allowed for a cubic.

A straight line such as

\[
f(x) = 2x + 5
\]

has degree 1, so it can have at most \( 1 - 1 = 0 \) turning points, and indeed a line never changes direction — it just keeps going up (or down) forever.

A parabola such as

\[
f(x) = x^2 - 4x + 3
\]

has degree 2, so it can have at most \( 2 - 1 = 1 \) turning point, and its graph shows exactly one — the vertex where it stops falling and starts rising.

A quartic such as

\[
f(x) = x^4 - 4x^2
\]

has degree 4, so it can have at most \( 4 - 1 = 3 \) turning points; this particular graph has three — two low points (local minima) with a high point (local maximum) between them — hitting the maximum exactly.

Not every polynomial reaches its maximum, however: the quartic

\[
f(x) = x^4 + x^2
\]

also has degree 4 and so may have up to 3 turning points, but its graph has just one — a single low point — showing that \( n - 1 \) is an upper limit, not a guarantee.
[/llm-response]




[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
