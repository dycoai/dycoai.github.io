+++
title = "Axis of Symmetry"
description = ""
date = 2026-12-07T13:08:53+08:00
draft = false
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
Understand what an axis of symmetry is—a straight line about which a geometric figure is symmetric, such that reflecting the figure across the line leaves it unchanged and produces two mirror-image halves. Recognize that corresponding points on opposite sides of the axis are equidistant from it, that the axis is the perpendicular bisector of the segment connecting each pair of corresponding points, and that points lying on the axis remain unchanged under reflection. Understand how to identify and verify an axis of symmetry and recognize that geometric figures may have one, multiple, infinitely many, or no axes of symmetry, as shown through examples of a quadratic parabola with a vertical axis passing through its vertex and a comparison of a circle, a non-square rectangle, and a scalene triangle with different numbers of symmetry axes.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An axis of symmetry is a straight line that divides a figure into two mirror-image halves, so that folding the figure along that line makes the two halves coincide. Geometrically, for every point $P$ on the figure that does not lie on the axis, there is a matching point $P'$ on the opposite side, and the axis is the perpendicular bisector of the segment $PP'$. Every point lying on the axis is its own mirror image. The matching points sit at equal distances from the axis and on the same perpendicular, which is why the two halves look like reflections of each other across the line. The axis itself is not required to pass through the figure's interior, and some figures have no axis of symmetry while others have several. In coordinates, if the axis is the vertical line $x = c$, then a point $(x, y)$ has its mirror partner $(2c - x, y)$; if the axis is the horizontal line $y = c$, then a point $(x, y)$ has its mirror partner $(x, 2c - y)$. A figure is said to be symmetric about the axis when reflecting every point this way produces the same figure again.

**Example 1: the axis of symmetry of a parabola.** The graph of the quadratic function $y = x^2 - 6x + 5$ is an upward-opening parabola, and its axis of symmetry is the vertical line that passes through its vertex. The x-coordinate of the vertex is found from

$$
x = -\frac{b}{2a} = -\frac{-6}{2(1)} = 3
$$

so the axis of symmetry is the line $x = 3$. Checking pairs of points confirms the mirror behavior: at $x = 2$ the output is $y = 4 - 12 + 5 = -3$, and at $x = 4$ the output is $y = 16 - 24 + 5 = -3$. The two points $(2, -3)$ and $(4, -3)$ are the same distance from the line $x = 3$, one on each side, and at the same height, which is exactly the mirror-image relationship the axis of symmetry describes. Every point on the parabola has such a partner, and the vertex $(3, -4)$ lies on the axis itself and is its own mirror image.

**Example 2: multiple axes of symmetry in a circle and a rectangle, and a figure with none.** A circle has infinitely many axes of symmetry: every straight line through its center is an axis, because reflecting the circle across any such line leaves it unchanged. A rectangle that is not a square has exactly two axes of symmetry, each passing through the midpoints of a pair of opposite sides. These axes are perpendicular to each other and intersect at the center of the rectangle. If the rectangle is drawn with its sides parallel to the coordinate axes, those two lines appear vertical and horizontal, but a rotated rectangle still has exactly two axes, and they simply tilt with the rectangle. By contrast, a scalene triangle with three unequal sides has no axis of symmetry at all, because no line can split it into two matching halves. The circle and rectangle show that a single figure can have more than one axis, while the scalene triangle shows that symmetry about an axis is not automatic. In each case the test is the same: fold along the line and check whether every point lands on another point of the figure, with points on the line itself staying fixed.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
