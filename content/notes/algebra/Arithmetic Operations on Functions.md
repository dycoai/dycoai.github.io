+++
title = "Arithmetic Operations on Functions"
description = ""
date = 2026-12-26T11:09:10-08:00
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
variation = "operation"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how arithmetic operations on functions are performed pointwise: for each input, the new function's value is the result of applying the ordinary operation to the two original function values at that input, so \( (f + g)(x) = f(x) + g(x) \), \( (f - g)(x) = f(x) - g(x) \), \( (f \cdot g)(x) = f(x) \cdot g(x) \), and \( (f/g)(x) = f(x)/g(x) \) for \( g(x) \ne 0 \), with the domain of each result being the intersection of the domains of \( f \) and \( g \) further restricted for division by excluding every input where the divisor is zero, as shown through worked examples of adding, subtracting, multiplying, and dividing polynomial and square root functions and verifying the results by direct evaluation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Arithmetic operations on functions are performed pointwise, meaning that for each input the new function's value is the result of applying the ordinary arithmetic operation to the two original function values at that input. In general mathematical form, for functions \(f\) and \(g\),

\[
(f + g)(x) = f(x) + g(x)
\]

\[
(f - g)(x) = f(x) - g(x)
\]

\[
(f \cdot g)(x) = f(x) \cdot g(x)
\]

\[
(f / g)(x) = f(x) / g(x) \qquad \text{for } g(x) \ne 0
\]

and the domain of each result is the intersection of the domains of \(f\) and \(g\), further restricted for division by excluding every input where \(g(x) = 0\). Addition, subtraction, and multiplication therefore require both functions to be defined at the input, while division additionally requires the divisor function to be nonzero there, and the order matters for subtraction and division.

**Worked example 1: addition, subtraction, and multiplication of two polynomial functions.** Let \(f(x) = 2x + 1\) and \(g(x) = x^2 - 3\). Find \((f + g)(x)\), \((f - g)(x)\), \((f \cdot g)(x)\), and evaluate each at \(x = 2\).

Step 1 — Compute the sum pointwise:

\[
(f + g)(x) = (2x + 1) + (x^2 - 3) = x^2 + 2x - 2
\]

Step 2 — Compute the difference pointwise:

\[
(f - g)(x) = (2x + 1) - (x^2 - 3) = -x^2 + 2x + 4
\]

Step 3 — Compute the product pointwise by distributing:

\[
(f \cdot g)(x) = (2x + 1)(x^2 - 3) = 2x^3 + x^2 - 6x - 3
\]

Step 4 — Determine the domain. Both \(f\) and \(g\) are polynomials defined for all real numbers, so their domains are both \((-\infty, \infty)\), and the domain of each sum, difference, and product is the intersection \((-\infty, \infty)\), with no exclusions.

Step 5 — Evaluate each at \(x = 2\). For the sum,

\[
(f + g)(2) = 2^2 + 2(2) - 2 = 4 + 4 - 2 = 6
\]

for the difference,

\[
(f - g)(2) = -(2)^2 + 2(2) + 4 = -4 + 4 + 4 = 4
\]

and for the product,

\[
(f \cdot g)(2) = 2(2)^3 + (2)^2 - 6(2) - 3 = 16 + 4 - 12 - 3 = 5
\]

Checking directly gives \(f(2) = 5\) and \(g(2) = 1\), whose sum is 6, difference is 4, and product is 5, matching the computed values and confirming that the operations are pointwise.

**Worked example 2: division of two functions and the additional domain restriction.** Let \(f(x) = x + 2\) and \(g(x) = x - 4\). Find \((f / g)(x)\), determine its domain, and evaluate it at \(x = 1\).

Step 1 — Write the quotient pointwise:

\[
(f / g)(x) = f(x) / g(x) = (x + 2)/(x - 4)
\]

Step 2 — Determine the domains of the original functions. Both \(f(x) = x + 2\) and \(g(x) = x - 4\) are polynomials with domain \((-\infty, \infty)\), so their intersection is all real numbers.

Step 3 — Apply the division restriction. The quotient requires \(g(x) \ne 0\), so \(x - 4 \ne 0\), which gives \(x \ne 4\). The domain of the quotient is therefore

\[
(-\infty, 4) \cup (4, \infty)
\]

Step 4 — Evaluate at \(x = 1\). Since \(1 \ne 4\), the value is defined, and

\[
(f / g)(1) = (1 + 2)/(1 - 4) = 3/(-3) = -1
\]

so the quotient has value \(-1\) at \(x = 1\), while \(x = 4\) is excluded because it makes the divisor zero even though both original functions are defined there.

**Worked example 3: division with a square root function and a restricted domain.** Let \(f(x) = x^2\) and \(g(x) = \sqrt{x - 1}\). Find \((f / g)(x)\), determine its domain, and evaluate it at \(x = 4\).

Step 1 — Write the quotient pointwise:

\[
(f / g)(x) = x^2 / \sqrt{x - 1}
\]

Step 2 — Determine the domains of the original functions. The function \(f(x) = x^2\) has domain \((-\infty, \infty)\), and \(g(x) = \sqrt{x - 1}\) requires \(x - 1 \ge 0\), so its domain is \([1, \infty)\), making the intersection of the domains \([1, \infty)\).

Step 3 — Apply the division restriction. The divisor \(\sqrt{x - 1}\) must be nonzero, so \(x - 1 \ne 0\), which excludes \(x = 1\) from the intersection and gives the domain

\[
(1, \infty)
\]

Step 4 — Evaluate at \(x = 4\). Since \(4 > 1\), the value is defined, and

\[
(f / g)(4) = 4^2 / \sqrt{4 - 1} = 16 / \sqrt{3}
\]

which is approximately \(9.24\), so the quotient has value \(16/\sqrt{3}\) at \(x = 4\), while \(x = 1\) is excluded because it makes the divisor zero and \(x < 1\) is excluded because the square root is not real.

In the examples each arithmetic operation was performed pointwise by applying the operation to the function values at the same input. The polynomial functions \(f(x) = 2x + 1\) and \(g(x) = x^2 - 3\) produced the sum \(x^2 + 2x - 2\), the difference \(-x^2 + 2x + 4\), and the product \(2x^3 + x^2 - 6x - 3\), all with domain \((-\infty, \infty)\), and the evaluations at \(x = 2\) matched the direct computations \(5 + 1 = 6\), \(5 - 1 = 4\), and \(5 \cdot 1 = 5\). The quotient \((x + 2)/(x - 4)\) had domain excluding \(x = 4\) because the divisor vanished there, and the quotient \(x^2/\sqrt{x - 1}\) had domain \((1, \infty)\) because the square root required \(x \ge 1\) while the divisor required \(x \ne 1\). The domain of each result was the intersection of the original domains, further restricted for division wherever the divisor equals zero. When the pointwise operations and the domain restrictions are applied carefully, arithmetic operations on functions are performed accurately and the resulting functions and their domains are determined correctly.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
