+++
title = "Inverses of Quadratic Functions"
description = ""
date = 2026-12-14T11:11:01-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what the inverse of a quadratic function is, why quadratics require a domain restriction to have an inverse, and how the general form of that inverse reflects the chosen restriction; then explore this through worked examples that show the step-by-step process of restricting the domain, solving for the inverse, and selecting the correct sign.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The inverse of a quadratic function is found by restricting the quadratic's domain so that it becomes one-to-one, then solving for the input in terms of the output. A quadratic in vertex form \( y = a(x - h)^2 + k \) opens upward or downward with vertex \( (h, k) \), and because it is symmetric about the line \( x = h \), it fails the horizontal line test on all real numbers. Restricting the domain to one side of the vertex, either \( x \geq h \) or \( x \leq h \), makes the function strictly increasing or strictly decreasing and therefore one-to-one, so an inverse function exists. The inverse then has the general form

\[
f^{-1}(x) = h \pm \sqrt{\frac{x - k}{a}}
\]

where the sign is chosen to match the restricted domain: the plus sign goes with the right side \( x \geq h \) when \( a > 0 \), and the sign is adjusted accordingly for other cases. The inverse's domain is the restricted quadratic's range, and its range is the restricted domain.

**Worked example 1: find the inverse of \( f(x) = x^2 - 6x + 5 \) with \( x \geq 3 \).**

Step 1 — Rewrite in vertex form. Complete the square by taking half of \( -6 \), which is \( -3 \), and squaring it to get 9:

\[
f(x) = (x^2 - 6x + 9) + 5 - 9 = (x - 3)^2 - 4
\]

so the vertex is \( (3, -4) \), and the restriction \( x \geq 3 \) is the right side of the vertex.

Step 2 — Write \( y \) and swap variables. With \( y = (x - 3)^2 - 4 \), swapping gives

\[
x = (y - 3)^2 - 4
\]

Step 3 — Solve for \( y \). Add 4 to both sides:

\[
(y - 3)^2 = x + 4
\]

Step 4 — Take the square root with the correct sign. Since the restricted domain has \( y \geq 3 \), the quantity \( y - 3 \) is nonnegative, so

\[
y - 3 = \sqrt{x + 4}
\]

and therefore

\[
y = 3 + \sqrt{x + 4}
\]

Step 5 — State the inverse with its domain and range. The inverse is \( f^{-1}(x) = 3 + \sqrt{x + 4} \), with domain \( x \geq -4 \) (the restricted quadratic's range) and range \( y \geq 3 \) (the restricted domain).

**Worked example 2: find the inverse of \( f(x) = -2(x + 1)^2 + 8 \) with \( x \leq -1 \).**

Step 1 — Identify the vertex and restriction. The vertex is \( (-1, 8) \), and the coefficient \( a = -2 \) is negative, so the parabola opens downward and the restriction \( x \leq -1 \) is the left side of the vertex, where the function is increasing.

Step 2 — Write \( y \) and swap variables. With \( y = -2(x + 1)^2 + 8 \), swapping gives

\[
x = -2(y + 1)^2 + 8
\]

Step 3 — Solve for \( y \). Subtract 8 from both sides:

\[
x - 8 = -2(y + 1)^2
\]

then divide by \( -2 \):

\[
(y + 1)^2 = \frac{8 - x}{2}
\]

Step 4 — Take the square root with the correct sign. Since the restricted domain has \( y \leq -1 \), the quantity \( y + 1 \) is nonpositive, so

\[
y + 1 = -\sqrt{\frac{8 - x}{2}}
\]

and therefore

\[
y = -1 - \sqrt{\frac{8 - x}{2}}
\]

Step 5 — State the inverse with its domain and range. The inverse is

\[
f^{-1}(x) = -1 - \sqrt{\frac{8 - x}{2}}
\]

with domain \( x \leq 8 \) (the restricted quadratic's range) and range \( y \leq -1 \) (the restricted domain).

In both examples the procedure is the same: rewrite the quadratic in vertex form, restrict to one side of the vertex, swap variables, solve for the new output, and choose the square root sign that matches the restricted domain. The sign choice is the step most often missed, and it is decided by whether the restricted values lie above or below the vertex's x-coordinate. The inverse's domain and range are then read off as the original's range and restricted domain, respectively, and a composition check confirms the result.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
