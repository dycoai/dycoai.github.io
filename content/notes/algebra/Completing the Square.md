+++
title = "Completing the Square"
description = ""
date = 2026-12-21T08:35:24-08:00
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
Understand how completing the square rewrites a quadratic expression \(ax^2 + bx + c\) into the vertex form \(a(x - h)^2 + k\)—a perfect square plus a constant—by factoring out the leading coefficient, taking half the \(x\)-coefficient and squaring it, adding and subtracting that value to keep the expression unchanged, rewriting the perfect square, and combining constants, as shown through worked examples that reveal the parabola's vertex.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Completing the square is a method that rewrites a quadratic expression \(ax^2 + bx + c\) into the form \(a(x - h)^2 + k\), turning it into a perfect square plus a constant so the vertex and the solutions of the related equation become easy to read. The procedure is to factor the leading coefficient out of the \(x\)-terms, take half of the remaining \(x\)-coefficient, square it, add and subtract that value inside the parentheses to keep the expression unchanged, rewrite the first three terms as a perfect square, and then distribute the leading coefficient and combine the constants. The purpose is to reveal the vertex \((h, k)\) of the parabola directly, to convert between general form and vertex form, and to solve quadratic equations that do not factor easily, since the completed-square form can be solved by taking a square root.

**Worked example 1: completing the square with a leading coefficient of 1.** Rewrite \(x^2 + 6x + 5\) in vertex form.

Step 1 — Factor out the leading coefficient from the \(x\)-terms. Since the leading coefficient is 1, no factoring is needed, and the expression is

\[
x^2 + 6x + 5
\]

Step 2 — Find the value that completes the square. Take half of the \(x\)-coefficient 6, which is 3, and square it to get 9.

Step 3 — Add and subtract that value inside the expression to keep it unchanged:

\[
x^2 + 6x + 9 - 9 + 5
\]

Step 4 — Rewrite the first three terms as a perfect square. The expression \(x^2 + 6x + 9\) is \((x + 3)^2\), so the expression becomes

\[
(x + 3)^2 - 9 + 5
\]

Step 5 — Combine the constants:

\[
(x + 3)^2 - 4
\]

So the completed-square form is \((x + 3)^2 - 4\), which shows that the vertex of the parabola \(y = x^2 + 6x + 5\) is \((-3, -4)\), and checking by expanding returns \(x^2 + 6x + 9 - 4 = x^2 + 6x + 5\).

**Worked example 2: completing the square with a leading coefficient other than 1.** Rewrite \(2x^2 - 12x + 7\) in vertex form.

Step 1 — Factor the leading coefficient out of the \(x\)-terms. Factor 2 out of the first two terms, leaving the constant alone:

\[
2(x^2 - 6x) + 7
\]

Step 2 — Find the value that completes the square. Take half of the \(x\)-coefficient inside the parentheses, which is \( -6 \), giving \( -3 \), and square it to get 9.

Step 3 — Add and subtract that value inside the parentheses:

\[
2(x^2 - 6x + 9 - 9) + 7
\]

Step 4 — Rewrite the first three terms as a perfect square:

\[
2\left((x - 3)^2 - 9\right) + 7
\]

Step 5 — Distribute the leading coefficient 2 and combine the constants. Multiplying the \( -9 \) by 2 gives

\[
2(x - 3)^2 - 18 + 7
\]

and combining \( -18 \) and 7 gives

\[
2(x - 3)^2 - 11
\]

So the completed-square form is \(2(x - 3)^2 - 11\), which shows that the vertex of the parabola \(y = 2x^2 - 12x + 7\) is \((3, -11)\), and checking by expanding returns \(2(x^2 - 6x + 9) - 11 = 2x^2 - 12x + 18 - 11 = 2x^2 - 12x + 7\).

In both examples the procedure is the same: factor the leading coefficient out of the \(x\)-terms, take half of the remaining \(x\)-coefficient and square it, add and subtract that value inside the parentheses, rewrite the perfect square, and then distribute and combine the constants. The completed-square form \(a(x - h)^2 + k\) reveals the vertex \((h, k)\) directly and makes the equation easy to solve by isolating the squared term and taking a square root. Adding and subtracting the same value keeps the expression unchanged, so the completed-square form is always equivalent to the original quadratic. When these steps are followed, any quadratic expression is rewritten in vertex form accurately and its vertex is identified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
