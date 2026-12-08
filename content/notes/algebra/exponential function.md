+++
title = "Exponential Function"
description = ""
date = 2026-12-08T17:45:33+08:00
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
definition of exponential function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
An exponential function is a function in which the variable appears in the exponent, written in the form \( y = a \cdot b^x \), where \( a \) is the initial value and \( b \) is the base. The base \( b \) must be a positive number not equal to 1, and the coefficient \( a \) must be nonzero. This is fundamentally different from a power function like \( x^2 \), where the variable is the base; in an exponential function the variable is the exponent, so the output changes by a constant multiplicative factor each time the input increases by 1. Exponential functions model growth when \( b > 1 \) and decay when \( 0 < b < 1 \).

A simple example is the function \( y = 2^x \), where \( a = 1 \) and \( b = 2 \). At \( x = 0 \) the output is \( 2^0 = 1 \), at \( x = 1 \) the output is \( 2^1 = 2 \), at \( x = 2 \) the output is \( 2^2 = 4 \), and at \( x = 3 \) the output is

\[
2^3 = 8
\]

so the output doubles each time \( x \) increases by 1, which is the signature of exponential growth. At \( x = -1 \) the output is \( 2^{-1} = \frac{1}{2} \), so the graph approaches the x-axis as \( x \) becomes very negative but never touches it. The graph passes through \( (0, 1) \) and rises ever more steeply to the right.

The definition holds for any function \( y = a \cdot b^x \) with \( a \neq 0 \) and \( b > 0 \), \( b \neq 1 \); if \( b = 1 \), the function becomes the constant \( a \), which is not genuinely exponential because the output never changes, and if \( b \leq 0 \), expressions like \( b^x \) fail to be real for many inputs, such as fractional exponents applied to negative bases. The base \( b \) controls growth or decay: \( b > 1 \) gives growth, \( 0 < b < 1 \) gives decay, and the coefficient \( a \) scales the outputs and can be negative, which reflects the graph across the x-axis. The domain of every exponential function is all real numbers, since any real exponent is allowed, while the range is restricted: when \( a > 0 \) the outputs are always positive and the range is \( (0, \infty) \), and when \( a < 0 \) the range is \( (-\infty, 0) \). Every exponential function has a horizontal asymptote at \( y = 0 \), meaning the graph approaches the x-axis but never crosses it, and it has no x-intercepts. Because the output changes by a constant ratio rather than a constant difference, an exponential function grows or shrinks far faster than any polynomial over large inputs.
[/llm-response]

[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
