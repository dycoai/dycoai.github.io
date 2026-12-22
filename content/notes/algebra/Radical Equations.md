+++
title = "Radical Equations"
description = ""
date = 2026-12-21T05:49:02-08:00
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
Understand what a radical equation is—an equation in which the variable appears inside a radical—and how to solve it by isolating the radical, raising both sides to the power matching the index to remove it, solving the resulting equation, and checking every candidate against the original equation and the radical's domain conditions, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A radical equation is an equation in which the variable appears inside a radical, such as under a square root or cube root, rather than only being raised to a power. Its mathematical structure is a statement that sets an expression containing a radical equal to another expression, and its defining characteristic is that solving it usually requires isolating the radical and then raising both sides to the power matching the index to remove the radical. Because squaring both sides of an equation can introduce extraneous solutions, every candidate must be checked in the original equation, and the domain of the radical expression requires the radicand to be nonnegative for even roots while odd roots accept any real radicand.

**Example 1: a radical equation with a square root.** Solve

\[
\sqrt{x + 3} = 4
\]

Step 1 — Check the domain condition. The radicand must be nonnegative, so \(x + 3 \geq 0\), meaning \(x \geq -3\), which the final answer must satisfy.

Step 2 — Isolate the radical. The radical is already alone on the left side, so no rearrangement is needed.

Step 3 — Square both sides to remove the radical. Squaring gives

\[
x + 3 = 16
\]

Step 4 — Solve for \(x\). Subtracting 3 from both sides gives

\[
x = 13
\]

Step 5 — Check the candidate in the original equation. Substituting gives \(\sqrt{13 + 3} = \sqrt{16} = 4\), which matches the right side, and \(13 \geq -3\), so \(x = 13\) is a valid solution and the solution set is \(\{13\}\).

**Example 2: a radical equation with two square roots.** Solve

\[
\sqrt{x + 1} = \sqrt{2x - 5}
\]

Step 1 — Check the domain conditions. The first radicand requires \(x + 1 \geq 0\), so \(x \geq -1\), and the second requires \(2x - 5 \geq 0\), so \(x \geq 2.5\). Both must hold, so the domain is \(x \geq 2.5\).

Step 2 — Square both sides to remove the radicals. Squaring gives

\[
x + 1 = 2x - 5
\]

Step 3 — Solve the resulting linear equation. Subtract \(x\) from both sides and add 5 to both sides:

\[
6 = x
\]

so the candidate is \(x = 6\).

Step 4 — Check the candidate in the original equation. Substituting \(x = 6\) gives \(\sqrt{6 + 1} = \sqrt{7}\) on the left and \(\sqrt{2(6) - 5} = \sqrt{7}\) on the right, so both sides agree, and \(6 \geq 2.5\), so \(x = 6\) is a valid solution and the solution set is \(\{6\}\).

In both examples the radical is isolated and both sides are raised to the power matching the index, which removes the radical and produces a polynomial equation that can be solved by familiar methods. Checking every candidate in the original equation is essential because squaring both sides can introduce extraneous solutions that satisfy the squared equation but not the original one, and the domain conditions of each radical must also be satisfied. When the radical has an even index the radicand must be nonnegative, while an odd index allows any real radicand. When these steps are followed, radical equations are solved accurately and all solutions are verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
