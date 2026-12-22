+++
title = "Finding the Equations of Parallel and Perpendicular Lines"
description = ""
date = 2026-12-20T10:19:52-08:00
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
Understand how to find the equation of a line that is parallel or perpendicular to a given line by first determining the given line's slope, using the same slope for a parallel line or the negative reciprocal for a perpendicular line, and then applying point-slope form and rearranging into slope-intercept form, as shown through worked examples that handle fractional slopes and verify both the slope relationship and the given point.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Finding the equations of parallel and perpendicular lines means writing the equation of a new line that has a specified relationship to a given line and passes through a given point. The procedure is to first find the slope of the given line by rewriting it in slope-intercept form or reading its slope directly, then determine the needed slope: for a parallel line use the same slope, and for a perpendicular line use the negative reciprocal of the given slope, so the two slopes multiply to \( -1 \). With the new slope and the given point, substitute into point-slope form and simplify to slope-intercept form. The purpose is to describe a line that never meets the given line, in the parallel case, or that crosses it at a right angle, in the perpendicular case, using the slope relationships that guarantee those geometric conditions.

**Worked example 1: finding the equation of a parallel line.** Find the equation of the line parallel to \( y = \frac{1}{2}x - 3 \) that passes through the point \( (4, 5) \).

Step 1 — Identify the slope of the given line. Comparing \( y = \frac{1}{2}x - 3 \) with \( y = mx + b \) gives \( m = \frac{1}{2} \).

Step 2 — Use the same slope for the parallel line. A parallel line must have the same slope, so the new line has slope \( m = \frac{1}{2} \).

Step 3 — Substitute the slope and the given point into point-slope form. With \( m = \frac{1}{2} \), \( x_1 = 4 \), and \( y_1 = 5 \):

\[
y - 5 = \frac{1}{2}(x - 4)
\]

Step 4 — Distribute and solve for \( y \). Distributing gives

\[
y - 5 = \frac{1}{2}x - 2
\]

and adding 5 to both sides gives

\[
y = \frac{1}{2}x + 3
\]

Step 5 — Check the parallel relationship. The new line has slope \( \frac{1}{2} \), the same as the given line, and a different y-intercept, so it is parallel to \( y = \frac{1}{2}x - 3 \) and passes through \( (4, 5) \), since \( \frac{1}{2}(4) + 3 = 5 \).

**Worked example 2: finding the equation of a perpendicular line.** Find the equation of the line perpendicular to \( 2x + 5y = 10 \) that passes through the point \( (4, -1) \).

Step 1 — Find the slope of the given line. Rewrite \( 2x + 5y = 10 \) in slope-intercept form by solving for \( y \):

\[
5y = -2x + 10 \quad \Rightarrow \quad y = -\frac{2}{5}x + 2
\]

so the slope of the given line is \( m = -\frac{2}{5} \).

Step 2 — Find the perpendicular slope. The negative reciprocal of \( -\frac{2}{5} \) is \( \frac{5}{2} \), since multiplying gives

\[
\left(-\frac{2}{5}\right)\left(\frac{5}{2}\right) = -1
\]

so the perpendicular line has slope \( m = \frac{5}{2} \).

Step 3 — Substitute the perpendicular slope and the given point into point-slope form. With \( m = \frac{5}{2} \), \( x_1 = 4 \), and \( y_1 = -1 \):

\[
y - (-1) = \frac{5}{2}(x - 4)
\]

which simplifies to

\[
y + 1 = \frac{5}{2}(x - 4)
\]

Step 4 — Distribute and solve for \( y \). Distributing gives

\[
y + 1 = \frac{5}{2}x - 10
\]

and subtracting 1 from both sides gives

\[
y = \frac{5}{2}x - 11
\]

Step 5 — Check the perpendicular relationship and the point. The new slope \( \frac{5}{2} \) is the negative reciprocal of \( -\frac{2}{5} \), so the lines are perpendicular, and substituting \( x = 4 \) gives \( \frac{5}{2}(4) - 11 = 10 - 11 = -1 \), matching the given point \( (4, -1) \).

In both examples the procedure is the same: find the slope of the given line, choose the same slope for a parallel line or the negative reciprocal for a perpendicular line, substitute the new slope and the given point into point-slope form, and simplify to slope-intercept form. The parallel and perpendicular conditions are then checked by comparing the slopes, and the point is checked by substitution. Vertical and horizontal lines form a special case, since a line perpendicular to a horizontal line is vertical and has undefined slope. When these steps are followed, the equations of parallel and perpendicular lines are found accurately and verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
