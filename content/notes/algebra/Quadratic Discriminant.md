+++
title = "Quadratic Discriminant"
description = ""
date = 2026-12-13T10:38:33-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Define the quadratic discriminant, illustrate with a simple example, and state when it applies.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The quadratic discriminant is the expression \(b^2 - 4ac\), taken from the coefficients of a quadratic equation written in standard form

\[
ax^2 + bx + c = 0
\]

and it determines how many real solutions the equation has and what kind they are. Because the quadratic formula places the discriminant under a square root, its sign controls whether that square root is a real number, zero, or imaginary, which in turn decides the number and type of the equation's solutions. The discriminant does not give the solutions themselves—only a reliable prediction of their nature, which is why it is usually computed before doing any further work.

A simple example makes this concrete. Consider the quadratic equation

\[
2x^2 - 4x + 1 = 0
\]

Here the coefficients are \(a = 2\), \(b = -4\), and \(c = 1\). Substituting into the discriminant gives

\[
b^2 - 4ac = (-4)^2 - 4(2)(1) = 16 - 8 = 8
\]

Since \(8\) is positive, the equation has two distinct real solutions. Checking with the quadratic formula confirms this, because the square root of \(8\) is a real number:

\[
x = \frac{4 \pm \sqrt{8}}{4}
\]

Now compare a case with a zero discriminant, such as

\[
x^2 - 6x + 9 = 0
\]

where \(a = 1\), \(b = -6\), and \(c = 9\). The discriminant is

\[
(-6)^2 - 4(1)(9) = 36 - 36 = 0
\]

so the equation has exactly one real solution, a repeated root, which here is \(x = 3\). And for a negative discriminant, consider

\[
x^2 + 2x + 5 = 0
\]

where \(a = 1\), \(b = 2\), and \(c = 5\). The discriminant is

\[
2^2 - 4(1)(5) = 4 - 20 = -16
\]

which is negative, so the equation has no real solutions and instead has two non-real complex solutions.

These predictions hold under clear conditions. The equation must first be written in standard form with all terms on one side, since the discriminant is defined only for the coefficients \(a\), \(b\), and \(c\) of \(ax^2 + bx + c = 0\); a rearranged equation will give the wrong coefficients if used directly. The coefficient \(a\) must be nonzero, because otherwise the equation is linear rather than quadratic and the discriminant does not apply. When the discriminant is positive, there are two distinct real solutions; when it is zero, there is exactly one real solution counted twice; and when it is negative, there are no real solutions but two complex conjugate solutions, which is consistent with the Complex Conjugate Theorem for real coefficients. The discriminant itself may be any real number, and its value does not depend on the variable \(x\) at all—only on the three coefficients—so it is a fixed property of the equation rather than of any particular input. Finally, the discriminant predicts the number and type of solutions but never their values, and a positive discriminant guarantees two real solutions even when those solutions turn out to be irrational and therefore not visible as neat integer intercepts on a graph.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
