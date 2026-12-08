+++
title = "Quadratic Formula for Quadratic Equations"
description = ""
date = 2026-12-07T13:30:15+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
definition of quadratic formula for quadratic equations with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
The quadratic formula is a general rule for solving any quadratic equation of the form \( ax^{2} + bx + c = 0 \), where \( a \), \( b \), and \( c \) are fixed numbers and \( a \neq 0 \). It gives the solutions directly from the coefficients:

\[
x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}
\]

The symbol \( \pm \) means you compute the expression twice, once adding the square root and once subtracting it, which typically produces two solutions. The expression under the square root, \( b^{2} - 4ac \), is called the discriminant, and it tells you how many real solutions exist before you finish the calculation.

A simple example is the equation

\[
x^{2} - 4x + 3 = 0
\]

Here \( a = 1 \), \( b = -4 \), and \( c = 3 \). The discriminant is \( (-4)^{2} - 4(1)(3) = 16 - 12 = 4 \), which is positive, so there are two real solutions. Substituting into the formula gives

\[
x = \frac{4 \pm \sqrt{4}}{2} = \frac{4 \pm 2}{2}
\]

so the two solutions are \( x = 3 \) and \( x = 1 \). These match the zeros found by factoring, \( (x - 1)(x - 3) = 0 \), confirming the formula works.

The formula holds for every quadratic equation with real coefficients as long as \( a \neq 0 \); if \( a \) were zero the equation would be linear, not quadratic, and the division by \( 2a \) would be undefined. The discriminant \( b^{2} - 4ac \) determines the nature of the solutions: when it is positive, there are two distinct real solutions; when it is zero, there is exactly one real solution (a repeated root), since the \( \pm \) adds and subtracts nothing; and when it is negative, the square root of a negative number appears, so there are no real solutions (the solutions are complex numbers). The formula applies to any quadratic equation written with all terms on one side equal to zero, so rearranging the equation into the form \( ax^{2} + bx + c = 0 \) is the required first step.
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
