+++
title = "Horizontal Line Test"
description = ""
date = 2026-12-14T15:18:19-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "method"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the horizontal line test is and how it determines whether a function is one-to-one and therefore has an inverse, then explore this through worked examples that show how to apply the test by drawing horizontal lines, counting crossings, and drawing conclusions about invertibility.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The horizontal line test is a graphical check for whether a function is one-to-one, meaning whether every output comes from exactly one input. It works by imagining horizontal lines drawn across the graph: if any horizontal line crosses the graph more than once, then two different inputs share the same output and the function is not one-to-one, while if every horizontal line crosses at most once, the function is one-to-one and has an inverse function. The test is applied only after the graph passes the vertical line test, since a graph that is not a function at all cannot meaningfully be one-to-one. In symbols, the condition is that \( f(a) = f(b) \) must force \( a = b \), and the horizontal line test is the visual version of that requirement.

**Worked example 1: apply the horizontal line test to \( f(x) = x^2 \).**

Step 1 — Confirm the graph is a function. The parabola \( y = x^2 \) passes the vertical line test, since every vertical line meets it at most once, so it is a valid function to test.

Step 2 — Draw a horizontal line through a positive output. Take the line \( y = 4 \), which is a horizontal line at height 4.

Step 3 — Count the crossings. The line \( y = 4 \) meets the parabola at two points, since solving \( x^2 = 4 \) gives

\[
x = 2 \quad \text{and} \quad x = -2
\]

so the horizontal line crosses twice.

Step 4 — Conclude. Because a horizontal line crosses more than once, the function is not one-to-one, and indeed \( f(2) = f(-2) = 4 \) shows two inputs sharing one output. The function has no inverse on all real numbers unless its domain is restricted, for example to \( x \geq 0 \), where the right half of the parabola passes the test.

**Worked example 2: apply the horizontal line test to \( f(x) = x^3 \).**

Step 1 — Confirm the graph is a function. The cubic \( y = x^3 \) passes the vertical line test, since every vertical line meets it exactly once.

Step 2 — Draw a horizontal line through an output. Take the line \( y = 8 \), a horizontal line at height 8.

Step 3 — Count the crossings. The line \( y = 8 \) meets the cubic at exactly one point, since solving \( x^3 = 8 \) gives

\[
x = 2
\]

and no other real number cubes to 8.

Step 4 — Check a general horizontal line. For any height \( c \), the equation \( x^3 = c \) has exactly one real solution, namely \( x = \sqrt[3]{c} \), so every horizontal line crosses the cubic exactly once.

Step 5 — Conclude. Because every horizontal line crosses at most once, the function is one-to-one and has an inverse on all real numbers, namely \( f^{-1}(x) = \sqrt[3]{x} \).

In both examples the procedure is the same: confirm the graph is a function with the vertical line test, draw or imagine horizontal lines at various heights, count how many times each crosses the graph, and conclude that the function is one-to-one only if no horizontal line crosses more than once. A single horizontal line that crosses twice is enough to fail the test, as the parabola shows, while a cubic that crosses exactly once at every height passes. Even-degree polynomials generally fail the test because their two ends point the same way, while odd-degree polynomials with a single turning direction generally pass, though a cubic with local peaks and valleys can still fail at some heights. When the test fails, restricting the domain to a region where the graph is strictly increasing or strictly decreasing restores the one-to-one property and allows an inverse to be defined.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
