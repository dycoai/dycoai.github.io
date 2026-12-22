+++
title = "Zero-Product Property"
description = ""
date = 2026-12-21T08:40:58-08:00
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
Understand what the zero-product property states—that if a product of factors equals zero, then at least one factor must be zero—and the condition under which it applies, namely that the expression must be a product set equal to zero rather than a sum or a nonzero value, and explore this property through worked examples that show how factoring an equation, setting each factor to zero, and checking the resulting solutions solves the equation.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The zero-product property states that if a product of two or more factors equals zero, then at least one of the factors must equal zero. Its general mathematical form is

\[
\text{If } ab = 0, \text{ then } a = 0 \text{ or } b = 0
\]

and more generally, for a product of several factors, if \(a_1 a_2 \cdots a_n = 0\), then at least one of the factors \(a_1, a_2, \ldots, a_n\) equals zero. The condition under which it applies is that the expression must be a product set equal to zero; it does not apply to a product equal to a nonzero number, since a product can equal a nonzero value without any factor being zero, and it does not apply directly to a sum. The property is the main reason factoring solves equations, because once a polynomial is factored and set equal to zero, each factor can be set to zero separately to find all solutions.

**Worked example 1: solving a factored quadratic equation.** Solve

\[
(x - 4)(x + 3) = 0
\]

Step 1 — Recognize the product form. The left side is already a product of two factors set equal to zero, so the zero-product property applies.

Step 2 — Set each factor equal to zero:

\[
x - 4 = 0 \qquad \text{or} \qquad x + 3 = 0
\]

Step 3 — Solve each equation. Adding 4 to both sides of the first gives \(x = 4\), and subtracting 3 from both sides of the second gives \(x = -3\).

Step 4 — Check both solutions in the original equation. Substituting \(x = 4\) gives \((4 - 4)(4 + 3) = 0 \cdot 7 = 0\), which is true, and substituting \(x = -3\) gives \((-3 - 4)(-3 + 3) = (-7) \cdot 0 = 0\), which is also true. So both values are solutions and the solution set is

\[
\{-3, 4\}
\]

**Worked example 2: factoring a quadratic equation first and then applying the property.** Solve

\[
x^2 - 5x + 6 = 0
\]

Step 1 — Factor the quadratic. Find two numbers that multiply to 6 and add to \( -5 \), namely \( -2 \) and \( -3 \), giving

\[
(x - 2)(x - 3) = 0
\]

Step 2 — Apply the zero-product property. Since the product equals zero, at least one factor must be zero, so

\[
x - 2 = 0 \qquad \text{or} \qquad x - 3 = 0
\]

Step 3 — Solve each equation. Adding 2 to both sides of the first gives \(x = 2\), and adding 3 to both sides of the second gives \(x = 3\).

Step 4 — Check both solutions in the original equation. Substituting \(x = 2\) gives \(4 - 10 + 6 = 0\), which is true, and substituting \(x = 3\) gives \(9 - 15 + 6 = 0\), which is also true. So both values are solutions and the solution set is

\[
\{2, 3\}
\]

In both examples the expression is written as a product equal to zero, and the zero-product property allows each factor to be set to zero separately. Solving each resulting linear equation gives the candidate solutions, and substituting each candidate back into the original equation confirms that it makes the product zero. The property applies only when the product equals zero, so factoring and setting the polynomial equal to zero are the essential first steps. When these steps are followed, quadratic and higher-degree equations in factored form are solved accurately and all solutions are verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
