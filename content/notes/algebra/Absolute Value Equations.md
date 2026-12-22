+++
title = "Absolute Value Equations"
description = ""
date = 2026-12-21T05:51:31-08:00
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
Understand what an absolute value equation is—an equation in which the variable appears inside absolute value bars—and how to solve it by splitting \(|A| = B\) into the two equations \(A = B\) and \(A = -B\), solving each separately, enforcing the sign condition on the right side, and checking every candidate in the original equation, as shown through worked examples.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An absolute value equation is an equation in which the variable appears inside absolute value bars, such as \(|x|\) or \(|2x - 3|\), and its mathematical structure is a statement that an absolute value expression equals a constant or another expression. The defining characteristic is that an absolute value measures distance from zero, so an equation of the form \(|A| = k\) with \(k > 0\) splits into two separate equations, \(A = k\) and \(A = -k\), while \(|A| = 0\) gives the single equation \(A = 0\) and \(|A| = k\) with \(k < 0\) has no solution because distance cannot be negative. This splitting produces up to two solutions, and each must be checked in the original equation.

**Example 1: an absolute value equation with a positive constant.** Solve

\[
|x - 4| = 7
\]

Step 1 — Split the absolute value into two equations. Since the right side is positive, the expression inside the bars can equal either 7 or \( -7 \):

\[
x - 4 = 7 \qquad \text{or} \qquad x - 4 = -7
\]

Step 2 — Solve each equation separately. Adding 4 to both sides of the first gives \(x = 11\), and adding 4 to both sides of the second gives \(x = -3\).

Step 3 — Check each candidate in the original equation. Substituting \(x = 11\) gives \(|11 - 4| = |7| = 7\), which matches, and substituting \(x = -3\) gives \(|-3 - 4| = |-7| = 7\), which also matches. So both values are valid solutions, and the solution set is

\[
\{-3, 11\}
\]

**Example 2: an absolute value equation with an expression on the right side.** Solve

\[
|2x + 1| = x + 4
\]

Step 1 — Check the sign condition on the right side. An absolute value is never negative, so the right side must satisfy \(x + 4 \geq 0\), meaning \(x \geq -4\), which every candidate must meet.

Step 2 — Split into two equations. The expression inside the bars can equal \(x + 4\) or \(-(x + 4)\):

\[
2x + 1 = x + 4 \qquad \text{or} \qquad 2x + 1 = -(x + 4)
\]

Step 3 — Solve the first equation. Subtracting \(x\) from both sides and subtracting 1 from both sides gives

\[
x = 3
\]

Step 4 — Solve the second equation. Distributing the negative gives \(2x + 1 = -x - 4\), and adding \(x\) to both sides and subtracting 1 from both sides gives \(3x = -5\), so

\[
x = -\frac{5}{3}
\]

Step 5 — Check both candidates. Substituting \(x = 3\) gives \(|2(3) + 1| = |7| = 7\) on the left and \(3 + 4 = 7\) on the right, so \(x = 3\) is valid. Substituting \(x = -\frac{5}{3}\) gives \(|2(-5/3) + 1| = |-10/3 + 3/3| = |-7/3| = 7/3\) on the left and \(-5/3 + 4 = -5/3 + 12/3 = 7/3\) on the right, so \(x = -\frac{5}{3}\) is also valid. Both satisfy \(x \geq -4\), so the solution set is

\[
\left\{-\frac{5}{3}, \ 3\right\}
\]

In both examples the absolute value equation is handled by splitting \(|A| = B\) into the two equations \(A = B\) and \(A = -B\), solving each separately, and checking every candidate in the original equation. Checking is essential because one of the split equations can produce a candidate that does not satisfy the original absolute value statement, especially when the right side is an expression rather than a constant. The sign condition on the right side must also be met, since an absolute value cannot equal a negative quantity. When these steps are followed, absolute value equations are solved accurately and extraneous candidates are eliminated.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
