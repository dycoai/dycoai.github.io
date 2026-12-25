+++
title = "Solving an Equation"
description = ""
date = 2026-12-26T06:05:45-08:00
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
subjects = ["algebra","mathematical-methodology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Solving an equation means determining all values of the variable that make the original equation true, using valid transformations that preserve the solution set until the variable is isolated, and then verifying each candidate against the original equation and its domain restrictions—simplifying each side, collecting variable terms on one side and constants on the other, applying inverse operations to isolate the variable, and checking the result by substitution, while keeping in mind that steps such as squaring both sides or multiplying by a variable expression can introduce extraneous candidates that must be rejected—so the complete solution set includes every value that satisfies the original equation and excludes every value that fails it or violates its domain, as shown through worked examples of a linear equation with fractional coefficients solved to \( x = 64/11 \) and verified by substitution, and of a radical equation where the original sign condition \( x \ge 0 \) rejects the extraneous candidate \( x = -1 \) and leaves the valid solution \( x = 3 \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving an equation means determining all values of the variable that make the original equation true, using valid transformations that preserve the solution set until the variable is isolated, and then verifying each candidate against the original equation and its domain restrictions. The procedure is to simplify each side, collect variable terms on one side and constants on the other, apply inverse operations to isolate the variable, and check the result by substituting it back into the original equation, keeping in mind that steps such as squaring both sides or multiplying by a variable expression can introduce extraneous candidates that must be rejected. The objective is to find the complete solution set, so every value that satisfies the original equation is included and every value that fails it or violates its domain is excluded.

**Worked example 1: solving a linear equation with fractional coefficients and verifying the solution.** Solve

\[
\frac{2x - 1}{3} + \frac{x}{4} = 5
\]

Step 1 — Clear the fractions by multiplying both sides by the least common denominator. The denominators are 3 and 4, so the least common denominator is 12:

\[
12 \cdot \left(\frac{2x - 1}{3} + \frac{x}{4}\right) = 12 \cdot 5
\]

Step 2 — Distribute and simplify each term:

\[
4(2x - 1) + 3x = 60
\]

Step 3 — Distribute the 4:

\[
8x - 4 + 3x = 60
\]

Step 4 — Combine like terms:

\[
11x - 4 = 60
\]

Step 5 — Isolate the variable by adding 4 to both sides:

\[
11x = 64
\]

and dividing by 11:

\[
x = \frac{64}{11}
\]

Step 6 — Verify the solution in the original equation. Substituting \(x = 64/11\) gives

\[
\frac{2(64/11) - 1}{3} + \frac{64/11}{4} = \frac{(128/11) - (11/11)}{3} + \frac{16}{11} = \frac{117/11}{3} + \frac{16}{11} = \frac{39}{11} + \frac{16}{11} = \frac{55}{11} = 5
\]

which matches the right side, so \(x = 64/11\) is the unique solution and no domain restriction arises because the original denominators are constants 3 and 4.

**Worked example 2: solving a radical equation and rejecting an extraneous candidate.** Solve

\[
\sqrt{2x + 3} = x
\]

Step 1 — State the original domain and sign conditions. The radicand requires \(2x + 3 \ge 0\), so \(x \ge -\frac{3}{2}\), and since the principal square root is nonnegative, the right side must satisfy \(x \ge 0\). Any valid solution must satisfy \(x \ge 0\).

Step 2 — Square both sides to remove the radical:

\[
2x + 3 = x^2
\]

Step 3 — Rearrange into a quadratic equation:

\[
x^2 - 2x - 3 = 0
\]

Step 4 — Factor the quadratic:

\[
(x - 3)(x + 1) = 0
\]

so the candidates are \(x = 3\) and \(x = -1\).

Step 5 — Check each candidate against the original conditions and the original equation. For \(x = 3\), the condition \(x \ge 0\) holds, and substituting gives \(\sqrt{2(3) + 3} = \sqrt{9} = 3\) on the left and \(3\) on the right, so \(x = 3\) is a valid solution. For \(x = -1\), the condition \(x \ge 0\) fails, and substituting gives \(\sqrt{2(-1) + 3} = \sqrt{1} = 1\) on the left and \(-1\) on the right, and \(1 \ne -1\), so \(x = -1\) is extraneous and is rejected. The solution set is

\[
\{3\}
\]

In both examples the equation was transformed step by step until the variable was isolated, and each candidate was verified in the original equation. The linear equation had no domain restrictions and produced the single valid solution \(x = 64/11\), confirmed by substitution. The radical equation required the sign condition \(x \ge 0\), which rejected the extraneous candidate \(x = -1\) that arose from squaring both sides, leaving the valid solution \(x = 3\). Checking candidates against the original equation and its domain is essential whenever a transformation can enlarge the set of candidates, because only values that satisfy the original statement belong to the solution set. When these steps are followed, equations are solved accurately and the complete solution set is reported.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
