+++
title = "Solving Absolute Value Equations"
description = ""
date = 2026-12-21T08:07:46-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to solve an absolute value equation by isolating the absolute value, checking the sign of the quantity on the other side—where a positive quantity yields two cases, zero yields one case, and a negative quantity yields no solution—and solving each case separately before verifying every candidate in the original equation, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving an absolute value equation means finding every real value of the variable that makes an equation containing an absolute value expression true. The procedure is to isolate the absolute value on one side, check the sign of the quantity on the other side, and then split the equation into two cases: if the isolated absolute value equals a positive constant or expression, set the inside expression equal to both the positive and the negative of that quantity; if it equals zero, set the inside expression equal to zero for a single case; and if it equals a negative quantity, conclude that there is no solution. The purpose is to remove the absolute value bars while preserving every possible solution, and every candidate must be checked in the original equation because the split can produce values that do not satisfy the original statement.

**Worked example 1: an absolute value equation equated to a positive constant.** Solve

\[
|3x - 6| = 12
\]

Step 1 — Isolate the absolute value. The absolute value is already alone on the left side, so no rearrangement is needed.

Step 2 — Check the sign of the right side. The right side is 12, which is positive, so the equation splits into two cases.

Step 3 — Write the two cases:

\[
3x - 6 = 12 \qquad \text{or} \qquad 3x - 6 = -12
\]

Step 4 — Solve the first case. Adding 6 to both sides gives \(3x = 18\), and dividing by 3 gives

\[
x = 6
\]

Step 5 — Solve the second case. Adding 6 to both sides gives \(3x = -6\), and dividing by 3 gives

\[
x = -2
\]

Step 6 — Check both candidates in the original equation. Substituting \(x = 6\) gives \(|3(6) - 6| = |12| = 12\), which matches, and substituting \(x = -2\) gives \(|3(-2) - 6| = |-12| = 12\), which also matches. Both candidates are valid, and the solution set is

\[
\{-2, 6\}
\]

**Worked example 2: an absolute value equation equated to an expression that can be negative.** Solve

\[
|2x - 5| = x + 1
\]

Step 1 — Isolate the absolute value. The absolute value is already alone on the left side.

Step 2 — Account for the sign of the right side. An absolute value is never negative, so the right side must satisfy \(x + 1 \ge 0\), meaning \(x \ge -1\). Any candidate below \( -1 \) must be rejected.

Step 3 — Split into two cases, since the right side could be positive or zero:

\[
2x - 5 = x + 1 \qquad \text{or} \qquad 2x - 5 = -(x + 1)
\]

Step 4 — Solve the first case. Subtracting \(x\) from both sides and adding 5 to both sides gives

\[
x = 6
\]

Step 5 — Solve the second case. Distributing the negative gives \(2x - 5 = -x - 1\), and adding \(x\) to both sides and adding 5 to both sides gives \(3x = 4\), so

\[
x = \frac{4}{3}
\]

Step 6 — Check both candidates against the sign condition and the original equation. For \(x = 6\), the sign condition \(x \ge -1\) holds, and substituting gives \(|2(6) - 5| = |7| = 7\) on the left and \(6 + 1 = 7\) on the right, so \(x = 6\) is valid. For \(x = \frac{4}{3}\), the sign condition holds since \(\frac{4}{3} \ge -1\), and substituting gives \(|2(4/3) - 5| = |8/3 - 15/3| = |-7/3| = 7/3\) on the left and \(\frac{4}{3} + 1 = \frac{7}{3}\) on the right, so \(x = \frac{4}{3}\) is also valid. Both candidates satisfy the original equation, and the solution set is

\[
\left\{\frac{4}{3}, \ 6\right\}
\]

In both examples the absolute value is isolated and the sign of the quantity on the other side is checked first: a positive quantity produces two cases, a zero quantity produces one case, and a negative quantity produces no solution. Each case is solved separately, and every candidate is checked in the original equation and against the sign condition, since a candidate that makes the right side negative cannot satisfy the equation even if it solves one of the split equations. When these steps are followed, absolute value equations are solved accurately and extraneous candidates are rejected.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
