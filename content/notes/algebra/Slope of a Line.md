+++
title = "Slope of a Line"
description = ""
date = 2026-12-20T09:07:00-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the slope of a line is—the ratio of vertical change to horizontal change between any two points—and how its sign and value describe a line's direction and steepness, and explore this concept through worked examples that show how to label the points, compute the rise and run, form the ratio, and simplify it while handling negative coordinates carefully.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The slope of a line is a number that measures how steeply the line rises or falls, defined as the ratio of the vertical change to the horizontal change between any two points on the line. For two points \((x_1, y_1)\) and \((x_2, y_2)\) on the line, the slope \(m\) is given by

\[
m = \frac{y_2 - y_1}{x_2 - x_1}
\]

where \(y_2 - y_1\) is the vertical change, often called the rise, and \(x_2 - x_1\) is the horizontal change, often called the run. The ratio rise/run is the same for any pair of points chosen on the same line, which is what makes the slope a fixed property of the line rather than of the particular points used. A positive slope means the line rises from left to right, a negative slope means it falls, a zero slope means it is horizontal, and an undefined slope, occurring when \(x_2 - x_1 = 0\), means it is vertical.

**Example 1: Finding the slope from two points.** Find the slope of the line through the points \((2, 3)\) and \((6, 11)\). First, label the coordinates so the formula can be applied without confusion:

\[
(x_1, y_1) = (2, 3), \qquad (x_2, y_2) = (6, 11)
\]

Second, compute the vertical change by subtracting the \(y\)-coordinates:

\[
y_2 - y_1 = 11 - 3 = 8
\]

Third, compute the horizontal change by subtracting the \(x\)-coordinates:

\[
x_2 - x_1 = 6 - 2 = 4
\]

Fourth, form the ratio of vertical change to horizontal change:

\[
m = \frac{8}{4}
\]

Fifth, simplify the fraction:

\[
m = 2
\]

The slope is \(2\), which is positive, so the line rises from left to right, gaining \(2\) units vertically for every \(1\) unit it moves horizontally.

**Example 2: Finding the slope with negative coordinates.** Find the slope of the line through the points \((-1, 5)\) and \((3, -3)\). First, label the coordinates:

\[
(x_1, y_1) = (-1, 5), \qquad (x_2, y_2) = (3, -3)
\]

Second, compute the vertical change:

\[
y_2 - y_1 = -3 - 5 = -8
\]

Third, compute the horizontal change:

\[
x_2 - x_1 = 3 - (-1) = 3 + 1 = 4
\]

Fourth, form the ratio:

\[
m = \frac{-8}{4}
\]

Fifth, simplify:

\[
m = -2
\]

The slope is \(-2\), which is negative, so the line falls from left to right, dropping \(2\) units vertically for every \(1\) unit it moves horizontally. Notice that the subtraction \(3 - (-1)\) required adding the opposite, a common place where sign errors occur.

These calculations hold under clear conditions. The points chosen must be distinct, since using the same point twice gives \(0/0\), which is undefined rather than a slope. The order of subtraction must be consistent—both coordinates subtracted in the same direction, either second minus first or first minus second—because reversing one subtraction but not the other flips the sign of the slope incorrectly. The denominator \(x_2 - x_1\) must not be zero; if it is, the line is vertical and its slope is undefined rather than infinite in the ordinary arithmetic sense. The slope is the same no matter which two points on the line are selected, so any pair works, and the sign of the result tells the direction of the line while the absolute value tells its steepness. Finally, the formula with solidus notation \(m = (y_2 - y_1)/(x_2 - x_1)\) is convenient for inline use, but the centered fraction form is clearer when the calculation is carried out step by step.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
