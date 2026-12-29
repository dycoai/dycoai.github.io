+++
title = "Systems of Linear Equations in Two Variables"
description = ""
date = 2026-12-29T09:22:33-08:00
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
subjects = ["algebra","linear-algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a system of linear equations in two variables is a set of two or more equations involving the same two variables, where the graph of each equation is a straight line, written in general form as \(a_1 x + b_1 y = c_1\) and \(a_2 x + b_2 y = c_2\) with \(x\) and \(y\) the variables, \(a_1, b_1, c_1, a_2, b_2, c_2\) constants, and at least one of \(a_1, b_1\) and at least one of \(a_2, b_2\) nonzero. Recognize that a solution of the system is an ordered pair \((x, y)\) that satisfies every equation at the same time—geometrically, a point where all the lines meet—and that the relationship between the lines determines the solution set: intersecting lines give exactly one solution, parallel and distinct lines give no solution, and coinciding lines give infinitely many solutions. Apply the procedure by checking whether a proposed ordered pair satisfies every equation simultaneously, or by analyzing the slopes and intercepts of the lines to determine whether the system has exactly one solution, no solution, or infinitely many solutions.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A system of linear equations in two variables is a set of two or more equations involving the same two variables, where the graph of each equation is a straight line. The general form for two equations is

\[
\begin{aligned}
a_1 x + b_1 y &= c_1, \\
a_2 x + b_2 y &= c_2,
\end{aligned}
\]

where \(x\) and \(y\) are the variables and \(a_1, b_1, c_1, a_2, b_2, c_2\) are constants, with at least one of \(a_1, b_1\) and at least one of \(a_2, b_2\) nonzero. A solution of the system is an ordered pair \((x, y)\) that satisfies every equation in the system at the same time; geometrically, it is a point where all the lines meet.

**Example 1: A system with exactly one solution.** Suppose the system is

\[
\begin{aligned}
y &= x + 1, \\
y &= -x + 5.
\end{aligned}
\]

Each equation represents a line: the first has slope \(1\) and \(y\)-intercept \(1\), and the second has slope \(-1\) and \(y\)-intercept \(5\). Because the slopes are different, the lines are not parallel and intersect at exactly one point. Setting the expressions for \(y\) equal gives

\[
x + 1 = -x + 5,
\]

which simplifies to \(2x = 4\), so \(x = 2\), and then \(y = 2 + 1 = 3\). The solution set is the single ordered pair \((2, 3)\), and checking in both equations gives \(3 = 2 + 1\) and \(3 = -2 + 5\), so the pair satisfies both equations simultaneously.

**Example 2: A system with no solution.** Suppose the system is

\[
\begin{aligned}
y &= 2x + 1, \\
y &= 2x - 3.
\end{aligned}
\]

Both equations represent lines with slope \(2\), so the lines are parallel and distinct: the first has \(y\)-intercept \(1\), and the second has \(y\)-intercept \(-3\). Setting the expressions for \(y\) equal gives

\[
2x + 1 = 2x - 3,
\]

which simplifies to \(1 = -3\), a false statement. This means no ordered pair satisfies both equations at once, so the solution set is empty. In both examples, the key idea is that a solution of the system is a pair \((x, y)\) satisfying every equation simultaneously, and the relationship between the lines—intersecting, parallel and distinct, or coinciding—determines whether the system has exactly one solution, no solution, or infinitely many solutions.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
