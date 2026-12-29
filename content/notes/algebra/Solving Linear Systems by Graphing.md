+++
title = "Solving Linear Systems by Graphing"
description = ""
date = 2026-12-29T08:54:27-08:00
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
subjects = ["algebra","geometry","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that to solve a system of two linear equations in two variables by graphing, you graph both equations on the same coordinate plane using clearly labeled axes and then find the point or points where the graphs intersect—since each equation represents a line and a point \((x, y)\) lies on a line exactly when its coordinates satisfy that equation, an intersection point satisfies both equations at once and is therefore a solution of the system. Recognize that the possible solution sets depend on the relationship between the lines: if the lines intersect at exactly one point, the system has exactly one solution; if the lines are parallel and distinct, they never meet, so the system has no solution; and if the two equations describe the same line, the lines coincide, so every point on that line is a solution and the system has infinitely many solutions. Apply the procedure by plotting each line from two points, reading the intersection (or observing that there is none) to state the solution from the graph, and then using algebra only to verify the graphical result.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
To solve a system of two linear equations in two variables by graphing, graph both equations on the same coordinate plane using clearly labeled axes, then find the point or points where the graphs intersect. Each equation represents a line, and a point \((x, y)\) lies on a line exactly when its coordinates satisfy that equation, so a point of intersection satisfies both equations at once and is therefore a solution of the system. The possible solution sets depend on the relationship between the lines: if the lines intersect at exactly one point, the system has exactly one solution; if the lines are parallel and distinct, they never meet, so the system has no solution; and if the two equations describe the same line, the lines coincide, so every point on that line is a solution and the system has infinitely many solutions.

**Example 1: Solving a system whose lines intersect at one point.** Suppose the system is

\[
y = x + 1
\]

and

\[
y = -x + 5.
\]

First graph each equation on clearly labeled axes by plotting two points and drawing the line through them. For \(y = x + 1\), plot the \(y\)-intercept \((0, 1)\) and a second point such as \((1, 2)\), then draw the line. For \(y = -x + 5\), plot the \(y\)-intercept \((0, 5)\) and a second point such as \((1, 4)\), then draw the line. Next read the graph to find where the two lines cross: the intersection is at the point \((2, 3)\), so the solution is \(x = 2\), \(y = 3\). Finally verify the result algebraically by substituting the point into both equations: for the first, \(y = x + 1\) gives \(3 = 2 + 1 = 3\), and for the second, \(y = -x + 5\) gives \(3 = -2 + 5 = 3\). Both check, confirming that the graph's intersection point \((2, 3)\) is the solution of the system.

**Example 2: Solving a system whose lines are parallel.** Suppose the system is

\[
y = 2x + 1
\]

and

\[
y = 2x - 3.
\]

First graph each equation on clearly labeled axes by plotting two points and drawing the line through them. For \(y = 2x + 1\), plot the \(y\)-intercept \((0, 1)\) and a second point such as \((1, 3)\), then draw the line. For \(y = 2x - 3\), plot the \(y\)-intercept \((0, -3)\) and a second point such as \((1, -1)\), then draw the line. Next read the graph to find an intersection: the two lines are parallel and never cross, so the graph shows no point of intersection and the system has no solution. Finally verify the result algebraically by setting the expressions for \(y\) equal:

\[
2x + 1 = 2x - 3.
\]

Subtract \(2x\) from both sides:

\[
1 = -3.
\]

This statement is false, confirming that the equations have no common solution, which agrees with the graph showing parallel lines. In both examples, the graph is the primary method: you plot each line, read the intersection (or observe that there is none), state the solution from the graph, and then use algebra only to verify the graphical result.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
