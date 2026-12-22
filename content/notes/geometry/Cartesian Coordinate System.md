+++
title = "Cartesian Coordinate System"
description = ""
date = 2026-12-19T20:27:54-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the Cartesian coordinate system is and how its two perpendicular axes, origin, and quadrants let every point in a plane be located by an ordered pair, and explore this structure through worked examples that show how to plot a point and identify its quadrant, and how to use coordinates to find a midpoint and a distance.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The Cartesian coordinate system is a way of locating points in a plane using two perpendicular number lines called axes that cross at a point called the origin. The horizontal axis is the x-axis and the vertical axis is the y-axis, and together they divide the plane into four regions called quadrants, numbered counterclockwise starting from the upper right. A point is represented by an ordered pair

\[
(x, y)
\]

where \( x \) is the horizontal coordinate, telling how far to move left or right from the origin, and \( y \) is the vertical coordinate, telling how far to move up or down. The origin is written as \( (0, 0) \), positive \( x \) values lie to the right, negative \( x \) values lie to the left, positive \( y \) values lie above, and negative \( y \) values lie below, so the two coordinates together uniquely identify every point in the plane.

**Worked example 1: locating the point \( (3, -2) \) and identifying its quadrant.**

Step 1 — Read the coordinates. The ordered pair is \( (3, -2) \), so the horizontal coordinate is \( x = 3 \) and the vertical coordinate is \( y = -2 \).

Step 2 — Move along the x-axis. Starting at the origin \( (0, 0) \), move 3 units to the right because \( x = 3 \) is positive.

Step 3 — Move parallel to the y-axis. From that position, move 2 units down because \( y = -2 \) is negative, arriving at the point

\[
(3, -2)
\]

Step 4 — Identify the quadrant. The point has positive \( x \) and negative \( y \), so it lies in the fourth quadrant, the lower-right region of the plane.

**Worked example 2: finding the midpoint and distance between \( (-1, 2) \) and \( (5, 6) \).**

Step 1 — Identify the two points. The points are \( (-1, 2) \) and \( (5, 6) \), so \( x_1 = -1 \), \( y_1 = 2 \), \( x_2 = 5 \), and \( y_2 = 6 \).

Step 2 — Find the midpoint using the midpoint formula. The midpoint is the average of the coordinates:

\[
\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right) = \left(\frac{-1 + 5}{2}, \frac{2 + 6}{2}\right) = \left(\frac{4}{2}, \frac{8}{2}\right) = (2, 4)
\]

so the midpoint is \( (2, 4) \), the point halfway between the two given points.

Step 3 — Find the distance using the distance formula. The distance between the points is

\[
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \sqrt{(5 - (-1))^2 + (6 - 2)^2} = \sqrt{6^2 + 4^2} = \sqrt{36 + 16} = \sqrt{52}
\]

which simplifies to

\[
d = 2\sqrt{13}
\]

Step 4 — Interpret the results. The midpoint \( (2, 4) \) lies exactly halfway between the points, and the distance \( 2\sqrt{13} \) is the straight-line length between them, showing how the coordinate system supports both location and measurement.

In both examples the coordinates are read as horizontal and vertical moves from the origin, and the quadrant is identified by the signs of \( x \) and \( y \). The midpoint formula averages the coordinates, and the distance formula applies the Pythagorean theorem to the horizontal and vertical differences, so the coordinate system turns geometric questions into arithmetic. Points on the axes have one coordinate equal to zero, and the origin has both coordinates zero. When these ideas are applied, any point in the plane can be located, its quadrant identified, and distances and midpoints computed directly from its coordinates.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
