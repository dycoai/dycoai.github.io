+++
title = "Set of All Points in a Plane"
description = ""
date = 2026-12-26T05:52:53-08:00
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
subjects = ["geometry","set-theory","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
The set of all points in a plane is represented in a Cartesian coordinate system as the set of all ordered pairs of real numbers, written in set notation as \( \mathbb{R}^2 = \{(x, y) \mid x \in \mathbb{R},\ y \in \mathbb{R}\} \), where \( x \) is the horizontal coordinate measured from the vertical axis and \( y \) is the vertical coordinate measured from the horizontal axis—and there is a one-to-one correspondence between points in the plane and ordered pairs of real numbers, since every point is assigned exactly one ordered pair \( (x, y) \) and every ordered pair determines exactly one point, which is what allows geometric objects such as lines, circles, and parabolas to be described by equations in \( x \) and \( y \), as shown through examples of a finite collection of points and the horizontal line \( y = 4 \) represented as sets of ordered pairs, and of the circle \( x^2 + y^2 = 9 \) and the vertical line \( x = 2 \) represented as subsets of \( \mathbb{R}^2 \) whose intersection is the two points \( (2, \sqrt{5}) \) and \( (2, -\sqrt{5}) \).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The set of all points in a plane is represented in a Cartesian coordinate system as the set of all ordered pairs of real numbers, written in set notation as

\[
\mathbb{R}^2 = \{(x, y) \mid x \in \mathbb{R},\ y \in \mathbb{R}\}
\]

where \(\mathbb{R}^2\) denotes the plane, \(x\) is the horizontal coordinate measured from the vertical axis, and \(y\) is the vertical coordinate measured from the horizontal axis. There is a one-to-one correspondence between points in the plane and ordered pairs of real numbers: every point in the plane is assigned exactly one ordered pair \((x, y)\), and every ordered pair of real numbers determines exactly one point in the plane. This correspondence is what allows geometric objects such as lines, circles, and parabolas to be described by equations in \(x\) and \(y\), and it is the foundation for graphing in the coordinate plane.

**Example 1: representing a finite collection of points and a line as sets of ordered pairs.** Consider the three points \((1, 2)\), \((-3, 0)\), and \((0, 5)\), and the horizontal line \(y = 4\). As a set of ordered pairs, the three points form the set

\[
\{(1, 2),\ (-3, 0),\ (0, 5)\}
\]

which contains three elements of \(\mathbb{R}^2\), each corresponding to exactly one point in the plane. The horizontal line \(y = 4\) is the infinite set of ordered pairs

\[
\{(x, 4) \mid x \in \mathbb{R}\}
\]

which contains every point whose vertical coordinate is 4, showing that a line corresponds to a set of ordered pairs with a fixed relationship between \(x\) and \(y\), and every pair in the set determines a distinct point on the line.

**Example 2: representing a circle and a vertical line as sets of ordered pairs.** Consider the circle of radius 3 centered at the origin and the vertical line \(x = 2\). In set notation the circle is

\[
\{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 = 9\}
\]

which contains every point whose distance from the origin is 3, such as \((3, 0)\), \((0, 3)\), and \((-3, 0)\), and each ordered pair satisfying the equation corresponds to exactly one point on the circle. The vertical line \(x = 2\) is

\[
\{(x, y) \in \mathbb{R}^2 \mid x = 2\}
\]

which contains every point whose horizontal coordinate is 2, such as \((2, 0)\), \((2, 5)\), and \((2, -1)\), and every pair in the set determines a distinct point on the line. The two sets intersect where both conditions hold, at the points satisfying \(x = 2\) and \(x^2 + y^2 = 9\), namely \((2, \sqrt{5})\) and \((2, -\sqrt{5})\), showing how equations in \(x\) and \(y\) select subsets of \(\mathbb{R}^2\) corresponding to geometric figures.

In both examples the plane was represented as the set \(\mathbb{R}^2\) of all ordered pairs of real numbers, and each geometric figure corresponded to a subset of \(\mathbb{R}^2\) determined by an equation or condition on the coordinates. Finite collections of points formed finite sets of ordered pairs, while lines and circles formed infinite sets described by equations such as \(y = 4\), \(x = 2\), and \(x^2 + y^2 = 9\), with every ordered pair determining exactly one point and every point assigned exactly one ordered pair. The one-to-one correspondence between points and ordered pairs is what makes it possible to translate between geometry and algebra, so that shapes can be studied through equations and equations can be pictured as shapes. When this representation is applied, subsets of the plane are described accurately as sets of ordered pairs and their geometric meaning is clear.
[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
