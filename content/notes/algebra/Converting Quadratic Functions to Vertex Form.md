+++
title = "Converting Quadratic Functions to Vertex Form"
description = ""
date = 2026-12-13T10:25:47-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "task"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Explain how to convert a quadratic function from general form to vertex form, work through an example, and state when the method applies.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
Converting a quadratic function from general form to vertex form means rewriting it from \( y = ax^2 + bx + c \) into \( y = a(x - h)^2 + k \), so that the vertex \( (h, k) \) can be read directly from the equation. The method is called completing the square: you factor the leading coefficient out of the x-terms, add and subtract a carefully chosen constant inside the parentheses to create a perfect square, and then simplify. The result shows the same parabola as before, just written in a form that reveals its vertex, its axis of symmetry, and its maximum or minimum value.

**Worked example: convert \( y = 2x^2 - 12x + 7 \) to vertex form.**

Step 1 — Factor the leading coefficient out of the x-terms. Factor 2 out of the first two terms only, leaving the constant alone:

\[
y = 2(x^2 - 6x) + 7
\]

Step 2 — Find the number that completes the square. Take half of the coefficient of \( x \) inside the parentheses, which is \( -6 \), giving \( -3 \), and square it to get 9.

Step 3 — Add and subtract that number inside the parentheses. Adding 9 and subtracting 9 keeps the value unchanged:

\[
y = 2(x^2 - 6x + 9 - 9) + 7
\]

Step 4 — Rewrite the perfect square. The first three terms form the square \( (x - 3)^2 \), so

\[
y = 2\left((x - 3)^2 - 9\right) + 7
\]

Step 5 — Distribute the leading coefficient. Multiply the \( -9 \) by the 2 outside:

\[
y = 2(x - 3)^2 - 18 + 7
\]

Step 6 — Combine the constants. Adding \( -18 \) and 7 gives \( -11 \), so the vertex form is

\[
y = 2(x - 3)^2 - 11
\]

The vertex is therefore \( (3, -11) \), the axis of symmetry is \( x = 3 \), and since \( a = 2 \) is positive, the vertex is a minimum. As a check, expanding the vertex form returns \( 2(x^2 - 6x + 9) - 11 = 2x^2 - 12x + 18 - 11 = 2x^2 - 12x + 7 \), matching the original.

The method applies to any quadratic function written in general form with \( a \neq 0 \); if \( a = 0 \), the function is linear rather than quadratic, so no vertex form exists. The leading coefficient \( a \) may be positive or negative, whole, fractional, or decimal, and the same steps work, though fractional values require careful arithmetic when halving and squaring. When \( a = 1 \), the factoring step is unnecessary and the process reduces to adding and subtracting the square of half the x-coefficient directly. Completing the square always succeeds for a quadratic, so every quadratic function can be converted to vertex form, and the resulting vertex is unique. The vertex form is especially useful for identifying the maximum or minimum value and for graphing, since the vertex and the direction of opening are immediately visible. When these conditions are met, the completed-square form gives the vertex exactly, with no need for the vertex formula.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
