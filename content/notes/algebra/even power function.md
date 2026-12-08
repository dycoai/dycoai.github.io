+++
title = "Even Power Function"
description = ""
date = 2026-12-08T16:44:59+08:00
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
definition of even power function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
An even power function is a function of the form \( y = x^n \) where \( n \) is an even whole number, such as 2, 4, 6, 8, and so on. Its defining feature is that it satisfies the symmetry rule \( f(-x) = f(x) \), which means plugging in a negative input gives exactly the same output as the positive input. Graphically, this produces symmetry about the y-axis: the left half of the graph is a mirror image of the right half. Even power functions pass through the origin when the power is positive, and both ends of the graph point in the same direction, either both rising or both falling.

A simple example is the function \( y = x^4 \), where \( n = 4 \) is even. Checking the symmetry rule at \( x = 2 \) gives \( f(2) = 16 \), and at \( x = -2 \) gives

\[
f(-2) = (-2)^4 = 16
\]

which equals \( f(2) \), confirming the even symmetry. The graph passes through the origin \( (0, 0) \), and both ends rise without bound because the power is positive and even. The points \( (1, 1) \) and \( (-1, 1) \) are both on the graph, another sign of y-axis symmetry, and the curve is flatter near the origin than \( y = x^2 \) but steeper farther out.

The definition holds for any function \( y = x^n \) as long as \( n \) is an even whole number, meaning \( n = 2, 4, 6, 8, \ldots \); if \( n \) is odd, the function is an odd power function instead and has different symmetry. The exponent must be a nonnegative whole number, so expressions with fractional or negative powers are not even power functions in this sense. The rule \( f(-x) = f(x) \) holds for every even power function, and it is the algebraic test for y-axis symmetry. An even power function always has all real numbers as its domain, but its range is not all real numbers: when the power is positive, the outputs are never negative, so the range is

\[
[0, \infty)
\]

and the vertex-like point at the origin is the minimum. When a coefficient is attached, as in \( y = ax^n \) with \( a \neq 0 \), the function is still even when \( n \) is even, because the constant scales the outputs without breaking the symmetry; if \( a > 0 \) both ends rise, and if \( a < 0 \) both ends fall and the range becomes \( (-\infty, 0] \).
[/llm-response]




[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
