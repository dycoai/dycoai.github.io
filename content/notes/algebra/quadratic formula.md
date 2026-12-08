+++
title = "Quadratic Formula"
description = ""
date = 2026-12-08T17:35:28+08:00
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
definition of quadratic formula with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
The quadratic formula is a rule that gives the solutions of any quadratic equation written as \( ax^2 + bx + c = 0 \), where \( a \), \( b \), and \( c \) are constants and \( a \neq 0 \). The solutions, called roots or x-intercepts, are found with

\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

The symbol \( \pm \) means you compute the formula twice, once adding the square root and once subtracting it, which typically produces two answers. The expression under the square root, \( b^2 - 4ac \), is called the discriminant, and it tells how many real solutions exist. The formula works by substituting the coefficients directly, so no factoring or completing the square is needed.

A simple example is the equation \( x^2 - 5x + 6 = 0 \), where \( a = 1 \), \( b = -5 \), and \( c = 6 \). Substituting gives

\[
x = \frac{-(-5) \pm \sqrt{(-5)^2 - 4(1)(6)}}{2(1)} = \frac{5 \pm \sqrt{25 - 24}}{2} = \frac{5 \pm 1}{2}
\]

Adding gives \( x = \frac{6}{2} = 3 \), and subtracting gives \( x = \frac{4}{2} = 2 \), so the solutions are \( x = 2 \) and \( x = 3 \). As a check, the equation factors as \( (x - 2)(x - 3) = 0 \), which confirms both answers.

The formula holds for every quadratic equation with \( a \neq 0 \); if \( a = 0 \), the equation is linear rather than quadratic and the formula does not apply, since it would divide by zero. The discriminant determines the nature of the solutions: when \( b^2 - 4ac > 0 \) there are two distinct real solutions, when it equals zero there is exactly one real solution (a repeated root), and when it is negative there are no real solutions, though there are two complex ones. The values of \( b \) and \( c \) may be positive, negative, or zero, and the formula still applies, though if \( b = 0 \) the \( -b \) term vanishes and the solutions come in opposite pairs. The formula gives the same solutions regardless of whether the quadratic is written in standard form or another form, as long as it is first rearranged so that one side equals zero. When the discriminant is negative, the square root of a negative number appears, which is not a real number, so the equation has no x-intercepts and the parabola does not cross the horizontal axis.
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]



