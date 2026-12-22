+++
title = "Quadratic Equations"
description = ""
date = 2026-12-20T18:51:51-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what a quadratic equation is—an equation whose variable appears squared with a nonzero coefficient, written as \( ax^2 + bx + c = 0 \)—and how the number and type of its solutions depend on the discriminant, and explore this concept through examples that show a quadratic with two distinct real solutions and one with complex solutions, while contrasting it with a linear equation.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A quadratic equation is an equation in which the highest power of the variable is 2, written in the general mathematical form

\[
ax^2 + bx + c = 0
\]

where \( x \) is the variable, \( a \), \( b \), and \( c \) are real numbers, and \( a \neq 0 \). The requirement that \( a \) be nonzero is what keeps the equation quadratic, since a zero coefficient on \( x^2 \) would reduce it to a linear equation. A quadratic equation can have two distinct real solutions, one repeated real solution, or two complex solutions, depending on the value of the discriminant \( b^2 - 4ac \), and its solutions correspond to the x-intercepts of the parabola \( y = ax^2 + bx + c \). Common methods for solving quadratic equations include factoring, completing the square, and the quadratic formula.

**Example 1: a quadratic equation with two distinct real solutions.** The equation

\[
x^2 - 5x + 6 = 0
\]

has \( a = 1 \), \( b = -5 \), and \( c = 6 \), with \( a \neq 0 \), so it is quadratic. Factoring gives

\[
(x - 2)(x - 3) = 0
\]

so the solutions are \( x = 2 \) and \( x = 3 \), two distinct real values, and the corresponding parabola \( y = x^2 - 5x + 6 \) crosses the x-axis at \( (2, 0) \) and \( (3, 0) \).

**Example 2: a quadratic equation with no real solutions and a non-example.** The equation

\[
x^2 + 4 = 0
\]

has \( a = 1 \), \( b = 0 \), and \( c = 4 \), so it is quadratic, but subtracting 4 gives \( x^2 = -4 \), which has no real solution because no real number squares to a negative value. Its solutions are the complex numbers \( x = 2i \) and \( x = -2i \), and the parabola \( y = x^2 + 4 \) never crosses the x-axis. By contrast, the equation

\[
3x + 7 = 0
\]

is not quadratic because the highest power of \( x \) is 1, so it is a linear equation with the single solution \( x = -\frac{7}{3} \).

In both examples the equation qualifies as quadratic because the variable appears squared with a nonzero coefficient, and the number and type of solutions depend on the discriminant. A positive discriminant gives two distinct real solutions, as in the first example, a zero discriminant gives one repeated real solution, and a negative discriminant gives two complex conjugate solutions, as in the second example. Equations whose highest power is 1 or whose \( x^2 \) coefficient is zero are linear rather than quadratic. When these features are checked, a quadratic equation is identified and its solutions are found using factoring, completing the square, or the quadratic formula.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
