+++
title = "Finding the Equation of a Line"
description = ""
date = 2026-12-20T10:10:44-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to find the equation of a line by determining its slope from the given information—whether a slope and intercept, a slope and a point, two points, or a parallel or perpendicular relationship—and then writing the equation in point-slope form and rearranging it into slope-intercept form, as shown through worked examples that handle whole-number and fractional slopes and check the result against known points.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Finding the equation of a line means determining the algebraic rule that describes all points on the line, usually in slope-intercept form \( y = mx + b \) or point-slope form \( y - y_1 = m(x - x_1) \). The procedure depends on what information is given: if the slope and y-intercept are known, write \( y = mx + b \) directly; if the slope and a point are known, use point-slope form; if two points are known, first compute the slope with the slope formula and then use point-slope form; and if the line is parallel or perpendicular to another line, find the needed slope from the given line before using point-slope form. The purpose is to produce a single equation that represents every point on the line, which can then be used to graph the line, predict values, or solve related problems.

**Worked example 1: finding the equation of a line from two points.** Find the equation of the line passing through \( (1, 4) \) and \( (3, 10) \).

Step 1 — Compute the slope. Use the slope formula with \( x_1 = 1 \), \( y_1 = 4 \), \( x_2 = 3 \), and \( y_2 = 10 \):

\[
m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{10 - 4}{3 - 1} = \frac{6}{2} = 3
\]

so the slope is \( m = 3 \).

Step 2 — Substitute the slope and one point into point-slope form. Using the point \( (1, 4) \) gives

\[
y - 4 = 3(x - 1)
\]

Step 3 — Rewrite in slope-intercept form. Distribute the slope:

\[
y - 4 = 3x - 3
\]

and add 4 to both sides:

\[
y = 3x + 1
\]

Step 4 — Check with the second point. Substituting \( x = 3 \) gives \( y = 3(3) + 1 = 10 \), matching the given point \( (3, 10) \), so the equation \( y = 3x + 1 \) is correct.

**Worked example 2: finding the equation of a line with a given slope through a point with a fractional slope.** Find the equation of the line with slope \( m = -\frac{2}{5} \) that passes through the point \( (-3, 1) \).

Step 1 — Substitute the slope and point into point-slope form. With \( m = -\frac{2}{5} \), \( x_1 = -3 \), and \( y_1 = 1 \):

\[
y - 1 = -\frac{2}{5}(x - (-3))
\]

which simplifies to

\[
y - 1 = -\frac{2}{5}(x + 3)
\]

Step 2 — Distribute the slope. Multiply the slope by each term inside the parentheses:

\[
y - 1 = -\frac{2}{5}x - \frac{6}{5}
\]

Step 3 — Solve for \( y \). Add 1, written as \( \frac{5}{5} \), to both sides:

\[
y = -\frac{2}{5}x - \frac{6}{5} + \frac{5}{5} = -\frac{2}{5}x - \frac{1}{5}
\]

Step 4 — Check the point. Substituting \( x = -3 \) gives \( y = -\frac{2}{5}(-3) - \frac{1}{5} = \frac{6}{5} - \frac{1}{5} = \frac{5}{5} = 1 \), matching the given point \( (-3, 1) \), so the equation \( y = -\frac{2}{5}x - \frac{1}{5} \) is correct.

In both examples the procedure is the same: determine the slope from the given information, substitute the slope and a known point into point-slope form, distribute and solve for \( y \) to reach slope-intercept form, and check the result with a known point. When two points are given, the slope formula comes first; when a slope and a point are given, point-slope form can be used immediately. Fractional slopes require careful arithmetic when distributing and combining constants, and parallel or perpendicular conditions change only the step where the slope is found. When these steps are followed, the equation of any line is found accurately and checked against the given information.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
