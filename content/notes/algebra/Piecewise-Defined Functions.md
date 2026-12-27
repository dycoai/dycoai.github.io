+++
title = "Piecewise-Defined Functions"
description = ""
date = 2026-12-26T15:35:48-08:00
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
subjects = ["algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what a piecewise-defined function is—a single function defined by different mathematical expressions on specified subsets of its domain, using braces to group each expression with its corresponding condition—and how these conditions collectively ensure that every input in the domain produces exactly one output, with overlapping expressions required to agree on shared inputs. Understand how to evaluate a piecewise-defined function by identifying the condition satisfied by a given input, selecting the corresponding expression, and substituting the input into that expression while accounting for boundary inclusion and exclusion. Learn how to determine the domain by combining the input subsets and the range by combining the outputs attained by each piece, as shown through worked examples of a two-piece shipping cost function with a restricted domain and a three-piece function combining linear, constant, and quadratic expressions with a full real domain and a disconnected range.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A piecewise-defined function is a single function defined by different mathematical expressions on specified subsets of its domain, written using a large brace that groups each expression with its corresponding condition, as in

\[
f(x) = \begin{cases} \text{expression}_1 & \text{if } x \text{ satisfies condition}_1 \\ \text{expression}_2 & \text{if } x \text{ satisfies condition}_2 \\ \ \vdots & \end{cases}
\]

The conditions, usually inequalities, determine which rule applies to a given input, and they must collectively ensure that every input in the domain produces exactly one output: the conditions should cover the whole domain and not overlap, or if they do overlap, the corresponding expressions must agree on the overlapping inputs so the function remains single-valued. Interpreting piecewise notation means locating the input in the conditions, selecting the matching expression, and substituting the input into that expression, while paying attention to whether each boundary is included with \(\le\) or \(\ge\) or excluded with \(<\) or \(>\), since a boundary value may belong to one piece and not another.

**Worked example 1: a two-piece function modeling shipping costs by package weight.** A shipping company charges according to the weight \(w\) of a package in kilograms:

\[
C(w) = \begin{cases} 5 & \text{if } 0 < w \le 2 \\ 5 + 3(w - 2) & \text{if } w > 2 \end{cases}
\]

The first piece is a flat 5-dollar charge for packages up to 2 kilograms, and the second piece adds 3 dollars for each kilogram above 2. Find the cost for a 1.5-kilogram package, a 2-kilogram package, and a 4-kilogram package, and state the domain.

Step 1 — Determine the domain from the conditions. The first condition \(0 < w \le 2\) covers weights greater than 0 up to and including 2, and the second condition \(w > 2\) covers weights above 2. Together they cover every positive weight with no overlap and no gap, so the domain is \(w > 0\), written as

\[
(0, \infty)
\]

and a weight of 0 or a negative weight is excluded because packages have positive weight.

Step 2 — Evaluate the cost for \(w = 1.5\). Since \(1.5\) satisfies \(0 < 1.5 \le 2\), the first piece applies, so

\[
C(1.5) = 5
\]

dollars, the flat charge, because the package weighs no more than 2 kilograms.

Step 3 — Evaluate the cost for \(w = 2\). Since \(2\) satisfies \(0 < 2 \le 2\) because the first condition includes 2 with \(\le\), the first piece applies, giving

\[
C(2) = 5
\]

dollars. The boundary value 2 belongs to the first piece, and the second condition \(w > 2\) excludes 2, so there is no ambiguity at the boundary.

Step 4 — Evaluate the cost for \(w = 4\). Since \(4 > 2\), the second piece applies:

\[
C(4) = 5 + 3(4 - 2) = 5 + 3(2) = 5 + 6 = 11
\]

dollars, consisting of the 5-dollar base charge plus 3 dollars for each of the 2 kilograms above 2. The cost increases continuously from 5 dollars at \(w = 2\) to 11 dollars at \(w = 4\), and the function is single-valued because the conditions do not overlap.

**Worked example 2: a three-piece function combining linear, constant, and quadratic expressions.** Consider the function

\[
g(x) = \begin{cases} 2x + 1 & \text{if } x < -1 \\ 3 & \text{if } -1 \le x \le 2 \\ x^2 - 1 & \text{if } x > 2 \end{cases}
\]

The first piece is linear, the second is constant, and the third is quadratic. Evaluate \(g(-3)\), \(g(-1)\), \(g(2)\), \(g(3)\), and \(g(0)\), and state the domain and range.

Step 1 — Determine the domain from the conditions. The first condition \(x < -1\) covers \((-\infty, -1)\), the second \(-1 \le x \le 2\) covers \([-1, 2]\), and the third \(x > 2\) covers \((2, \infty)\). The boundary \(-1\) belongs to the second piece because the first excludes it and the second includes it with \(\le\), and the boundary \(2\) belongs to the second piece because the second includes it with \(\le\) and the third excludes it with \(>\). The conditions cover every real number with no overlap and no gap, so the domain is

\[
(-\infty, \infty)
\]

Step 2 — Evaluate \(g(-3)\). Since \(-3 < -1\), the first piece applies:

\[
g(-3) = 2(-3) + 1 = -6 + 1 = -5
\]

Step 3 — Evaluate \(g(-1)\). The boundary \(-1\) satisfies \(-1 \le -1 \le 2\), so the second piece applies rather than the first, giving

\[
g(-1) = 3
\]

because the first condition \(x < -1\) excludes \(-1\). This shows how boundary inclusion determines which rule is used.

Step 4 — Evaluate \(g(0)\). Since \(-1 \le 0 \le 2\), the second piece applies:

\[
g(0) = 3
\]

Step 5 — Evaluate \(g(2)\). The boundary \(2\) satisfies \(-1 \le 2 \le 2\), so the second piece applies, giving

\[
g(2) = 3
\]

because the third condition \(x > 2\) excludes 2. The constant piece therefore takes the value 3 throughout the closed interval \([-1, 2]\), including both endpoints.

Step 6 — Evaluate \(g(3)\). Since \(3 > 2\), the third piece applies:

\[
g(3) = 3^2 - 1 = 9 - 1 = 8
\]

Step 7 — Determine the range from the pieces. The first piece \(2x + 1\) on \((-\infty, -1)\) is increasing and approaches \(2(-1) + 1 = -1\) as \(x\) approaches \(-1\) from the left, so its range is \((-\infty, -1)\). The second piece is the constant 3 on \([-1, 2]\), so its range is the single value \(\{3\}\). The third piece \(x^2 - 1\) on \((2, \infty)\) is increasing and starts above \(2^2 - 1 = 3\), so its range is \((3, \infty)\). Combining the three ranges gives

\[
(-\infty, -1) \cup \{3\} \cup (3, \infty) = (-\infty, -1) \cup [3, \infty)
\]

so the range is all real numbers less than \(-1\) together with all real numbers greater than or equal to 3, with the value 3 attained on the constant piece and the values between \(-1\) and 3 not attained.

In both examples the piecewise notation grouped each expression with its condition, and evaluating the function meant checking which condition the input satisfied and then substituting into the matching expression. For the shipping cost function the flat piece applied for \(0 < w \le 2\), giving 5 dollars at both 1.5 and 2 kilograms, and the linear piece applied for \(w > 2\), giving 11 dollars at 4 kilograms, with the boundary 2 included in the first piece and excluded from the second. For the three-piece function the linear piece applied for \(x < -1\), the constant piece for \(-1 \le x \le 2\), and the quadratic piece for \(x > 2\), so the boundaries \(-1\) and \(2\) both belonged to the constant piece and gave the value 3, while \(-3\) gave \(-5\) and \(3\) gave \(8\). The conditions covered the entire domain with no overlap, so every input produced exactly one output, and boundary inclusion and exclusion decided which rule applied at the endpoints. When the conditions are checked first and the matching expression is used, piecewise-defined functions are interpreted and evaluated accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
