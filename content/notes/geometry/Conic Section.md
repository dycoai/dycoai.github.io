+++
title = "Conic Section"
description = ""
date = 2026-12-25T09:05:34-08:00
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
A conic section is a curve obtained by intersecting a plane with a double cone—two identical cones meeting at a common vertex and extending infinitely in opposite directions—and the type of curve depends on the angle at which the plane cuts the cone: a plane perpendicular to the axis gives a circle, a tilted plane cutting only one cone gives an ellipse, a plane parallel to a slant side gives a parabola, and a plane cutting both cones gives a hyperbola, with degenerate conics such as a point, a single line, or two intersecting lines occurring when the plane passes through the vertex—and the principal types are described by second-degree equations in two variables, namely the circle \( (x - h)^2 + (y - k)^2 = r^2 \), the ellipse \( (x - h)^2/a^2 + (y - k)^2/b^2 = 1 \), the hyperbola \( (x - h)^2/a^2 - (y - k)^2/b^2 = 1 \), and the parabola \( (y - k)^2 = 4p(x - h) \), each standard equation revealing the center or vertex, the orientation, and the key dimensions, as shown through examples identifying a circle with center \( (3, -2) \) and radius 5 and an ellipse with center \( (-1, 4) \), a horizontal major axis of length 8, and a vertical minor axis of length 6.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A conic section is a curve obtained by intersecting a plane with a double cone, which consists of two identical cones meeting at a common vertex and extending infinitely in opposite directions, and the type of curve depends on the angle at which the plane cuts the cone. When the plane is perpendicular to the axis of the cone the intersection is a circle, when the plane is tilted but still cuts only one cone the intersection is an ellipse, when the plane is parallel to a slant side of the cone the intersection is a parabola, and when the plane cuts both cones the intersection is a hyperbola. A degenerate conic such as a point, a single line, or two intersecting lines can occur when the plane passes through the vertex, and the nondegenerate conics are described by second-degree equations in two variables.

The principal types of conic sections and their standard equations, with the center or vertex at \((h, k)\), are the circle

\[
(x - h)^2 + (y - k)^2 = r^2
\]

where \(r\) is the radius, the ellipse

\[
\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1
\]

where \(a\) and \(b\) are the semi-axis lengths and the larger denominator marks the major axis, the hyperbola

\[
\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1
\]

opening left and right or the swapped version opening up and down, where the branches approach asymptotes, and the parabola

\[
(y - k)^2 = 4p(x - h)
\]

opening left or right or the swapped version opening up and down, where \(p\) is the focal distance from the vertex to the focus. Each standard equation reveals the center or vertex, the orientation, and the key dimensions of the conic.

**Example 1: identifying a circle and its center and radius from its standard equation.** Consider

\[
(x - 3)^2 + (y + 2)^2 = 25
\]

Step 1 — Match the equation to the standard circle form. Comparing with \((x - h)^2 + (y - k)^2 = r^2\) gives \(h = 3\) and \(k = -2\), since \(y + 2 = y - (-2)\).

Step 2 — Identify the radius. The right side is \(r^2 = 25\), so \(r = 5\) because a radius is positive.

Step 3 — Interpret the conic. The equation represents a circle with center \((3, -2)\) and radius 5, and the circle is the conic obtained when a plane cuts the double cone perpendicular to its axis. Its graph passes through the points \((3, 3)\), \((3, -7)\), \((8, -2)\), and \((-2, -2)\), which are 5 units from the center in each of the four directions.

**Example 2: identifying an ellipse and its dimensions from its standard equation.** Consider

\[
\frac{(x + 1)^2}{16} + \frac{(y - 4)^2}{9} = 1
\]

Step 1 — Match the equation to the standard ellipse form. Comparing with \((x - h)^2/a^2 + (y - k)^2/b^2 = 1\) gives center \((h, k) = (-1, 4)\), with \(a^2 = 16\) so \(a = 4\) and \(b^2 = 9\) so \(b = 3\).

Step 2 — Determine the orientation. The larger denominator \(16\) is under the \(x\)-term, so the major axis is horizontal, with semi-major axis of length 4 and semi-minor axis of length 3.

Step 3 — Interpret the conic. The equation represents an ellipse with center \((-1, 4)\) that extends 4 units left and right from the center and 3 units up and down, so its vertices are at \((-1 \pm 4, 4)\), namely \((3, 4)\) and \((-5, 4)\), and its co-vertices are at \((-1, 4 \pm 3)\), namely \((-1, 7)\) and \((-1, 1)\). The ellipse is the conic obtained when a plane cuts one cone at an angle that is not perpendicular to the axis and not parallel to a slant side, producing a closed curve.

In both examples the standard equation identified the conic section and its key features directly: the circle \((x - 3)^2 + (y + 2)^2 = 25\) had center \((3, -2)\) and radius 5, and the ellipse \((x + 1)^2/16 + (y - 4)^2/9 = 1\) had center \((-1, 4)\), a horizontal major axis of length 8, and a vertical minor axis of length 6. The type of conic, its center, its orientation, and its dimensions are all read from the standard form, and each type corresponds to a particular angle at which a plane intersects the double cone. When the standard forms are recognized, a conic section is identified and its geometric features are determined accurately.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
