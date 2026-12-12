+++
title = "Reciprocal Function Transformations"
description = ""
date = 2026-12-12T12:44:54+08:00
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





[task-instruction title="Task Instruction"]
Explain how to transform reciprocal functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which the transformations apply with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Transforming a reciprocal function means taking the basic curve \(y = \frac{1}{x}\) and shifting, stretching, compressing, or flipping it to produce a related curve, using a general form that packages all the changes into one expression. The standard transformed form is

\[
y = \frac{a}{x - h} + k
\]

where \(h\) shifts the graph left or right, \(k\) shifts it up or down, and \(a\) stretches or compresses it vertically and flips it when negative. The two features to track are the vertical asymptote, which moves to the line \(x = h\), and the horizontal asymptote, which moves to the line \(y = k\); the graph's two branches slide along with these asymptotes rather than changing their basic shape.

A simple example makes this concrete. Start with \(y = \frac{1}{x}\) and transform it into

\[
y = \frac{2}{x - 3} + 1
\]

Read the changes in order. The \(-3\) inside the denominator moves the vertical asymptote from \(x = 0\) to \(x = 3\), shifting the whole graph 3 units right:

\[
x - 3 = 0 \ \Rightarrow \ x = 3
\]

The \(+1\) outside moves the horizontal asymptote from \(y = 0\) to \(y = 1\), shifting the graph 1 unit up:

\[
y = 1
\]

The multiplier \(2\) stretches the graph vertically by a factor of 2, making the branches pull away from the horizontal asymptote twice as fast, and because \(2\) is positive the branches keep their original orientation. A convenient check is to track one point: the basic curve passes through \((1, 1)\), and applying the shifts gives

\[
x = 1 + 3 = 4, \quad y = 2(1) + 1 = 3
\]

so the transformed graph passes through \((4, 3)\), which confirms the shifts and the stretch were applied correctly.

These transformations apply under specific conditions. The denominator must be linear, of the form \(x - h\), since a more complicated denominator changes the asymptote structure and may produce more than one vertical asymptote. The value \(h\) must be subtracted inside the denominator; if the expression reads \(x + h\), rewrite it as \(x - (-h)\) so the shift is read with the correct sign, since the graph moves opposite to the sign shown. The multiplier \(a\) must be nonzero, because \(a = 0\) collapses the function to the constant \(y = k\) and destroys the reciprocal shape entirely. The variable \(x\) must be restricted away from \(x = h\), where the function is undefined, and the transformations describe the graph's shape and asymptotes rather than its value at that excluded point. Finally, the order of operations matters for reading the form correctly: horizontal and vertical shifts are applied to the asymptotes first, and the vertical stretch or flip is applied to the curve's height relative to the horizontal asymptote, so a negative \(a\) reflects the branches across the horizontal asymptote \(y = k\) rather than across the \(x\)-axis.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
