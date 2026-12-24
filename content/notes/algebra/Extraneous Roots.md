+++
title = "Extraneous Roots"
description = ""
date = 2026-12-24T09:43:10-08:00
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
Understand what an extraneous root is—a candidate solution that appears after transforming an equation but does not actually satisfy the original equation, so it must be rejected—and how such roots arise when a transformation enlarges the set of possible values, such as squaring both sides, multiplying both sides by an expression that can be zero, or cancelling a factor that can be zero, as shown through examples of a squared radical equation and an equation with a denominator, where checking every candidate against the original equation and its domain identifies and rejects the extraneous roots.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An extraneous root is a candidate solution that appears after transforming an equation but does not actually satisfy the original equation, so it must be rejected. Extraneous roots arise when a transformation enlarges the set of possible values, such as squaring both sides of an equation, multiplying both sides by an expression that can be zero, or cancelling a factor that can be zero, because these steps can produce values that satisfy the transformed equation while failing the original one. The original equation and its domain restrictions are the standard for judging a root, so every candidate must be substituted back into the original equation and checked, and a candidate that makes the original equation false or undefined is extraneous.

**Example 1: an extraneous root arising from squaring both sides.** Solve

\[
\sqrt{x + 3} = x - 3
\]

Step 1 — Note the domain and sign conditions. The radicand requires \(x + 3 \ge 0\), so \(x \ge -3\), and since the principal square root is nonnegative, the right side must satisfy \(x - 3 \ge 0\), so \(x \ge 3\). Any valid root must satisfy \(x \ge 3\).

Step 2 — Square both sides to remove the radical:

\[
x + 3 = (x - 3)^2
\]

Step 3 — Expand and rearrange:

\[
x + 3 = x^2 - 6x + 9
\]

which gives

\[
0 = x^2 - 7x + 6
\]

Step 4 — Factor the quadratic:

\[
(x - 1)(x - 6) = 0
\]

so the candidates are \(x = 1\) and \(x = 6\).

Step 5 — Check both candidates in the original equation. Substituting \(x = 6\) gives \(\sqrt{6 + 3} = \sqrt{9} = 3\) on the left and \(6 - 3 = 3\) on the right, so \(x = 6\) is a valid root. Substituting \(x = 1\) gives \(\sqrt{1 + 3} = \sqrt{4} = 2\) on the left and \(1 - 3 = -2\) on the right, and \(2 \ne -2\), so \(x = 1\) does not satisfy the original equation. The candidate \(x = 1\) arose because squaring made both sides nonnegative and allowed the negative right side at \(x = 1\) to match, but the original square root cannot equal a negative number, so \(x = 1\) fails the sign condition and the equation. It is an extraneous root and is rejected, leaving the solution set

\[
\{6\}
\]

**Example 2: an extraneous root arising from clearing a denominator.** Solve

\[
\frac{x}{x - 2} = \frac{2}{x - 2} + 1
\]

Step 1 — Note the domain restriction. The denominator \(x - 2\) cannot be zero, so \(x = 2\) is excluded from the domain and cannot be a valid root.

Step 2 — Multiply both sides by \(x - 2\) to clear the fractions:

\[
x = 2 + (x - 2)
\]

Step 3 — Simplify the right side:

\[
x = x
\]

which is true for every value of \(x\), so the transformed equation appears to have infinitely many solutions.

Step 4 — Check against the domain restriction and the original equation. The value \(x = 2\) satisfies the transformed equation \(x = x\), but substituting \(x = 2\) into the original equation makes both denominators \(x - 2\) equal to zero, so the original expressions are undefined and the original equation has no value at \(x = 2\). The value \(x = 2\) arose because multiplying by \(x - 2\) introduced it, and it is an extraneous root that must be rejected. Testing another value such as \(x = 3\) gives \(\frac{3}{1} = 3\) on the left and \(\frac{2}{1} + 1 = 3\) on the right, so \(x = 3\) is valid, and in fact every real number except \(x = 2\) satisfies the original equation, giving the solution set

\[
(-\infty, 2) \cup (2, \infty)
\]

In both examples the extraneous root appeared because a transformation enlarged the set of possible values: squaring both sides removed the sign restriction of the square root and allowed \(x = 1\), while multiplying by \(x - 2\) removed the restriction that the denominator cannot be zero and allowed \(x = 2\). The extraneous roots fail the original equation either by making it false, as \(x = 1\) did, or by making it undefined, as \(x = 2\) did, and checking every candidate against the original equation and its domain is the only reliable way to identify them. When candidates are verified in this way, extraneous roots are rejected and the true solution set is reported accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
