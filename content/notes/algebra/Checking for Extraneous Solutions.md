+++
title = "Checking for Extraneous Solutions"
description = ""
date = 2026-12-24T09:27:07-08:00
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
subjects = ["algebra","mathematical-methodology","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Checking for extraneous solutions means verifying every candidate that appears during solving by substituting it back into the original equation and confirming that it satisfies both the equation and the domain restrictions—checking that no denominator becomes zero, that every even-index radical has a nonnegative radicand, and that both sides are defined and equal—so that values introduced by non-reversible steps such as squaring both sides, multiplying by an expression that could be zero, or cancelling a factor are rejected, as shown through worked examples of a squared radical equation and an equation with a denominator.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Checking for extraneous solutions means verifying every candidate that appears during the solving process by substituting it back into the original equation and confirming that it satisfies both the equation and the domain restrictions, so that values introduced by non-reversible steps are rejected. The procedure is to take each candidate value, substitute it into the original equation exactly as written, simplify both sides separately, and check three things: that no denominator becomes zero, that every even-index radical has a nonnegative radicand, and that both sides of the equation are defined and equal after simplification. The purpose is to catch extraneous solutions that can arise when both sides are squared, when both sides are multiplied by an expression that could be zero, or when a factor is cancelled, since those steps can produce candidates that satisfy the transformed equation but not the original one.

**Worked example 1: checking candidates from a squared radical equation.** Solve

\[
\sqrt{x + 6} = x
\]

and check all candidates for extraneous solutions.

Step 1 — Determine the domain restriction. The radicand requires \(x + 6 \ge 0\), so \(x \ge -6\), and since the principal square root on the left is nonnegative, the right side must satisfy \(x \ge 0\). Any valid candidate must satisfy \(x \ge 0\).

Step 2 — Square both sides to remove the radical:

\[
x + 6 = x^2
\]

Step 3 — Rearrange into a quadratic equation:

\[
x^2 - x - 6 = 0
\]

Step 4 — Factor the quadratic:

\[
(x - 3)(x + 2) = 0
\]

so the candidates are \(x = 3\) and \(x = -2\).

Step 5 — Check the first candidate \(x = 3\) in the original equation and its domain. Substituting gives \(\sqrt{3 + 6} = \sqrt{9} = 3\) on the left and \(3\) on the right, and \(3 \ge 0\), so the candidate satisfies both the domain restriction and the equation and is a valid solution.

Step 6 — Check the second candidate \(x = -2\) in the original equation and its domain. Substituting gives \(\sqrt{-2 + 6} = \sqrt{4} = 2\) on the left and \(-2\) on the right, and \(2 \ne -2\), so the candidate fails the equation; it also fails the sign condition \(x \ge 0\) because the right side is negative while the left side is a nonnegative square root. The candidate \(x = -2\) is extraneous and is rejected, so the solution set is

\[
\{3\}
\]

**Worked example 2: checking a candidate from an equation with a denominator.** Solve

\[
\frac{x}{x - 4} = \frac{4}{x - 4} + 2
\]

and check all candidates for extraneous solutions.

Step 1 — Determine the domain restriction. The denominator \(x - 4\) cannot be zero, so \(x = 4\) is excluded from the domain and cannot be a solution.

Step 2 — Multiply both sides by \(x - 4\) to clear the fractions:

\[
x = 4 + 2(x - 4)
\]

Step 3 — Distribute and simplify the right side:

\[
x = 4 + 2x - 8 = 2x - 4
\]

Step 4 — Collect the variable terms on one side. Subtract \(2x\) from both sides:

\[
-x = -4
\]

and multiply both sides by \(-1\) to get

\[
x = 4
\]

Step 5 — Check the candidate \(x = 4\) against the domain restriction and the original equation. Substituting \(x = 4\) into the original equation makes both denominators \(x - 4\) equal to zero, so the original expressions are undefined and the equation has no value at \(x = 4\). The candidate arose because multiplying by \(x - 4\) introduced the excluded value, so \(x = 4\) is extraneous and is rejected, and the solution set is empty:

\[
\varnothing
\]

In both examples every candidate was substituted back into the original equation and checked against the domain restrictions before being accepted or rejected. The candidate \(x = 3\) in the first example satisfied both the domain and the equation and was kept, while \(x = -2\) failed the equation and the sign condition and was rejected as extraneous. In the second example the only candidate \(x = 4\) made the original denominator zero, so it violated the domain restriction and was rejected, leaving the solution set empty. Checking is essential because squaring both sides and multiplying by a variable expression are not reversible in the same way as adding or subtracting the same quantity, and they can enlarge the set of candidates. When every candidate is verified against the original equation and its domain, extraneous solutions are identified and the true solution set is reported accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
