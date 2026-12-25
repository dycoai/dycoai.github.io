+++
title = "Original Conditions"
description = ""
date = 2026-12-25T10:06:49-08:00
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
subjects = ["mathematical-methodology","algebra","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Original conditions in mathematical problem-solving are the requirements and restrictions stated in the problem as given, before any algebraic manipulation, and they establish what every valid solution must satisfy, including after transformations have been applied—these include the domain restrictions of the original expressions, such as nonzero denominators and nonnegative radicands, any sign requirements implied by the original statement, such as a square root equaling a nonnegative quantity, and any contextual restrictions such as positive lengths—so because transformations such as squaring both sides or multiplying by a variable expression can enlarge the set of candidates, the original conditions, not the transformed equation, decide which candidates are genuinely valid, as shown through examples of a radical equation where the original sign condition \( x \ge 2 \) rejects the extraneous candidate \( x = 0 \) and keeps the valid solution \( x = 5 \), and of a rational equation where the original domain condition \( x \ne 3 \) rejects the only candidate \( x = 3 \) and leaves the solution set empty.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Original conditions in mathematical problem-solving are the requirements and restrictions stated in the problem as given, before any algebraic manipulation, and they establish what every valid solution must satisfy, including after transformations have been applied. These conditions include the domain restrictions of the original expressions, such as nonzero denominators and nonnegative radicands, any sign requirements implied by the original statement, such as a square root equaling a nonnegative quantity, and any contextual restrictions, such as positive lengths or nonnegative time. Transformations such as squaring both sides or multiplying by a variable expression can enlarge the set of candidates, so the original conditions, not the transformed equation, decide which candidates are genuinely valid, and a candidate that violates an original condition must be rejected even if it satisfies the transformed equation.

**Example 1: using the original conditions to reject an extraneous solution of a radical equation.** Solve

\[
\sqrt{x + 4} = x - 2
\]

and use the original conditions to determine which candidates are valid.

Step 1 — State the original conditions. The radicand requires \(x + 4 \ge 0\), so \(x \ge -4\), and because the principal square root on the left is nonnegative, the right side must satisfy \(x - 2 \ge 0\), so \(x \ge 2\). Any valid solution must satisfy \(x \ge 2\).

Step 2 — Square both sides to transform the equation:

\[
x + 4 = (x - 2)^2
\]

Step 3 — Expand and rearrange:

\[
x + 4 = x^2 - 4x + 4
\]

which gives

\[
0 = x^2 - 5x
\]

Step 4 — Factor the transformed equation:

\[
x(x - 5) = 0
\]

so the candidates are \(x = 0\) and \(x = 5\).

Step 5 — Test the candidates against the original conditions and the original equation. For \(x = 5\), the condition \(x \ge 2\) is satisfied, and substituting gives \(\sqrt{5 + 4} = \sqrt{9} = 3\) on the left and \(5 - 2 = 3\) on the right, so \(x = 5\) is valid. For \(x = 0\), the condition \(x \ge 2\) fails, and substituting gives \(\sqrt{0 + 4} = \sqrt{4} = 2\) on the left and \(0 - 2 = -2\) on the right, and \(2 \ne -2\), so \(x = 0\) is extraneous and is rejected. The solution set is \(\{5\}\), and the original sign condition \(x \ge 2\) alone was enough to reject the extraneous candidate.

**Example 2: using the original domain conditions to reject a candidate from a rational equation.** Solve

\[
\frac{x}{x - 3} = \frac{3}{x - 3} + 2
\]

and use the original conditions to determine which candidates are valid.

Step 1 — State the original condition. The denominator \(x - 3\) cannot be zero, so \(x = 3\) is excluded from the domain, and any candidate equal to 3 must be rejected.

Step 2 — Multiply both sides by \(x - 3\) to transform the equation:

\[
x = 3 + 2(x - 3)
\]

Step 3 — Distribute and simplify:

\[
x = 3 + 2x - 6 = 2x - 3
\]

Step 4 — Solve for \(x\). Subtract \(2x\) from both sides:

\[
-x = -3
\]

and multiply by \(-1\) to get

\[
x = 3
\]

Step 5 — Test the candidate against the original condition. The only candidate is \(x = 3\), but the original condition excludes \(x = 3\) because it makes the denominator \(x - 3\) zero, so the original equation is undefined at that value. The candidate is therefore extraneous and must be rejected, and the solution set is empty:

\[
\varnothing
\]

The transformed equation was satisfied by \(x = 3\), but the original condition ruled it out, showing that the original conditions govern validity even when the algebra produces a candidate.

In both examples the original conditions determined which candidates were valid after the equations were transformed. In the radical equation the original sign condition \(x \ge 2\) rejected the extraneous candidate \(x = 0\) and kept the valid solution \(x = 5\), while in the rational equation the original domain condition \(x \ne 3\) rejected the only candidate \(x = 3\) and left the solution set empty. Squaring both sides and multiplying by a variable expression are transformations that can introduce candidates that satisfy the transformed equation but not the original one, so the original conditions and a check in the original equation are the standard for judging validity. When the original conditions are stated first and every candidate is tested against them, extraneous solutions are rejected and the true solution set is reported accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
