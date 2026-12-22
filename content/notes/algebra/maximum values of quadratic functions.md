+++
title = "Maximum Values of Quadratic Functions"
description = ""
date = 2026-12-08T15:08:45-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = ""
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Explain maximum values of quadratic functions, illustrate with a simple example, and state the conditions that apply.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The maximum value of a quadratic function is the highest output the function can produce, and it occurs at the vertex when the parabola opens downward. A quadratic function \( y = ax^2 + bx + c \) opens downward exactly when \( a < 0 \), which means the vertex is the top of the parabola and its y-coordinate is the largest value of \( y \). The maximum value is therefore the y-coordinate of the vertex, found by first computing

\[
x = -\frac{b}{2a}
\]

and then substituting that x-value back into the function. In vertex form \( y = a(x - h)^2 + k \), the maximum value is simply \( k \) when \( a < 0 \).

A simple example is the function \( y = -x^2 + 4x + 1 \), where \( a = -1 \), \( b = 4 \), and \( c = 1 \). Because \( a = -1 \) is negative, the parabola opens downward and has a maximum. The x-coordinate of the vertex is

\[
x = -\frac{4}{2(-1)} = 2
\]

Substituting \( x = 2 \) gives \( y = -(2)^2 + 4(2) + 1 = -4 + 8 + 1 = 5 \), so the maximum value is \( 5 \), occurring at \( x = 2 \). As a check, completing the square gives \( y = -(x - 2)^2 + 5 \), where \( k = 5 \) confirms the maximum.

The maximum value exists only when \( a < 0 \); if \( a > 0 \), the parabola opens upward and the vertex is a minimum instead, so the function has no maximum because its outputs grow without bound. If \( a = 0 \), the function is linear, and a non-constant line has no maximum either. The maximum value may be positive, negative, or zero, and it equals zero exactly when the vertex touches the x-axis. It is the same value regardless of which form the function is written in, since standard and vertex form describe the same parabola. The maximum is also the largest value in the function's range, so the range takes the form

\[
(-\infty, k]
\]

where \( k \) is that maximum value.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]



