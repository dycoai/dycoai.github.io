+++
title = "Square Root Property"
description = ""
date = 2026-12-21T08:48:33-08:00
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
variation = "theorem"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what the square root property states—that if a squared expression equals a nonnegative number \( k \), then the expression equals \( \pm\sqrt{k} \)—and how solving a squared equation produces two solutions when \( k > 0 \), one when \( k = 0 \), and two complex solutions when \( k < 0 \), while distinguishing these solutions from the principal square root \( \sqrt{k} \), as shown through worked examples with a positive and a negative constant.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The square root property states that if a squared expression equals a positive number, then the expression equals either the positive or the negative square root of that number. Its general mathematical form is

\[
\text{If } X^2 = k \text{ with } k > 0, \text{ then } X = \pm\sqrt{k}
\]

where \( X \) is an expression and \( k \) is a nonnegative number, and the symbol \( \pm \) means both the positive and negative values must be considered. The property works because both a positive number and its negative square to the same positive result, so solving a squared equation produces two solutions when \( k > 0 \), one solution \( X = 0 \) when \( k = 0 \), and two complex solutions \( X = \pm i\sqrt{|k|} \) when \( k < 0 \). It is important to distinguish these solutions from the principal square root: the radical symbol \( \sqrt{k} \) denotes only the nonnegative square root of \( k \), while the solutions of \( X^2 = k \) include both \( \sqrt{k} \) and \( -\sqrt{k} \), and when \( k \) is negative the solutions lie in the complex number system rather than among the real numbers.

**Worked example 1: solving a squared equation with a positive constant.** Solve

\[
(x - 3)^2 = 16
\]

Step 1 — Identify the squared expression and the constant. The squared expression is \(X = x - 3\) and the constant is \(k = 16\), which is positive, so the square root property gives two real solutions.

Step 2 — Apply the square root property:

\[
x - 3 = \pm\sqrt{16}
\]

Step 3 — Evaluate the principal square root. Since \(\sqrt{16} = 4\), the equation splits into two cases:

\[
x - 3 = 4 \qquad \text{or} \qquad x - 3 = -4
\]

Step 4 — Solve each case. Adding 3 to both sides of the first gives \(x = 7\), and adding 3 to both sides of the second gives \(x = -1\).

Step 5 — Check both solutions and distinguish them from the principal root. Substituting \(x = 7\) gives \((7 - 3)^2 = 4^2 = 16\), and substituting \(x = -1\) gives \((-1 - 3)^2 = (-4)^2 = 16\), so both satisfy the equation. The principal square root \(\sqrt{16}\) is only 4, but the squared equation has two solutions \(x = 7\) and \(x = -1\), showing that the solutions of \(X^2 = 16\) are \(X = \pm 4\) rather than just the principal root. The solution set is

\[
\{-1, 7\}
\]

**Worked example 2: solving a squared equation with a negative constant.** Solve

\[
(x + 2)^2 = -9
\]

Step 1 — Identify the squared expression and the constant. The squared expression is \(X = x + 2\) and the constant is \(k = -9\), which is negative, so there are no real solutions and the solutions lie in the complex number system.

Step 2 — Apply the square root property with the imaginary unit. Since the square of a real number cannot be negative, write \(-9 = 9i^2\) and take square roots:

\[
x + 2 = \pm\sqrt{-9} = \pm 3i
\]

Step 3 — Solve each case. Subtracting 2 from both sides gives the two complex solutions

\[
x = -2 + 3i \qquad \text{or} \qquad x = -2 - 3i
\]

Step 4 — Check both solutions. Substituting \(x = -2 + 3i\) gives \((3i)^2 = 9i^2 = -9\), and substituting \(x = -2 - 3i\) gives \((-3i)^2 = 9i^2 = -9\), so both satisfy the equation. The principal square root of \(-9\) is \(3i\), but the squared equation has two complex solutions because both \(3i\) and \(-3i\) square to \(-9\). The solution set is

\[
\{-2 - 3i, \ -2 + 3i\}
\]

In both examples the square root property converts a squared equation into two cases, one with the positive square root and one with the negative square root, and each case is solved separately. When the constant is positive the solutions are real, when it is zero there is one real solution, and when it is negative the solutions are complex conjugates involving the imaginary unit \(i\). The principal square root \(\sqrt{k}\) is only the nonnegative root, so it must not be confused with the complete set of solutions \(\pm\sqrt{k}\) of the squared equation. Checking each solution in the original equation confirms that both cases are valid. When these steps are followed, squared equations are solved accurately and the distinction between principal roots and equation solutions is clear.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
