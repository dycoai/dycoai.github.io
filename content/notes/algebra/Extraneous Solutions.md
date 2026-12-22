+++
title = "Extraneous Solutions"
description = ""
date = 2026-12-21T06:08:29-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what an extraneous solution is—a value that appears to solve an equation after valid-looking algebraic steps but does not actually satisfy the original equation—and why such values arise when a step enlarges the set of possible solutions, such as squaring both sides or multiplying by an expression that could be zero, and explore this concept through worked examples that show how checking candidates in the original equation catches and rejects these values.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An extraneous solution is a value that appears to solve an equation after valid-looking algebraic steps but does not actually satisfy the original equation, so it must be rejected. Its defining characteristic is that it arises when a step enlarges the possible solutions, such as squaring both sides of an equation, multiplying both sides by an expression that could be zero, or cancelling a factor that could be zero. These steps can introduce values that satisfy the transformed equation but not the original, so every candidate must be checked in the original equation, where an extraneous solution will produce a false statement or an undefined expression.

**Worked example 1: an extraneous solution introduced by squaring both sides.** Solve

\[
\sqrt{x + 3} = x - 3
\]

Step 1 — Check the domain and sign conditions. The radicand requires \(x + 3 \ge 0\), so \(x \ge -3\), and since the left side is a principal square root and therefore nonnegative, the right side must satisfy \(x - 3 \ge 0\), so \(x \ge 3\). Any valid solution must satisfy \(x \ge 3\).

Step 2 — Square both sides to remove the radical:

\[
x + 3 = (x - 3)^2
\]

Step 3 — Expand the right side:

\[
x + 3 = x^2 - 6x + 9
\]

Step 4 — Bring all terms to one side:

\[
0 = x^2 - 7x + 6
\]

Step 5 — Factor the quadratic:

\[
0 = (x - 1)(x - 6)
\]

so the candidates are \(x = 1\) and \(x = 6\).

Step 6 — Check both candidates in the original equation. Substituting \(x = 6\) gives \(\sqrt{6 + 3} = \sqrt{9} = 3\) on the left and \(6 - 3 = 3\) on the right, so \(x = 6\) is valid. Substituting \(x = 1\) gives \(\sqrt{1 + 3} = \sqrt{4} = 2\) on the left and \(1 - 3 = -2\) on the right, and \(2 \ne -2\), so \(x = 1\) does not satisfy the original equation. It arose because squaring made both sides positive, allowing the negative right side to match; since the original right side was negative at \(x = 1\) while the square root cannot be negative, \(x = 1\) is extraneous and the solution set is

\[
\{6\}
\]

**Worked example 2: an extraneous solution introduced by clearing a denominator.** Solve

\[
\frac{x}{x - 2} = \frac{2}{x - 2} + 1
\]

Step 1 — Identify the excluded value. The denominator \(x - 2\) cannot be zero, so \(x = 2\) is excluded from the domain and cannot be a solution.

Step 2 — Multiply both sides by the least common denominator \(x - 2\) to clear the fractions:

\[
x = 2 + (x - 2)
\]

Step 3 — Simplify the right side:

\[
x = x
\]

which is true for every value of \(x\), so the cleared equation appears to have infinitely many solutions.

Step 4 — Check against the excluded value and the original equation. The cleared equation holds for every \(x\), but the original equation is undefined at \(x = 2\), so \(x = 2\) must be rejected. Testing any other value, such as \(x = 3\), gives \(\frac{3}{1} = 3\) on the left and \(\frac{2}{1} + 1 = 3\) on the right, so \(x = 3\) is valid, and in fact every real number except \(x = 2\) satisfies the original equation. The value \(x = 2\) is extraneous because multiplying by \(x - 2\) introduced it: at \(x = 2\) both sides of the cleared equation are defined, but the original fractions are not, so the original equation has no value there. The solution set is

\[
(-\infty, 2) \cup (2, \infty)
\]

In both examples the extraneous solution appeared because an algebraic step enlarged the set of possible values: squaring both sides removed the sign restriction of the square root, and multiplying by a variable expression removed the restriction that the denominator cannot be zero. Checking every candidate in the original equation catches these values, since an extraneous solution either makes the original equation false, as \(x = 1\) did in the first example, or makes it undefined, as \(x = 2\) did in the second. When these steps are followed, extraneous solutions are identified and rejected and the true solution set is reported accurately.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
