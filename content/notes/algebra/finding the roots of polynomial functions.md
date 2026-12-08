+++
title = "Finding the Roots of Polynomial Functions"
description = ""
date = 2026-12-05T13:33:35+08:00
draft = false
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




[task-instruction title="Task Instruction - DeepSeek"]
three concrete examples of finding the roots with detailed calculation explanations in each of three sections, each sections contains paragraphs and sentences of varying lengths, with variables placed in the prose, and the longer mathematical expressions and longer mathematical calculation steps be displayed in the middle of individual lines, in math notation.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
# Three Concrete Examples of Finding Roots

## Section 1: Factoring a Quadratic by Inspection

When a quadratic polynomial can be factored over the integers, finding its roots is often the fastest route. Consider the equation \(x^2 - 5x + 6 = 0\). The leading coefficient is 1, so we look for two integers \(p\) and \(q\) whose product equals the constant term 6 and whose sum equals the coefficient of \(x\), namely \(-5\).

We need \(pq = 6\) and \(p + q = -5\). Testing factor pairs of 6, we find that \(-2\) and \(-3\) work, since \((-2)(-3) = 6\) and \((-2) + (-3) = -5\). This lets us rewrite the polynomial as a product:

\[
x^2 - 5x + 6 = (x - 2)(x - 3).
\]

Now the zero-product property applies: a product is zero exactly when at least one factor is zero. Setting each factor equal to zero gives two simple linear equations,

\[
x - 2 = 0 \quad \text{or} \quad x - 3 = 0,
\]

whose solutions are \(x = 2\) and \(x = 3\). We can verify by substitution: \(2^2 - 5(2) + 6 = 4 - 10 + 6 = 0\), and likewise \(3^2 - 5(3) + 6 = 9 - 15 + 6 = 0\). Both values satisfy the original equation, so the roots are \(x = 2\) and \(x = 3\). This method is elegant but depends on the polynomial factoring nicely; when it does not, we turn to the quadratic formula.

## Section 2: Applying the Quadratic Formula

Not every quadratic factors conveniently, but the quadratic formula always works. Take \(2x^2 + 3x - 2 = 0\), where \(a = 2\), \(b = 3\), and \(c = -2\). The formula states that the roots of \(ax^2 + bx + c = 0\) are given by

\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.
\]

The expression under the square root, called the discriminant, determines the nature of the roots. Here we compute it first:

\[
b^2 - 4ac = 3^2 - 4(2)(-2) = 9 + 16 = 25.
\]

Since the discriminant is positive, there are two distinct real roots. Substituting the values into the formula,

\[
x = \frac{-3 \pm \sqrt{25}}{2(2)} = \frac{-3 \pm 5}{4}.
\]

We now split into the two cases. With the plus sign, \(x = \frac{-3 + 5}{4} = \frac{2}{4} = \frac{1}{2}\). With the minus sign, \(x = \frac{-3 - 5}{4} = \frac{-8}{4} = -2\). Checking the first root in the original equation gives \(2\left(\tfrac{1}{2}\right)^2 + 3\left(\tfrac{1}{2}\right) - 2 = \tfrac{1}{2} + \tfrac{3}{2} - 2 = 0\), and checking the second gives \(2(-2)^2 + 3(-2) - 2 = 8 - 6 - 2 = 0\). Hence the roots are \(x = \tfrac{1}{2}\) and \(x = -2\).

## Section 3: Finding Roots by Completing the Square

A third approach, completing the square, both finds the roots and reveals the vertex of the parabola. Consider \(x^2 + 6x + 5 = 0\). We begin by moving the constant to the right side:

\[
x^2 + 6x = -5.
\]

To complete the square on the left, we take half of the coefficient of \(x\), which is \(\frac{6}{2} = 3\), and square it to get 9. Adding 9 to both sides preserves equality:

\[
x^2 + 6x + 9 = -5 + 9 = 4.
\]

The left side is now a perfect square, since it equals \((x + 3)^2\). Thus the equation becomes

\[
(x + 3)^2 = 4.
\]

Taking the square root of both sides introduces a plus-or-minus sign, because both \(2^2\) and \((-2)^2\) equal 4:

\[
x + 3 = \pm 2.
\]

Solving the two linear equations \(x + 3 = 2\) and \(x + 3 = -2\) yields \(x = -1\) and \(x = -5\). As a check, substituting \(x = -1\) gives \((-1)^2 + 6(-1) + 5 = 1 - 6 + 5 = 0\), and substituting \(x = -5\) gives \(25 - 30 + 5 = 0\). The roots are therefore \(x = -1\) and \(x = -5\), and the intermediate form \((x+3)^2 = 4\) confirms that the parabola's vertex sits at \((-3, -4)\), consistent with the roots being symmetric about \(x = -3\).
[/llm-response]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
