+++
title = "Quadratic Functions"
description = ""
date = 2026-12-07T05:53:17+08:00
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
definition of quadratic functions with concise explanations in the first paragraph, a simple example with concise explaantions in the second paragraph, conditions for which to hold with concise explanations in the third paragraph. With variables placed in the prose, and longer mathematical expressions in the center of individual lines for longer mathematical expressions, for readers without much college algebra background.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A quadratic function is a polynomial function of degree two, meaning the highest power of the variable is two. In standard form it is written as \( f(x) = ax^2 + bx + c \), where \( a \), \( b \), and \( c \) are constants (fixed numbers) and \( a \neq 0 \). The graph of a quadratic function is a smooth U-shaped curve called a parabola, which opens upward when \( a > 0 \) and downward when \( a < 0 \). The term \( ax^2 \) is what makes the function quadratic; if \( a \) were zero, the \( x^2 \) term would vanish and the function would become linear instead.

A simple example is \( f(x) = x^2 - 4x + 3 \). Here \( a = 1 \), \( b = -4 \), and \( c = 3 \). Because \( a = 1 > 0 \), the parabola opens upward, so the function has a lowest point (a minimum) rather than a highest point. We can find where the graph crosses the x-axis by setting the function equal to zero and factoring:

\[
x^2 - 4x + 3 = (x - 1)(x - 3) = 0
\]

This gives \( x = 1 \) and \( x = 3 \), so the parabola crosses the x-axis at those two values. The vertex (the lowest point) occurs halfway between them at \( x = 2 \), and substituting gives \( f(2) = 2^2 - 4(2) + 3 = -1 \), so the vertex is \( (2, -1) \).

For a quadratic function to hold (that is, to genuinely be quadratic), three conditions must be met. First, the coefficient \( a \) must not equal zero, because otherwise the \( x^2 \) term disappears and the function is no longer degree two. Second, the coefficients \( a \), \( b \), and \( c \) must be real numbers (constants), so the function produces real outputs for real inputs. Third, the variable \( x \) can be any real number, giving the function a domain of all real numbers; its range, however, depends on the direction of opening—if \( a > 0 \) the range is all values greater than or equal to the minimum, and if \( a < 0 \) it is all values less than or equal to the maximum.
[/llm-response]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
