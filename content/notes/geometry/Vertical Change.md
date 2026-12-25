+++
title = "Vertical Change"
description = ""
date = 2026-12-26T06:37:53-08:00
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
subjects = ["geometry","algebra","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what vertical change is—the signed difference \( y_2 - y_1 \) between the \( y \)-coordinates of two points, also called the rise, which measures how far and in which direction one moves vertically from the first point to the second, with a positive value meaning the second point lies above the first, a negative value meaning it lies below, and zero meaning the two points lie on the same horizontal line—and how its sign and size help determine the slope and serve as one leg in the distance formula, as shown through examples of a positive and a reversed negative vertical change and of a zero vertical change that yields a slope of \( 0 \).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Vertical change is the signed difference between the y-coordinates of two points, written in general mathematical form as

\[
y_2 - y_1
\]

where \(y_1\) is the y-coordinate of the first point and \(y_2\) is the y-coordinate of the second point. It is also called the rise, and it measures how far and in which direction one moves vertically from the first point to the second: a positive value means the second point lies above the first, a negative value means it lies below the first, and a value of zero means the two points have the same y-coordinate and lie on the same horizontal line. The vertical change is the numerator of the slope formula, so its sign and size help determine the slope, and it is one of the two legs used in the distance formula.

**Example 1: calculating a positive vertical change and a negative vertical change.** Find the vertical change from \((1, 2)\) to \((5, 9)\), and also the vertical change from \((5, 9)\) to \((1, 2)\).

Step 1 — Identify the coordinates for the first calculation. Here \(y_1 = 2\) and \(y_2 = 9\).

Step 2 — Subtract the y-coordinates:

\[
y_2 - y_1 = 9 - 2 = 7
\]

so the vertical change from \((1, 2)\) to \((5, 9)\) is \(7\), meaning the second point lies 7 units above the first.

Step 3 — Identify the coordinates for the reversed calculation. Now \(y_1 = 9\) and \(y_2 = 2\).

Step 4 — Subtract the y-coordinates:

\[
y_2 - y_1 = 2 - 9 = -7
\]

so the vertical change from \((5, 9)\) to \((1, 2)\) is \(-7\), meaning the second point lies 7 units below the first. Reversing the order of the points reverses the sign of the vertical change, confirming that the quantity is signed and records direction as well as distance.

**Example 2: a zero vertical change and its effect on the slope.** Find the vertical change between \((2, 4)\) and \((7, 4)\), and explain what it implies for the slope of the line through the two points.

Step 1 — Identify the coordinates. Here \(y_1 = 4\) and \(y_2 = 4\).

Step 2 — Subtract the y-coordinates:

\[
y_2 - y_1 = 4 - 4 = 0
\]

so the vertical change is \(0\), meaning the two points have the same y-coordinate and lie on the same horizontal line.

Step 3 — Compute the horizontal change for comparison. The horizontal change is

\[
x_2 - x_1 = 7 - 2 = 5
\]

which is nonzero, so the two points are distinct and the line through them runs flat from left to right.

Step 4 — Interpret the effect on the slope. Applying the slope formula gives

\[
m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{0}{5} = 0
\]

so the slope is \(0\), which is a well-defined slope rather than an undefined one. The zero vertical change therefore means the line through the two points is the horizontal line \(y = 4\), and its slope is \(0\), distinguishing a horizontal line from a vertical line, which has zero horizontal change and undefined slope.

In both examples the vertical change \(y_2 - y_1\) measured the signed vertical movement from the first point to the second, giving \(7\) for the move from \((1, 2)\) to \((5, 9)\), \(-7\) for the reversed move, and \(0\) for the two points \((2, 4)\) and \((7, 4)\) that share the same y-coordinate. A positive vertical change means movement upward, a negative one means movement downward, and a zero change means the points lie on a horizontal line, which gives a slope of \(0\) rather than an undefined slope. The sign and size of the vertical change therefore carry both direction and distance information, and it serves as the rise in the slope formula and as one leg in the distance formula. When the vertical change is calculated and interpreted correctly, the direction between two points and the nature of the line through them are determined accurately.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
