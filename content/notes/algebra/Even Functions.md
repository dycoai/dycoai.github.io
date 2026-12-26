+++
title = "Even Functions"
description = ""
date = 2026-12-26T14:20:18-08:00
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
subjects = ["algebra","precalculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand what an even function is—a function that produces the same output for opposite inputs, satisfying the mathematical condition \\(f(-x)=f(x)\\) for every \\(x\\) in its domain—and why its domain must be symmetric about zero, meaning that whenever \\(x\\) belongs to the domain, \\(-x\\) must also belong to it. Recognize the graphical symmetry of an even function about the \\(y\\)-axis, where every point \\((x,y)\\) has a corresponding point \\((-x,y)\\), and understand how to verify whether a function is even by substituting \\(-x\\) for \\(x\\), simplifying the resulting expression, and comparing it with the original function, as shown through worked examples of a quadratic function and a polynomial function containing only even powers of \\(x\\).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An even function is a function that gives the same output for opposite inputs, so plugging in $-x$ produces exactly what plugging in $x$ produces. Its general mathematical condition is

$$
f(-x) = f(x)
$$

for every input $x$ in the function's domain. Two symmetry requirements go with this condition. First, the domain must be symmetric about zero, meaning that whenever a number $x$ is allowed as an input, its opposite $-x$ is also allowed; otherwise the condition could not even be checked for that input. Second, the graph is symmetric about the $y$-axis, meaning the left half of the graph is a mirror image of the right half across the vertical axis, so every point $(x, y)$ on the graph has a matching point $(-x, y)$ on the graph. In plain terms, the two sides of the picture match when folded along the vertical axis.

**Example 1: the basic parabola.** The function $f(x) = x^2$ is even. Checking the condition at $x = 3$ gives $f(3) = 9$, and at the opposite input,

$$
f(-3) = (-3)^2 = 9
$$

which equals $f(3)$, confirming the rule. Because squaring removes the sign of the input, the same match happens for every real number, and the domain is all real numbers, which is symmetric about zero. The graph is the familiar upward-opening parabola with its lowest point at the origin; the point $(3, 9)$ on the right has the mirror partner $(-3, 9)$ on the left, and the vertical line $x = 0$ acts as the fold line. Adding a constant, as in $f(x) = x^2 + 4$, keeps the function even, because the constant shifts the graph up without changing the left-right match.

**Example 2: an even power and an even polynomial.** The function $f(x) = x^4 - 3x^2$ is also even, even though it has two terms. Checking the condition by substituting $-x$ gives

$$
f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x)
$$

because both powers, 4 and 2, are even, so the minus signs disappear. The domain is all real numbers, again symmetric about zero. Its graph looks like a flattened W: it rises on both far ends, dips down on each side of the center, and has a small peak at the origin, and every point on the right has a matching point on the left at the same height. A quick way to spot an even polynomial is to check that every term contains an even power of $x$; if any odd power appears, as in $f(x) = x^3$, the function is not even, since $f(-2) = -8$ does not equal $f(2) = 8$. Being even is also different from being one-to-one: an even function typically gives the same output for two different inputs, so it usually has no inverse unless its domain is restricted.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
