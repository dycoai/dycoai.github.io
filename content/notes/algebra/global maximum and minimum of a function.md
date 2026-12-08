+++
title = "Global Maximum and Minimum of a Function"
description = ""
date = 2026-12-09T06:56:19+08:00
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
definition of global maximum and minimum of a function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
The global maximum of a function is its single highest output over the entire domain, and the global minimum is its single lowest output over the entire domain. Together they are called the global extrema, and they describe the absolute highest and lowest values the function can produce. A value \( M \) is the global maximum if \( f(x) \leq M \) for every input in the domain, and a value \( m \) is the global minimum if

\[
f(x) \geq m
\]

for every input in the domain. Unlike local extrema, which compare a point only with its nearby neighbors, global extrema compare a point with every other point on the graph, so there is at most one global maximum value and at most one global minimum value, though several different inputs may achieve the same extreme output.

A simple example is the parabola \( y = x^2 - 4 \). Its lowest output occurs at the vertex \( (0, -4) \), and no input produces a smaller value, so the global minimum is \( -4 \) at \( x = 0 \). The function has no global maximum, because as \( x \) grows large in either direction the outputs climb without bound, so no finite number is ever the highest. By contrast, the downward parabola

\[
y = -x^2 + 4
\]

has a global maximum of 4 at \( x = 0 \) and no global minimum, since its outputs fall without bound.

The definitions hold for any function, with the global maximum requiring that no output exceed \( M \) and the global minimum requiring that no output fall below \( m \), across the entire domain. A function may have both, one, or neither: even-degree polynomials with a positive leading coefficient always have a global minimum but no global maximum, even-degree polynomials with a negative leading coefficient always have a global maximum but no global minimum, and odd-degree polynomials have neither, since their two ends run off in opposite directions. A constant function has every output equal to the same value, so that value is both the global maximum and the global minimum simultaneously. A global extremum must be an actual output of the function, so a value the function merely approaches without reaching, such as a horizontal asymptote, does not count. When the domain is restricted, the global extrema may occur at endpoints rather than at turning points, so on a closed interval the endpoints must always be checked alongside the critical points. A global maximum is never smaller than any local maximum, and a global minimum is never larger than any local minimum, since the global one is the most extreme output anywhere on the graph.
[/llm-response]



[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
