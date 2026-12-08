+++
title = "Local and Global Extrema of a Function"
description = ""
date = 2026-12-09T06:49:25+08:00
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
definition of local and global extrema of a function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Local and global extrema are the high and low points of a function's graph, distinguished by how wide a region they cover. A local maximum is a point that is higher than all nearby points, and a local minimum is lower than all nearby points; these are the peaks and valleys you see when zooming in. A global maximum is the single highest output of the function over its entire domain, and a global minimum is the single lowest output over the entire domain. Every global extremum is also a local extremum, but a local extremum need not be global, because a function can have several peaks and valleys while only one of them is the overall highest or lowest.

A simple example is the polynomial \( y = x^3 - 3x \), whose graph rises and falls as you move left to right. It has a local maximum at \( (-1, 2) \) and a local minimum at \( (1, -2) \), found by setting the derivative

\[
y' = 3x^2 - 3 = 0 \quad \Rightarrow \quad x = \pm 1
\]

Neither of these is global, however: as \( x \to \infty \) the outputs increase without bound and as \( x \to -\infty \) they decrease without bound, so the function has no global maximum and no global minimum at all. By contrast, the parabola \( y = x^2 \) has a local minimum at \( (0, 0) \) that is also the global minimum, since no output is ever lower, and it has no maximum of either kind.

The definitions hold for any function, with a local extremum requiring only that the point be highest or lowest compared with nearby points on some small interval, while a global extremum requires being highest or lowest over the entire domain. A point can qualify as a local extremum only if the function is defined there, and for polynomials the candidates are found where the derivative equals zero, though a zero derivative does not guarantee an extremum, as \( y = x^3 \) shows at the origin, where the graph flattens but never turns. A global maximum or minimum may occur at a local extremum or at an endpoint if the domain is restricted, so on a closed interval the endpoints must always be checked. A function may have no global extrema, exactly one, or several tied for the same extreme output, and polynomials of odd degree always lack at least one of the two global extrema because their ends run off in opposite directions. Even-degree polynomials with a positive leading coefficient always have a global minimum but no global maximum, and with a negative leading coefficient they have a global maximum but no global minimum. A local extremum can never be higher than a global maximum or lower than a global minimum, since the global one is by definition the most extreme output anywhere.
[/llm-response]




[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
