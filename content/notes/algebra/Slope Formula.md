+++
title = "Slope Formula"
description = ""
date = 2026-12-20T09:14:11-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["algebra","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what the slope formula is and why it measures steepness as the ratio of vertical change to horizontal change, and explore this formula through worked examples that show how to identify the two points, compute the rise and run, and divide them—while handling negative coordinates carefully and noting that the point order does not change the slope and a zero run makes the slope undefined.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The slope formula gives the steepness of a line through two points as the ratio of their vertical change to their horizontal change. Its general mathematical form is

\[
m = \frac{y_2 - y_1}{x_2 - x_1}
\]

where \( m \) is the slope, \( (x_1, y_1) \) is the first point, and \( (x_2, y_2) \) is the second point. The numerator \( y_2 - y_1 \) is the vertical change, called the rise, and the denominator \( x_2 - x_1 \) is the horizontal change, called the run, so the formula computes rise over run. The order of the two points does not matter as long as the same order is used in both differences, and the denominator must not be zero because a zero run would make the slope undefined, as happens for a vertical line.

**Worked example 1: applying the slope formula to two points with a positive slope.** Find the slope of the line through \( (2, 3) \) and \( (6, 11) \).

Step 1 — Identify the coordinates. Here \( x_1 = 2 \), \( y_1 = 3 \), \( x_2 = 6 \), and \( y_2 = 11 \).

Step 2 — Compute the vertical change. Subtract the y-coordinates:

\[
y_2 - y_1 = 11 - 3 = 8
\]

Step 3 — Compute the horizontal change. Subtract the x-coordinates:

\[
x_2 - x_1 = 6 - 2 = 4
\]

Step 4 — Divide the rise by the run using the slope formula:

\[
m = \frac{8}{4} = 2
\]

So the slope is 2, meaning the line rises 2 units for every 1 unit it moves to the right, and the line rises from left to right.

**Worked example 2: applying the slope formula to two points with a negative slope.** Find the slope of the line through \( (-3, 4) \) and \( (2, -6) \).

Step 1 — Identify the coordinates. Here \( x_1 = -3 \), \( y_1 = 4 \), \( x_2 = 2 \), and \( y_2 = -6 \).

Step 2 — Compute the vertical change. Subtract the y-coordinates, watching the negative sign:

\[
y_2 - y_1 = -6 - 4 = -10
\]

Step 3 — Compute the horizontal change. Subtract the x-coordinates, watching the negative sign:

\[
x_2 - x_1 = 2 - (-3) = 2 + 3 = 5
\]

Step 4 — Divide the rise by the run using the slope formula:

\[
m = \frac{-10}{5} = -2
\]

So the slope is \( -2 \), meaning the line falls 2 units for every 1 unit it moves to the right, and the line falls from left to right because the slope is negative.

In both examples the procedure is the same: identify the two points, subtract the y-coordinates to get the vertical change, subtract the x-coordinates to get the horizontal change, and divide the rise by the run. Subtracting a negative coordinate becomes addition, and the sign of the result tells whether the line rises or falls, while a zero numerator gives a horizontal line with slope 0 and a zero denominator gives a vertical line with undefined slope. Reversing the order of the points changes the sign of both differences, so the slope stays the same. When these steps are followed, the slope of any line through two points is found accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
