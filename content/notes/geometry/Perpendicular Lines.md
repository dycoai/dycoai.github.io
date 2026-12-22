+++
title = "Perpendicular Lines"
description = ""
date = 2026-12-20T10:07:46-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what perpendicular lines are—lines that intersect at a right angle and whose slopes are negative reciprocals, so their product is \( -1 \)—and explore this characteristic through worked examples that show how to check whether two lines are perpendicular by comparing their slopes, and how to write the equation of a line perpendicular to a given line through a specified point.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Perpendicular lines are two lines that intersect at a right angle, forming a 90-degree angle at their crossing point. Mathematically, two nonvertical lines are perpendicular exactly when their slopes are negative reciprocals of each other, so

\[
m_1 \cdot m_2 = -1
\]

or equivalently \( m_2 = -1/m_1 \) when \( m_1 \neq 0 \). A horizontal line with slope 0 is perpendicular to a vertical line with undefined slope, since the two meet at a right angle even though the negative-reciprocal rule does not apply to the undefined slope. Perpendicular lines always intersect at exactly one point, and their slopes have opposite signs with one being the flipped fraction of the other.

**Worked example 1: determining whether two lines are perpendicular from their equations.** Determine whether the lines \( y = 2x + 1 \) and \( y = -\frac{1}{2}x + 4 \) are perpendicular.

Step 1 — Identify the slope of the first line. Comparing \( y = 2x + 1 \) with \( y = mx + b \) gives \( m_1 = 2 \).

Step 2 — Identify the slope of the second line. Comparing \( y = -\frac{1}{2}x + 4 \) with \( y = mx + b \) gives \( m_2 = -\frac{1}{2} \).

Step 3 — Check the negative-reciprocal relationship. The negative reciprocal of \( m_1 = 2 \) is \( -1/2 \), which equals \( m_2 \), and multiplying the slopes gives

\[
m_1 \cdot m_2 = 2 \cdot \left(-\frac{1}{2}\right) = -1
\]

Step 4 — Conclude. Since the slopes multiply to \( -1 \), the two lines are perpendicular and meet at a right angle.

**Worked example 2: writing the equation of a line perpendicular to a given line through a point.** Find the equation of the line perpendicular to \( 3x - 4y = 8 \) that passes through the point \( (6, 2) \).

Step 1 — Find the slope of the given line. Rewrite \( 3x - 4y = 8 \) in slope-intercept form by solving for \( y \):

\[
-4y = -3x + 8 \quad \Rightarrow \quad y = \frac{3}{4}x - 2
\]

so the slope of the given line is \( m = \frac{3}{4} \).

Step 2 — Find the perpendicular slope. The negative reciprocal of \( \frac{3}{4} \) is \( -\frac{4}{3} \), so the perpendicular line has slope \( m = -\frac{4}{3} \).

Step 3 — Substitute the slope and the given point into the point-slope form. With \( m = -\frac{4}{3} \), \( x_1 = 6 \), and \( y_1 = 2 \):

\[
y - 2 = -\frac{4}{3}(x - 6)
\]

Step 4 — Rewrite in slope-intercept form. Distribute the slope:

\[
y - 2 = -\frac{4}{3}x + 8
\]

and add 2 to both sides:

\[
y = -\frac{4}{3}x + 10
\]

Step 5 — Check the perpendicular relationship. The slope of the new line is \( -\frac{4}{3} \), and multiplying by the original slope gives

\[
\frac{3}{4} \cdot \left(-\frac{4}{3}\right) = -1
\]

confirming that the two lines are perpendicular. So the perpendicular line has equation \( y = -\frac{4}{3}x + 10 \).

In both examples the key test for perpendicular lines is that the slopes multiply to \( -1 \), meaning each slope is the negative reciprocal of the other. Once the perpendicular slope is found, a line through a given point is written with point-slope form and simplified to slope-intercept form. Horizontal and vertical lines are perpendicular to each other as a special case, since one has slope 0 and the other has undefined slope. When these steps are followed, perpendicular lines are identified and their equations are written accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
