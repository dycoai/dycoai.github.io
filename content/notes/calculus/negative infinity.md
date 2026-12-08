+++
title = "Negative Infinity"
description = ""
date = 2026-12-08T16:53:33+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
definition of negative infinity with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Negative infinity is not an ordinary number but a symbol, written \( -\infty \), that describes values decreasing without bound. When we say a quantity approaches negative infinity, we mean it becomes smaller than any fixed number you could name, with no floor or stopping point. In interval notation it marks the left end of the number line, as in the interval

\[
(-\infty, 3]
\]

which means all real numbers less than or equal to 3. The symbol always appears with an open parenthesis, never a bracket, because negative infinity is never actually reached.

A simple example is the behavior of the function \( y = -x^2 \) as \( x \) grows large in either direction. If \( x = 10 \), then \( y = -100 \); if \( x = 100 \), then \( y = -10000 \); and as \( x \) keeps growing, the output keeps falling. We describe this by writing

\[
y \to -\infty \quad \text{as} \quad x \to \infty
\]

meaning the y-values decrease without bound. The same happens as \( x \to -\infty \), since squaring removes the sign of \( x \). The graph of this parabola opens downward and its arms extend ever lower, which is exactly what negative infinity describes.

The symbol \( -\infty \) is used only in descriptions of behavior and in interval notation, never as a value you can substitute into a function or treat with ordinary arithmetic; expressions like \( -\infty - (-\infty) \) are undefined, and only certain limit rules apply. It holds in interval notation as the left endpoint of an unbounded interval, always written with a parenthesis, as in \( (-\infty, k) \) or \( (-\infty, \infty) \). A function's output approaches negative infinity only when its values decrease without any lower bound, which for a quadratic happens when the parabola opens downward, so the range extends to \( -\infty \) but never includes it. The direction of approach matters separately for the left and right sides, so a function may approach \( -\infty \) as \( x \to \infty \) but not as \( x \to -\infty \), or the reverse. Negative infinity is distinct from positive infinity \( \infty \), which describes values increasing without bound, and the two are never combined as if they were numbers.
[/llm-response]

[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]



