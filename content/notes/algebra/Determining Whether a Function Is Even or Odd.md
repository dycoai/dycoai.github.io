+++
title = "Determining Whether a Function Is Even or Odd"
description = ""
date = 2026-12-26T12:37:41-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand how to determine whether a function is even or odd by first checking that its domain is symmetric about the origin, then substituting \( -x \) for \( x \) and comparing the result with \( f(x) \) and \( -f(x) \): a function is even when \( f(-x) = f(x) \) for every input in its domain, with a graph symmetric about the vertical axis, odd when \( f(-x) = -f(x) \), with a graph symmetric about the origin, and neither when it matches neither relationship—and how a domain that is not symmetric about zero prevents either classification—as shown through worked examples of an even polynomial, an odd polynomial, and a square root function whose restricted domain makes it neither even nor odd.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
To determine whether a function is even or odd, evaluate the function at \(-x\) and compare the result with \(f(x)\) and \(-f(x)\): a function is even when

\[
f(-x) = f(x)
\]

for every \(x\) in its domain, and it is odd when

\[
f(-x) = -f(x)
\]

for every \(x\) in its domain. The procedure is to check that the domain is symmetric about the origin, meaning that whenever \(x\) is in the domain, \(-x\) is also in the domain, then substitute \(-x\) for \(x\), simplify, and compare with the original expression; if the result equals \(f(x)\) the function is even and its graph is symmetric about the vertical axis, if it equals \(-f(x)\) the function is odd and its graph is symmetric about the origin, and if it matches neither the function is neither even nor odd. The symmetry of the domain is essential because the conditions must hold for every input, and a function whose domain is not symmetric about zero cannot be classified as even or odd on that domain.

**Worked example 1: determining whether a polynomial function is even, odd, or neither.** Determine whether

\[
f(x) = 3x^4 - 2x^2 + 5
\]

is even, odd, or neither.

Step 1 — Check the symmetry of the domain. The function is a polynomial, so its domain is all real numbers, which is symmetric about the origin: whenever \(x\) is a real number, \(-x\) is also a real number.

Step 2 — Substitute \(-x\) into the function:

\[
f(-x) = 3(-x)^4 - 2(-x)^2 + 5
\]

Step 3 — Simplify each term using the fact that even powers of a negative number are positive:

\[
(-x)^4 = x^4 \qquad \text{and} \qquad (-x)^2 = x^2
\]

so

\[
f(-x) = 3x^4 - 2x^2 + 5
\]

Step 4 — Compare with \(f(x)\) and \(-f(x)\). The result \(f(-x) = 3x^4 - 2x^2 + 5\) is exactly the original expression \(f(x)\), so \(f(-x) = f(x)\) for every real \(x\), and the function is even. Its graph is symmetric about the vertical axis; for example, \(f(1) = 3 - 2 + 5 = 6\) and \(f(-1) = 3 - 2 + 5 = 6\), confirming equal outputs at opposite inputs. Since \(f(-x) \ne -f(x)\) except where \(f(x) = 0\), the function is not odd.

**Worked example 2: determining whether a function with a restricted domain is even, odd, or neither.** Determine whether

\[
g(x) = x^3 + x
\]

is even, odd, or neither, and determine whether

\[
h(x) = \sqrt{x}
\]

is even, odd, or neither.

Step 1 — Check the domain of \(g\). The function \(g(x) = x^3 + x\) is a polynomial with domain all real numbers, which is symmetric about the origin.

Step 2 — Substitute \(-x\) into \(g\):

\[
g(-x) = (-x)^3 + (-x)
\]

and simplify using the fact that an odd power of a negative number is negative:

\[
(-x)^3 = -x^3 \qquad \text{so} \qquad g(-x) = -x^3 - x = -(x^3 + x) = -g(x)
\]

Step 3 — Classify \(g\). Since \(g(-x) = -g(x)\) for every real \(x\), the function \(g\) is odd and its graph is symmetric about the origin; for example, \(g(2) = 8 + 2 = 10\) and \(g(-2) = -8 - 2 = -10 = -g(2)\), confirming the opposite outputs at opposite inputs.

Step 4 — Check the domain of \(h\). The function \(h(x) = \sqrt{x}\) requires \(x \ge 0\), so its domain is \([0, \infty)\), which is not symmetric about the origin because a positive input such as \(x = 4\) is in the domain but its opposite \(-4\) is not.

Step 5 — Classify \(h\). Because the domain is not symmetric about zero, the conditions \(h(-x) = h(x)\) and \(h(-x) = -h(x)\) cannot hold for every input in the domain, and the function is therefore neither even nor odd on its domain; indeed, \(h(-4)\) is not a real number, so no comparison with \(h(4) = 2\) is possible. This shows that the symmetry of the domain must be checked before classifying a function as even or odd.

In both examples the procedure began with checking whether the domain was symmetric about the origin and then comparing \(f(-x)\) with \(f(x)\) and \(-f(x)\). The polynomial \(f(x) = 3x^4 - 2x^2 + 5\) had a symmetric domain and satisfied \(f(-x) = f(x)\), so it was even with a graph symmetric about the vertical axis. The polynomial \(g(x) = x^3 + x\) had a symmetric domain and satisfied \(g(-x) = -g(x)\), so it was odd with a graph symmetric about the origin. The square root function \(h(x) = \sqrt{x}\) had the domain \([0, \infty)\), which is not symmetric about zero, so it was neither even nor odd, showing that domain symmetry is a necessary condition for either classification. When the domain symmetry and the comparison of \(f(-x)\) with \(f(x)\) and \(-f(x)\) are checked carefully, a function is classified accurately as even, odd, or neither.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]

