+++
title = "Addition and Subtraction of Functions"
description = ""
date = 2026-12-26T11:05:26-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how to add and subtract functions pointwise—forming \((f + g)(x) = f(x) + g(x)\) and \((f - g)(x) = f(x) - g(x)\) by evaluating each function at the same input and then adding or subtracting, with order mattering for subtraction—and how the domain of the resulting function is the intersection of the domains of the original functions, since both must be defined at \( x \), as shown through examples of \( f(x) = 2x + 3 \) with \( g(x) = \sqrt{x - 1} \) giving a sum with domain \([1, \infty)\) and value \( 15 \) at \( x = 5 \), and of \( f(x) = 1/(x - 2) \) with \( g(x) = 1/(x + 3) \) giving a difference simplifying to \( 5/((x - 2)(x + 3)) \) with domain excluding both \( x = 2 \) and \( x = -3 \).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Adding and subtracting functions means forming new functions whose values at each input are the sum or difference of the original functions' values at that same input, written in general mathematical form as

\[
(f + g)(x) = f(x) + g(x) \qquad \text{and} \qquad (f - g)(x) = f(x) - g(x)
\]

The operations are performed pointwise, meaning that for each input \(x\) the output of the new function is computed by evaluating \(f(x)\) and \(g(x)\) separately and then adding or subtracting those two numbers, and the order matters for subtraction because \(f - g\) is generally different from \(g - f\). The domain of the resulting function is the intersection of the domains of the original functions, since both \(f(x)\) and \(g(x)\) must be defined at \(x\) for their sum or difference to exist, so any value excluded from either original domain is excluded from the domain of the sum or difference.

**Worked example 1: adding two functions and determining the domain of the sum.** Let \(f(x) = 2x + 3\) and \(g(x) = \sqrt{x - 1}\). Find \((f + g)(x)\), evaluate it at \(x = 5\), and determine its domain.

Step 1 — Write the sum pointwise:

\[
(f + g)(x) = f(x) + g(x) = (2x + 3) + \sqrt{x - 1}
\]

which simplifies to

\[
(f + g)(x) = 2x + 3 + \sqrt{x - 1}
\]

Step 2 — Determine the domains of the original functions. The function \(f(x) = 2x + 3\) is defined for all real numbers, so its domain is \((-\infty, \infty)\), while \(g(x) = \sqrt{x - 1}\) requires \(x - 1 \ge 0\), so its domain is \([1, \infty)\).

Step 3 — Intersect the domains. The sum is defined only where both functions are defined, so the domain is the intersection

\[
(-\infty, \infty) \cap [1, \infty) = [1, \infty)
\]

Step 4 — Evaluate at \(x = 5\). Since \(5 \ge 1\), the value is defined, and

\[
(f + g)(5) = (2(5) + 3) + \sqrt{5 - 1} = 13 + \sqrt{4} = 13 + 2 = 15
\]

so the sum has value \(15\) at \(x = 5\), while a value such as \(x = 0\) lies outside the domain because \(\sqrt{0 - 1}\) is not real.

**Worked example 2: subtracting two functions and determining the domain of the difference.** Let \(f(x) = 1/(x - 2)\) and \(g(x) = 1/(x + 3)\). Find \((f - g)(x)\), simplify it, evaluate it at \(x = 0\), and determine its domain.

Step 1 — Write the difference pointwise:

\[
(f - g)(x) = f(x) - g(x) = \frac{1}{x - 2} - \frac{1}{x + 3}
\]

Step 2 — Combine the fractions over the common denominator \((x - 2)(x + 3)\):

\[
(f - g)(x) = \frac{(x + 3) - (x - 2)}{(x - 2)(x + 3)} = \frac{x + 3 - x + 2}{(x - 2)(x + 3)} = \frac{5}{(x - 2)(x + 3)}
\]

Step 3 — Determine the domains of the original functions. The function \(f(x) = 1/(x - 2)\) has domain all real numbers except \(x = 2\), and \(g(x) = 1/(x + 3)\) has domain all real numbers except \(x = -3\).

Step 4 — Intersect the domains. The difference is defined only where both original functions are defined, so the domain excludes both \(x = 2\) and \(x = -3\), giving

\[
(-\infty, -3) \cup (-3, 2) \cup (2, \infty)
\]

Step 5 — Evaluate at \(x = 0\). Since \(0\) is in the domain, substituting gives

\[
(f - g)(0) = \frac{1}{0 - 2} - \frac{1}{0 + 3} = -\frac{1}{2} - \frac{1}{3} = -\frac{5}{6}
\]

which matches the simplified form \(5/((0 - 2)(0 + 3)) = 5/(-6) = -5/6\), confirming the calculation and showing that the excluded values \(x = 2\) and \(x = -3\) remain outside the domain even after the fractions are combined.

In both examples the sum or difference was formed pointwise by adding or subtracting the function values at the same input. For \(f(x) = 2x + 3\) and \(g(x) = \sqrt{x - 1}\) the sum was \(2x + 3 + \sqrt{x - 1}\) with domain \([1, \infty)\), the intersection of the two original domains, and its value at \(x = 5\) was \(15\). For \(f(x) = 1/(x - 2)\) and \(g(x) = 1/(x + 3)\) the difference simplified to \(5/((x - 2)(x + 3))\) with domain excluding both \(x = 2\) and \(x = -3\), and its value at \(x = 0\) was \(-5/6\). The domain of the result is always the intersection of the original domains, so excluded values from either function remain excluded. When the operations and domain intersections are carried out carefully, sums and differences of functions are formed accurately and their domains are determined correctly.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
