+++
title = "Line Segment"
description = ""
date = 2026-12-27T10:52:52-08:00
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
subjects = ["geometry","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what a line segment is—the bounded portion of a straight line consisting of two endpoints \\(A\\) and \\(B\\) and all points between them, conventionally denoted by \\(\overline{AB}\\), with its length written as \\(AB\\). Recognize that a line segment has a finite length, includes both endpoints, and represents the shortest path between them, distinguishing it from a line that extends indefinitely in both directions and a ray that extends indefinitely in one direction. Understand how to determine whether a point belongs to a line segment, calculate its length using the distance between its endpoints, and identify its midpoint by averaging the corresponding endpoint coordinates, as shown through worked examples of a line segment on the real number line represented by a closed interval and a slanted line segment in the coordinate plane with a calculated length and midpoint.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A line segment is the part of a straight line that consists of two endpoints together with all the points lying between them. If the endpoints are points $A$ and $B$, the segment is written $\overline{AB}$, and its length is written $AB$ without the bar. The notation $\overline{AB}$ names the whole set of points from $A$ to $B$, including both endpoints, while a plain line such as $\overleftrightarrow{AB}$ extends forever in both directions and a ray such as $\overrightarrow{AB}$ starts at $A$ and extends forever past $B$. A line segment is bounded on both ends, has a definite finite length, and is the shortest path between its endpoints. The segment from $(x_1, y_1)$ to $(x_2, y_2)$ consists of all points on the line through those endpoints whose horizontal and vertical coordinates lie between the corresponding endpoint coordinates, inclusive. Equivalently, its points have the form

$$
(x, y) = \bigl(x_1 + t(x_2 - x_1),\; y_1 + t(y_2 - y_1)\bigr), \qquad 0 \leq t \leq 1
$$

and its length is

$$
\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

which is the distance formula applied to the two endpoints.

**Example 1: a horizontal segment on a number line.** Suppose the endpoints are $A = 1$ and $B = 5$ on the real number line. The segment is written $\overline{AB}$ and consists of every number from $1$ to $5$, including both endpoints, which in interval notation is

$$
[1, 5]
$$

The length of the segment is $AB = 5 - 1 = 4$ units. The point $3$ lies on the segment because it is between $1$ and $5$, while the point $7$ does not, because it lies beyond the endpoint $B$. This shows that the segment is bounded at both ends and includes all points between them; the ray starting at $1$ and passing through $5$ would continue past $5$ forever, but the segment stops at $5$.

**Example 2: a slanted segment in the coordinate plane.** Suppose the endpoints are $A = (1, 2)$ and $B = (4, 6)$. The segment $\overline{AB}$ consists of all points on the straight path from $A$ to $B$, including both endpoints, and its length is found from the distance formula:

$$
AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

The midpoint of the segment is the point halfway along it, found by averaging the coordinates:

$$
\left(\frac{1 + 4}{2}, \frac{2 + 6}{2}\right) = (2.5, 4)
$$

and that midpoint lies on $\overline{AB}$ because it sits between the endpoints. To see a point beyond the segment, the line through $A$ and $B$ has slope

$$
m = \frac{6 - 2}{4 - 1} = \frac{4}{3}
$$

so moving from $B$ in the same direction by $3$ units horizontally and $4$ units vertically reaches $(7, 10)$, which satisfies the same slope: $(10 - 2)/(7 - 1) = 8/6 = 4/3$. Thus $(7, 10)$ lies on the same straight line as $A$ and $B$ but beyond $B$, so it belongs to the ray $\overrightarrow{AB}$ rather than to the segment $\overline{AB}$. By contrast, the point $(5, 8)$ is not on that line at all, since $(8 - 2)/(5 - 1) = 6/4 = 3/2$, which differs from $4/3$, so it belongs to neither the segment nor the ray. This shows how the segment is the bounded portion of the line between its two endpoints, with a finite length and a well-defined midpoint.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
