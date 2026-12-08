+++
title = "Power Functions"
description = ""
date = 2026-12-07T10:38:14+08:00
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
definition of power functions with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A power function is a function of the form \( f(x) = a x^{n} \), where the output is a constant \( a \) multiplied by the input \( x \) raised to a constant power \( n \). In plain terms, it describes a quantity that changes as a fixed multiple of the input raised to some exponent — for example, doubling when the input is squared, or shrinking when the exponent is negative. The key feature is that the variable sits in the base, not the exponent, which distinguishes power functions from exponential functions like \( 2^{x} \).

A simple example is the area of a square as a function of its side length \( s \):

\[
A(s) = s^{2}
\]

Here the constant multiplier is \( 1 \), the exponent is \( 2 \), and the input \( s \) is the side length. This says the area grows as the square of the side: doubling the side length multiplies the area by four, because \( (2s)^{2} = 4s^{2} \). Another everyday example is the volume of a cube, \( V(s) = s^{3} \), which grows as the cube of the side length.

These functions hold under fairly general conditions: the constant \( a \) can be any real number (including fractions and negatives), and the exponent \( n \) can be any real number, provided the expression is defined for the inputs you care about. When \( n \) is a positive whole number, the function is defined for all real \( x \); when \( n \) is a negative whole number, \( x \) cannot be zero because division by zero is undefined; and when \( n \) is a fraction such as \( \tfrac{1}{2} \), the function is defined only for inputs that keep the root real (for example, \( x \ge 0 \) for the square root). In practice, power functions are used to model relationships where one quantity scales as a fixed power of another, as long as the chosen inputs avoid undefined operations and the constant \( a \) is fixed.
[/llm-response]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
