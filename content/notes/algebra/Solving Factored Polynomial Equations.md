+++
title = "Solving Factored Polynomial Equations"
description = ""
date = 2026-12-23T09:35:37-08:00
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
Understand how to solve a factored polynomial equation by using the zero-product property—confirming that the product is set equal to zero, setting each factor equal to zero as a separate equation, solving each resulting equation, factoring any factor that is still factorable, and checking each candidate—while accounting for repeated factors and their multiplicities, as shown through worked examples with three linear factors and with a repeated factor plus a quadratic factor.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving a factored polynomial equation means finding every value of the variable that makes an equation written as a product of factors equal to zero true, using the zero-product property that a product equals zero exactly when at least one of its factors equals zero. The procedure is to confirm the equation is already in factored form with one side equal to zero, set each factor equal to zero as a separate equation, solve each resulting equation for the variable, and then check each candidate in the original equation. The purpose is to break a higher-degree equation into simpler equations that can each be solved directly, and the zero-product property applies only when the product is set equal to zero, never when it equals a nonzero number.

**Worked example 1: solving an equation with three linear factors.** Solve

\[
(x - 1)(x + 4)(2x - 3) = 0
\]

Step 1 — Confirm the product form. The left side is a product of three factors and the right side is zero, so the zero-product property applies directly.

Step 2 — Set each factor equal to zero:

\[
x - 1 = 0 \qquad \text{or} \qquad x + 4 = 0 \qquad \text{or} \qquad 2x - 3 = 0
\]

Step 3 — Solve the first equation. Adding 1 to both sides gives

\[
x = 1
\]

Step 4 — Solve the second equation. Subtracting 4 from both sides gives

\[
x = -4
\]

Step 5 — Solve the third equation. Adding 3 to both sides gives \(2x = 3\), and dividing by 2 gives

\[
x = \frac{3}{2}
\]

Step 6 — Check each candidate in the original equation. Substituting \(x = 1\) makes the first factor zero, so the product is zero; substituting \(x = -4\) makes the second factor zero; and substituting \(x = \frac{3}{2}\) makes the third factor zero, so all three candidates are valid. The solution set is

\[
\left\{-4, \ 1, \ \frac{3}{2}\right\}
\]

**Worked example 2: solving an equation with a repeated factor and a quadratic factor.** Solve

\[
x^2(x - 2)(x^2 - 9) = 0
\]

Step 1 — Confirm the product form. The left side is a product of factors and the right side is zero, so the zero-product property applies.

Step 2 — Factor any factor that is still factorable. The factor \(x^2 - 9\) is a difference of squares, so it factors as \((x - 3)(x + 3)\), giving

\[
x^2(x - 2)(x - 3)(x + 3) = 0
\]

Step 3 — Set each distinct factor equal to zero:

\[
x = 0 \qquad \text{or} \qquad x - 2 = 0 \qquad \text{or} \qquad x - 3 = 0 \qquad \text{or} \qquad x + 3 = 0
\]

Step 4 — Solve each equation. The factor \(x^2 = 0\) gives the repeated solution \(x = 0\) with multiplicity 2, and the other factors give

\[
x = 2, \qquad x = 3, \qquad x = -3
\]

Step 5 — List the solutions and account for multiplicity. The distinct solutions are \(x = 0\), \(x = 2\), \(x = 3\), and \(x = -3\), with \(x = 0\) counted twice because of the repeated factor \(x^2\). Checking each candidate confirms that it makes at least one factor zero, so the product is zero, and the solution set is

\[
\{-3, \ 0, \ 2, \ 3\}
\]

with the zero having multiplicity 2.

In both examples the equation is in factored form with one side equal to zero, so each factor is set to zero separately and each resulting equation is solved for the variable. A repeated factor such as \(x^2\) produces a repeated solution that is listed once in the solution set but counted with its multiplicity, and a factor that is still factorable, such as a difference of squares, should be factored first so every linear factor is found. The zero-product property is the reason this method works, and it does not apply when the product equals a nonzero number. When these steps are followed, factored polynomial equations are solved accurately and all solutions, including multiplicities, are identified.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
