+++
title = "Absolute Value Functions"
description = ""
date = 2026-12-24T09:03:42-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
An absolute value function is built around the absolute value operation, which returns a number's distance from zero regardless of direction, so its output is never negative; its basic form is \( f(x) = |x| \) and its general transformed form is \( f(x) = a|x - h| + k \), where \( a \) stretches, compresses, or reflects the graph vertically, \( h \) shifts it horizontally, and \( k \) shifts it vertically, producing a V-shaped graph with vertex at \( (h, k) \) and symmetry about the line \( x = h \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An absolute value function is a function built around the absolute value operation, which returns the distance of a number from zero regardless of direction, so the output is never negative. The basic form is

\[
f(x) = |x|
\]

and the general transformed form is

\[
f(x) = a|x - h| + k
\]

where \(a\) stretches or compresses the graph vertically and flips it when negative, \(h\) shifts it left or right, and \(k\) shifts it up or down. The absolute value operation determines the behavior by turning every negative input into its positive counterpart, which makes the basic graph a V shape with its corner at the origin: one straight arm slopes down to the corner from the left and the other slopes up from the corner to the right. The corner, or vertex, of the transformed graph sits at \((h, k)\), and the graph is symmetric about the vertical line \(x = h\).

**Example 1: Evaluating and graphing the basic absolute value function.** Consider \(f(x) = |x|\). First, evaluate at a positive input:

\[
f(3) = |3| = 3
\]

Second, evaluate at the corresponding negative input:

\[
f(-3) = |-3| = 3
\]

so positive and negative inputs of the same size give the same output, which is the symmetry about the vertical axis. Third, evaluate at zero:

\[
f(0) = |0| = 0
\]

which places the corner at the origin. Fourth, note the shape from these points: the graph passes through \((-3, 3)\), \((0, 0)\), and \((3, 3)\), forming a V with straight arms of slope \(-1\) on the left and \(1\) on the right. The variable \(x\) is the input, and the absolute value bars ensure the output is its distance from zero.

**Example 2: A transformed absolute value function.** Consider

\[
g(x) = -2|x - 1| + 4
\]

First, identify the vertex from the form \(a|x - h| + k\) with \(a = -2\), \(h = 1\), and \(k = 4\):

\[
\text{vertex} = (h, k) = (1, 4)
\]

Second, determine the direction from the sign of \(a\). Since \(a = -2\) is negative, the V opens downward rather than upward, so the vertex is a maximum point. Third, evaluate at a point one unit to the right of the vertex, \(x = 2\):

\[
g(2) = -2|2 - 1| + 4 = -2(1) + 4 = 2
\]

Fourth, evaluate at the symmetric point one unit to the left, \(x = 0\):

\[
g(0) = -2|0 - 1| + 4 = -2(1) + 4 = 2
\]

Fifth, evaluate at the \(y\)-intercept, which is the same \(x = 0\) value, giving \((0, 2)\). Sixth, note the stretch: the factor \(2\) makes the arms steeper than the basic V, so each step away from the vertex drops the graph by \(2\) units instead of \(1\). The graph is a downward-opening V with its peak at \((1, 4)\), passing through \((0, 2)\) and \((2, 2)\), symmetric about the line \(x = 1\).

These functions hold under clear conditions. The absolute value operation always produces a nonnegative result, so the basic graph lies entirely on or above the horizontal axis, and the transformed graph lies entirely on or below the line \(y = k\) when \(a\) is negative. The vertex sits at \((h, k)\) and is the minimum when \(a > 0\) and the maximum when \(a < 0\), and the graph is symmetric about the vertical line \(x = h\) in every case. The arms are straight lines with slopes \(a\) on the right and \(-a\) on the left, so the magnitude of \(a\) controls steepness and its sign controls direction. The domain is all real numbers, since every real input has an absolute value, while the range is \(y \ge k\) for \(a > 0\) and \(y \le k\) for \(a < 0\). Finally, the absolute value bars must be isolated before reading off the vertex or solving related equations, since a coefficient or added term outside the bars changes the shape and position of the V.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
