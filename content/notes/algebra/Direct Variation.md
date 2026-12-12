+++
title = "Direct Variation"
description = ""
date = 2026-12-12T14:59:09+08:00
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
Define direct variation with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which it holds with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Direct variation describes a relationship in which one quantity is a constant multiple of another, so that as one grows, the other grows in proportion, and as one shrinks, the other shrinks by the same factor. It is written in the form

\[
y = kx
\]

where \(y\) and \(x\) are the two quantities and \(k\) is a fixed number called the constant of variation, sometimes called the constant of proportionality. The key feature is that the ratio \(\frac{y}{x}\) always equals the same value \(k\), so doubling \(x\) doubles \(y\), and halving \(x\) halves \(y\). Graphically, direct variation produces a straight line through the origin, and the constant \(k\) is the slope of that line.

A simple example makes this concrete. Suppose a worker earns \$15 per hour, and let \(y\) be total pay in dollars and \(x\) be hours worked. The relationship is

\[
y = 15x
\]

so the constant of variation is \(k = 15\). Working 4 hours gives

\[
y = 15(4) = 60
\]

dollars, and working 8 hours gives

\[
y = 15(8) = 120
\]

dollars—double the hours, double the pay. Checking the ratio confirms the constant: \(\frac{60}{4} = 15\) and \(\frac{120}{8} = 15\), the same value each time, which is exactly what direct variation requires.

Direct variation holds under specific conditions. The relationship must pass through the origin, so when \(x = 0\) the output \(y\) must also be \(0\); if there is a starting amount or fixed fee, the relationship is linear but not direct variation. The constant \(k\) must be fixed and nonzero, since \(k = 0\) would make \(y\) always zero and collapse the relationship to a constant. The two quantities must change together at a steady proportional rate, with no other variables influencing the outcome, which is why the ratio \(\frac{y}{x}\) stays the same across all pairs. Direct variation also assumes the quantities can be measured continuously and that negative values are interpreted sensibly—in the pay example, negative hours have no meaning, so \(x\) is restricted to nonnegative values even though the equation itself is defined for all real numbers. Finally, the graph must be a straight line through the origin, so any curve or any line not passing through the origin signals a different kind of relationship, such as inverse variation or a general linear model with an intercept.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
