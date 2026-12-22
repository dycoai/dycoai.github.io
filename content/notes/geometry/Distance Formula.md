+++
title = "Distance Formula"
description = ""
date = 2026-12-20T07:22:39-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the distance formula is and why it follows from the Pythagorean theorem, and explore this formula through worked examples that show how to subtract the x-coordinates and y-coordinates, square each difference, add the squares, and take the square root—while handling negative differences and simplifying the result.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The distance formula gives the straight-line distance between two points in the coordinate plane, and it is a direct application of the Pythagorean theorem. Its general mathematical form is

\[
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
\]

where \( d \) is the distance between the two points \( (x_1, y_1) \) and \( (x_2, y_2) \). The horizontal difference \( x_2 - x_1 \) and the vertical difference \( y_2 - y_1 \) are the two legs of a right triangle, and the distance is the hypotenuse, so squaring removes any negative signs and the square root returns the positive length. The order of the two points does not matter, since changing their order squares the same differences.

**Worked example 1: find the distance between \( (1, 2) \) and \( (4, 6) \).**

Step 1 — Identify the coordinates. Here \( x_1 = 1 \), \( y_1 = 2 \), \( x_2 = 4 \), and \( y_2 = 6 \).

Step 2 — Compute the horizontal difference. Subtract the x-coordinates:

\[
x_2 - x_1 = 4 - 1 = 3
\]

Step 3 — Compute the vertical difference. Subtract the y-coordinates:

\[
y_2 - y_1 = 6 - 2 = 4
\]

Step 4 — Square each difference and add. Substituting into the formula gives

\[
d = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25}
\]

Step 5 — Simplify the square root:

\[
d = 5
\]

So the distance between the two points is 5 units, which matches the familiar 3-4-5 right triangle.

**Worked example 2: find the distance between \( (-2, 5) \) and \( (3, -1) \).**

Step 1 — Identify the coordinates. Here \( x_1 = -2 \), \( y_1 = 5 \), \( x_2 = 3 \), and \( y_2 = -1 \).

Step 2 — Compute the horizontal difference. Subtract the x-coordinates, watching the negative sign:

\[
x_2 - x_1 = 3 - (-2) = 3 + 2 = 5
\]

Step 3 — Compute the vertical difference. Subtract the y-coordinates:

\[
y_2 - y_1 = -1 - 5 = -6
\]

Step 4 — Square each difference and add. Substituting into the formula gives

\[
d = \sqrt{5^2 + (-6)^2} = \sqrt{25 + 36} = \sqrt{61}
\]

Step 5 — Simplify if possible. Since 61 has no perfect square factor greater than 1, the distance is already in simplest form:

\[
d = \sqrt{61}
\]

which is approximately \( 7.81 \) units.

In both examples the procedure is the same: identify the two coordinate pairs, subtract the x-coordinates and the y-coordinates separately, square each difference, add the squares, and take the square root. Subtracting a negative coordinate becomes addition, and squaring removes the sign of any negative difference, so the distance is always nonnegative. The order of the two points does not matter because the differences are squared, and the result should be simplified when the number under the root has a perfect square factor. When these steps are followed, the straight-line distance between any two points is found accurately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
