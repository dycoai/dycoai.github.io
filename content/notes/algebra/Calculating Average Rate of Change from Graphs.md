+++
title = "Calculating Average Rate of Change from Graphs"
description = ""
date = 2026-12-26T11:17:29-08:00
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
variation = "procedure"
subjects = ["algebra","geometry","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand how to calculate the average rate of change of a function from its graph by choosing two points with distinct \( x \)-coordinates, reading their coordinates, and computing the slope of the secant line through them as \( \frac{y_2 - y_1}{x_2 - x_1} \)—the ratio of the change in \( y \) to the change in \( x \), whose sign indicates whether the function increases or decreases on average and whose steepness indicates how fast—as shown through examples reading points from the graph of a line and from the graph of a parabola over two intervals.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Calculating the average rate of change of a function from its graph means choosing two points on the graph with distinct x-coordinates, reading their coordinates from the graph, and computing the slope of the secant line through them using the ratio of the change in y to the change in x. The procedure is to identify the two points \((x_1, y_1)\) and \((x_2, y_2)\) on the graph, read or estimate their coordinates, form the differences \(y_2 - y_1\) and \(x_2 - x_1\) in the same order, and divide to get

\[
\frac{y_2 - y_1}{x_2 - x_1}
\]

which is the slope of the secant line joining the two points and equals the average rate of change of the function over the interval from \(x_1\) to \(x_2\). The sign of the slope indicates whether the function increases or decreases on average, and the steepness indicates how fast, so the graph converts the average rate of change into a visual comparison of rise over run.

**Worked example 1: average rate of change from the graph of a linear function.** The graph of \(f(x) = 2x + 1\) is a straight line that passes through the labeled points \((1, 3)\) and \((4, 9)\). Calculate the average rate of change between \(x = 1\) and \(x = 4\) from the graph.

Step 1 — Read the coordinates of the two labeled points. The first point is \((x_1, y_1) = (1, 3)\) and the second point is \((x_2, y_2) = (4, 9)\).

Step 2 — Compute the change in the y-values from the graph:

\[
y_2 - y_1 = 9 - 3 = 6
\]

which is the vertical rise between the two points.

Step 3 — Compute the change in the x-values from the graph:

\[
x_2 - x_1 = 4 - 1 = 3
\]

which is the horizontal run between the two points.

Step 4 — Compute the slope of the secant line:

\[
\frac{y_2 - y_1}{x_2 - x_1} = \frac{6}{3} = 2
\]

so the average rate of change is \(2\), meaning the line rises 2 units for every 1 unit to the right. Because the graph is a straight line, the secant line coincides with the graph itself and the average rate of change is the constant slope \(2\) over every interval, matching the coefficient of \(x\) in the formula.

**Worked example 2: average rate of change from the graph of a quadratic function over two intervals.** The graph of \(f(x) = x^2\) is a parabola with labeled points \((-1, 1)\), \((0, 0)\), \((1, 1)\), \((2, 4)\), and \((3, 9)\). Calculate the average rate of change between \(x = 0\) and \(x = 1\), and between \(x = 1\) and \(x = 3\), from the graph.

Step 1 — Read the coordinates for the first interval. The points are \((x_1, y_1) = (0, 0)\) and \((x_2, y_2) = (1, 1)\).

Step 2 — Compute the slope of the secant line for the first interval:

\[
\frac{y_2 - y_1}{x_2 - x_1} = \frac{1 - 0}{1 - 0} = \frac{1}{1} = 1
\]

so the average rate of change between \(x = 0\) and \(x = 1\) is \(1\), and the secant line through \((0, 0)\) and \((1, 1)\) rises with slope \(1\).

Step 3 — Read the coordinates for the second interval. The points are \((x_1, y_1) = (1, 1)\) and \((x_2, y_2) = (3, 9)\).

Step 4 — Compute the slope of the secant line for the second interval:

\[
\frac{y_2 - y_1}{x_2 - x_1} = \frac{9 - 1}{3 - 1} = \frac{8}{2} = 4
\]

so the average rate of change between \(x = 1\) and \(x = 3\) is \(4\), and the secant line through \((1, 1)\) and \((3, 9)\) is noticeably steeper than the first secant line.

Step 5 — Interpret the comparison from the graph. The average rate of change increased from \(1\) to \(4\) over the two intervals, which is visible on the graph as the parabola curving upward and becoming steeper as \(x\) increases. The secant line over the later interval has a greater slope than the secant line over the earlier interval, reflecting the increasing steepness of the graph.

In both examples the average rate of change was calculated from the graph by reading the coordinates of two points and computing the slope of the secant line through them. For the line \(f(x) = 2x + 1\) the points \((1, 3)\) and \((4, 9)\) gave the slope \(6/3 = 2\), matching the constant slope of the line. For the parabola \(f(x) = x^2\) the points \((0, 0)\) and \((1, 1)\) gave the slope \(1\), while the points \((1, 1)\) and \((3, 9)\) gave the slope \(8/2 = 4\), showing that the average rate of change increased as the graph became steeper. The sign of the slope indicated whether the graph rose or fell on average, and the magnitude indicated the steepness of the secant line. When the coordinates are read and the slope of the secant line is computed, the average rate of change of a function from its graph is found accurately and interpreted visually.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
