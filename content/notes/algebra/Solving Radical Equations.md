+++
title = "Solving Radical Equations"
description = ""
date = 2026-12-21T07:40:55-08:00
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
Understand how to solve a radical equation by isolating the radical, raising both sides to the power matching the index to remove it, solving the resulting polynomial equation, and verifying every candidate against the original equation and the radical's real domain—where an even index requires a nonnegative radicand and can introduce extraneous solutions, while an odd index allows any real radicand—as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving a radical equation means finding every real value of the variable that makes an equation containing a radical expression true. The procedure is to isolate the radical on one side, raise both sides to the power matching the index to remove the radical, solve the resulting polynomial equation, and then verify every candidate in the original equation while respecting the original real domain, since an even index requires a nonnegative radicand and raising both sides to an even power can introduce extraneous solutions. The purpose is to turn the radical equation into a simpler polynomial equation that can be solved by familiar methods, while the domain check and final verification ensure that only genuine solutions are kept and any extraneous candidates are rejected.

**Worked example 1: a radical equation with a single square root.** Solve

\[
\sqrt{2x + 5} = x - 1
\]

Step 1 — Determine the original real domain and sign condition. The radicand requires \(2x + 5 \ge 0\), so \(x \ge -\frac{5}{2}\), and since the principal square root on the left is nonnegative, the right side must satisfy \(x - 1 \ge 0\), so \(x \ge 1\). Any valid solution must satisfy \(x \ge 1\).

Step 2 — Square both sides to remove the radical:

\[
2x + 5 = (x - 1)^2
\]

Step 3 — Expand the right side:

\[
2x + 5 = x^2 - 2x + 1
\]

Step 4 — Bring all terms to one side:

\[
0 = x^2 - 4x - 4
\]

Step 5 — Solve the quadratic with the quadratic formula, using \(a = 1\), \(b = -4\), and \(c = -4\):

\[
x = \frac{4 \pm \sqrt{16 - 4(1)(-4)}}{2} = \frac{4 \pm \sqrt{32}}{2} = \frac{4 \pm 4\sqrt{2}}{2} = 2 \pm 2\sqrt{2}
\]

so the candidates are \(x = 2 + 2\sqrt{2}\) and \(x = 2 - 2\sqrt{2}\).

Step 6 — Check each candidate against the domain and the original equation. The candidate \(x = 2 + 2\sqrt{2} \approx 4.83\) satisfies \(x \ge 1\), and substituting gives \(\sqrt{2(4.83) + 5} = \sqrt{14.66} \approx 3.83\) on the left and \(4.83 - 1 = 3.83\) on the right, so it is valid. The candidate \(x = 2 - 2\sqrt{2} \approx -0.83\) fails \(x \ge 1\), and substituting gives a negative right side while the left side is a nonnegative square root, so it does not satisfy the original equation. The extraneous candidate \(x = 2 - 2\sqrt{2}\) is rejected, and the solution set is

\[
\{2 + 2\sqrt{2}\}
\]

**Worked example 2: a radical equation with a cube root.** Solve

\[
\sqrt[3]{x^2 - 4} = 2
\]

Step 1 — Determine the original real domain. The index 3 is odd, so the radicand \(x^2 - 4\) may be any real number, and the domain is all real numbers.

Step 2 — Cube both sides to remove the cube root:

\[
x^2 - 4 = 2^3
\]

which gives

\[
x^2 - 4 = 8
\]

Step 3 — Solve for \(x\). Add 4 to both sides:

\[
x^2 = 12
\]

and take the square root of both sides:

\[
x = \pm\sqrt{12} = \pm 2\sqrt{3}
\]

so the candidates are \(x = 2\sqrt{3}\) and \(x = -2\sqrt{3}\).

Step 4 — Verify both candidates in the original equation. Substituting \(x = 2\sqrt{3}\) gives \(x^2 = 12\), so \(\sqrt[3]{12 - 4} = \sqrt[3]{8} = 2\), which matches the right side. Substituting \(x = -2\sqrt{3}\) also gives \(x^2 = 12\), so the same calculation returns 2, matching the right side. Both candidates satisfy the original equation and the domain is all real numbers, so both are valid and the solution set is

\[
\{-2\sqrt{3}, \ 2\sqrt{3}\}
\]

In both examples the radical is isolated and both sides are raised to the power matching the index, which removes the radical and produces a polynomial equation that is solved by factoring or the quadratic formula. Every candidate is then checked against the original domain and substituted into the original equation, since raising both sides to an even power can introduce extraneous solutions that satisfy the cleared equation but not the original. For an even index the radicand must be nonnegative and the principal root is nonnegative, which imposes a sign condition on the other side, while for an odd index the radicand may be any real number and no sign restriction is needed. When these steps are followed, radical equations are solved accurately and extraneous solutions are identified and rejected.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
