+++
title = "Undefined Slope"
description = ""
date = 2026-12-25T06:58:20-08:00
draft = false
# Empty author fields inherit the site defaults.
# A nonempty author uses its own author_url (empty means no link).
author = ""
author_url = ""
# For multiple authors, replace [] with [{ name = "Name", url = "" }, ...].
authors = []
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["geometry","algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
An undefined slope occurs for a vertical line: the slope formula \( m = (y_2 - y_1)/(x_2 - x_1) \) divides the vertical change by the horizontal change, and two distinct points on a vertical line share the same \( x \)-coordinate, so the horizontal change \( x_2 - x_1 \) is zero, and division by zero is undefined—making the slope not a number but "undefined," which distinguishes a vertical line, with equation \( x = a \), from a horizontal line, whose slope is zero because its vertical change is zero while its horizontal change is nonzero—as shown through examples computing the slope between two points on a vertical line and comparing a vertical, a horizontal, and a slanted line, where zero in the numerator gives a slope of zero while zero in the denominator gives an undefined slope.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An undefined slope occurs for a vertical line, and it happens because the slope formula

\[
m = \frac{y_2 - y_1}{x_2 - x_1}
\]

divides the vertical change by the horizontal change, and two distinct points on a vertical line have the same x-coordinate, so the horizontal change \(x_2 - x_1\) equals zero. Division by zero is undefined, so the slope of a vertical line is not a number and is described as undefined rather than as zero, and this distinguishes a vertical line from a horizontal line, which has zero slope because its vertical change is zero while its horizontal change is nonzero. Geometrically, a vertical line rises or falls without ever moving left or right, so the ratio of rise to run cannot be formed, and its equation has the form \(x = a\) rather than \(y = mx + b\).

**Example 1: computing the slope between two points on a vertical line.** Find the slope of the line through the points \((4, 1)\) and \((4, 7)\).

Step 1 — Identify the coordinates. Here \(x_1 = 4\), \(y_1 = 1\), \(x_2 = 4\), and \(y_2 = 7\).

Step 2 — Compute the vertical change. Subtract the y-coordinates:

\[
y_2 - y_1 = 7 - 1 = 6
\]

so the rise is 6.

Step 3 — Compute the horizontal change. Subtract the x-coordinates:

\[
x_2 - x_1 = 4 - 4 = 0
\]

so the run is 0.

Step 4 — Apply the slope formula:

\[
m = \frac{6}{0}
\]

which is undefined because division by zero is not defined. The line through the two points is the vertical line \(x = 4\), and its slope is undefined.

Step 5 — Interpret the result. The two points share the same x-coordinate, so every point on the line also has x-coordinate 4 and the line runs straight up and down with no horizontal movement. The vertical change is nonzero while the horizontal change is zero, so the slope cannot be computed as a real number, and the line has no finite steepness in the usual sense.

**Example 2: comparing a vertical line with a horizontal line and with a nonvertical line.** Consider the vertical line through \((2, 1)\) and \((2, -5)\), the horizontal line through \((2, 1)\) and \((6, 1)\), and the slanted line through \((2, 1)\) and \((6, -5)\).

Step 1 — Find the slope of the vertical line. The horizontal change is \(2 - 2 = 0\) and the vertical change is \(-5 - 1 = -6\), so

\[
m = \frac{-6}{0}
\]

which is undefined, confirming that the vertical line \(x = 2\) has undefined slope.

Step 2 — Find the slope of the horizontal line. The vertical change is \(1 - 1 = 0\) and the horizontal change is \(6 - 2 = 4\), so

\[
m = \frac{0}{4} = 0
\]

which is a well-defined slope of 0, showing that a horizontal line has zero slope rather than undefined slope because the numerator is zero while the denominator is not.

Step 3 — Find the slope of the slanted line. The vertical change is \(-5 - 1 = -6\) and the horizontal change is \(6 - 2 = 4\), so

\[
m = \frac{-6}{4} = -\frac{3}{2}
\]

which is a well-defined negative slope, showing that when both the vertical and horizontal changes are nonzero the slope is an ordinary real number.

Step 4 — Interpret the comparison. The vertical line fails because its horizontal change is zero, the horizontal line has slope 0 because its vertical change is zero, and the slanted line has a finite slope because both changes are nonzero. Zero in the numerator gives a slope of 0, while zero in the denominator gives an undefined slope, and the two cases are different.

In both examples an undefined slope arose exactly when the two points had the same x-coordinate, making the horizontal change zero and the slope formula a division by zero. A vertical line has undefined slope and equation \(x = a\), whereas a horizontal line has slope 0 and equation \(y = b\), and a slanted line with nonzero horizontal change has an ordinary finite slope. Recognizing whether zero appears in the numerator or the denominator distinguishes a flat line from a vertical line. When these cases are checked, the slope of a line is classified accurately as a finite number, zero, or undefined.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
