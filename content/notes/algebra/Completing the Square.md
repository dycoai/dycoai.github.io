+++
title = "Completing the Square"
description = ""
date = 2026-12-23T08:57:08-08:00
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
variation = "method"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how completing the square rewrites a quadratic expression \(ax^2 + bx + c\) into the form \(a(x - h)^2 + k\)—a squared binomial plus a constant—by factoring out the leading coefficient, taking half the remaining \(x\)-coefficient and squaring it, adding and subtracting that value to keep the expression unchanged, rewriting the perfect square, and distributing and combining constants, as shown through worked examples that reveal the parabola's vertex.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Completing the square is a procedure that rewrites a quadratic expression \(ax^2 + bx + c\) in the form \(a(x - h)^2 + k\), turning it into a squared binomial plus a constant so that the vertex and the solutions of the related equation become easy to read. The transformation starts by factoring the leading coefficient \(a\) out of the \(x\)-terms, then taking half of the remaining \(x\)-coefficient inside the parentheses and squaring it, adding and subtracting that square inside the parentheses to keep the expression unchanged, rewriting the first three terms as a perfect square, and finally distributing \(a\) and combining the constants. The general mathematical form of the transformation is

\[
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}
\]

where the quantity \(b/(2a)\) is half the \(x\)-coefficient after factoring out \(a\), and its square is added and subtracted to form the perfect square.

**Worked example 1: completing the square with a leading coefficient of 1.** Rewrite \(x^2 + 8x + 11\) in the form \((x - h)^2 + k\).

Step 1 — Factor the leading coefficient out of the \(x\)-terms. The leading coefficient is 1, so no factoring is needed:

\[
x^2 + 8x + 11
\]

Step 2 — Find the value that completes the square. Take half of the \(x\)-coefficient 8, which is 4, and square it to get 16.

Step 3 — Add and subtract that value inside the expression to keep it unchanged:

\[
x^2 + 8x + 16 - 16 + 11
\]

Step 4 — Rewrite the first three terms as a perfect square. The expression \(x^2 + 8x + 16\) is \((x + 4)^2\), so the expression becomes

\[
(x + 4)^2 - 16 + 11
\]

Step 5 — Combine the constants:

\[
(x + 4)^2 - 5
\]

So the completed-square form is \((x + 4)^2 - 5\), which shows that the vertex of the parabola \(y = x^2 + 8x + 11\) is \((-4, -5)\), and checking by expanding returns \(x^2 + 8x + 16 - 5 = x^2 + 8x + 11\).

**Worked example 2: completing the square with a fractional leading coefficient.** Rewrite \(2x^2 + 6x + 1\) in the form \(a(x - h)^2 + k\).

Step 1 — Factor the leading coefficient out of the \(x\)-terms. Factor 2 out of the first two terms:

\[
2(x^2 + 3x) + 1
\]

Step 2 — Find the value that completes the square. Take half of the \(x\)-coefficient 3 inside the parentheses, which is \(3/2\), and square it to get \(9/4\).

Step 3 — Add and subtract that value inside the parentheses:

\[
2\left(x^2 + 3x + \frac{9}{4} - \frac{9}{4}\right) + 1
\]

Step 4 — Rewrite the first three terms as a perfect square. The expression \(x^2 + 3x + 9/4\) is \((x + 3/2)^2\), so the expression becomes

\[
2\left(\left(x + \frac{3}{2}\right)^2 - \frac{9}{4}\right) + 1
\]

Step 5 — Distribute the leading coefficient 2. Multiplying the \(-9/4\) by 2 gives

\[
2\left(x + \frac{3}{2}\right)^2 - \frac{18}{4} + 1
\]

which simplifies to

\[
2\left(x + \frac{3}{2}\right)^2 - \frac{9}{2} + 1
\]

Step 6 — Combine the constants. Write 1 as \(2/2\) so the constants combine as \(-9/2 + 2/2 = -7/2\), giving

\[
2\left(x + \frac{3}{2}\right)^2 - \frac{7}{2}
\]

So the completed-square form is \(2(x + 3/2)^2 - 7/2\), which shows that the vertex of the parabola \(y = 2x^2 + 6x + 1\) is \((-3/2, -7/2)\), and checking by expanding returns \(2(x^2 + 3x + 9/4) - 7/2 = 2x^2 + 6x + 9/2 - 7/2 = 2x^2 + 6x + 1\).

In both examples the procedure is the same: factor the leading coefficient out of the \(x\)-terms, take half of the remaining \(x\)-coefficient and square it, add and subtract that value inside the parentheses, rewrite the perfect square, and then distribute and combine the constants. Adding and subtracting the same value keeps the expression unchanged, so the completed-square form is always equivalent to the original quadratic, and the form \(a(x - h)^2 + k\) reveals the vertex \((h, k)\) directly. Fractions may appear when the \(x\)-coefficient is not divisible by 2, and the arithmetic must be carried carefully through the distribution and the combination of constants. When these steps are followed, any quadratic expression is rewritten in completed-square form accurately and its vertex is identified.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]