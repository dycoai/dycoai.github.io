+++
title = "Inner Function"
description = ""
date = 2026-12-26T15:15:27-08:00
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
Understand what the inner function in a composition of functions is—the function \\(g\\) in the composition \\((f\circ g)(x)=f(g(x))\\), which is applied first to the original input \\(x\\) and produces the output \\(g(x)\\) that becomes the input to the outer function \\(f\\). Recognize that composite functions are evaluated from the inside out and that reversing the order of composition exchanges the roles of the inner and outer functions and generally produces a different result. Understand that a composition is defined only when the original input belongs to the domain of the inner function and its output belongs to the domain of the outer function, as shown through worked examples of a linear inner function composed with a quadratic outer function and a linear inner function composed with a square-root outer function that imposes a domain restriction.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
In a composition of functions, the inner function is the function that is applied first, and its output becomes the input to the other function, called the outer function. The composition of $f$ with $g$ is written $(f \circ g)(x)$, which means $f(g(x))$, and in this notation $g$ is the inner function while $f$ is the outer function. The inner function's role is to take the original input $x$ and produce a value $g(x)$, and that value is then fed into the outer function as its input. In symbols, for an input $x$, the inner function determines the input to the outer function through the relationship

$$
(f \circ g)(x) = f(g(x))
$$

The order matters: $g$ works first and $f$ works second, so the expression is read from the inside out. If the roles were reversed, as in $(g \circ f)(x) = g(f(x))$, the outer and inner functions would swap and the result would generally be different.

**Example 1: identifying the inner function from notation and evaluating it.** Suppose $f(x) = x^2 + 1$ and $g(x) = 3x - 2$, and we want to evaluate $(f \circ g)(4)$.

Step 1 — Identify the inner function. In $(f \circ g)(4)$, the function applied first is $g$, so $g$ is the inner function and $f$ is the outer function. The composition means $f(g(4))$, so the inner function's output will become the input to $f$.

Step 2 — Evaluate the inner function at the given input. Substitute $x = 4$ into $g$:

$$
g(4) = 3(4) - 2 = 12 - 2 = 10
$$

So the inner function turns the original input $4$ into the value $10$.

Step 3 — Feed that output into the outer function. The value $10$ is now the input to $f$, so substitute $10$ into $f$:

$$
f(10) = 10^2 + 1 = 100 + 1 = 101
$$

Therefore $(f \circ g)(4) = 101$. The inner function $g$ determined the input $10$ that the outer function $f$ received, and reversing the order would give a different result: $(g \circ f)(4) = g(17) = 3(17) - 2 = 49$, showing that the inner function's position is what fixes the order of operations.

**Example 2: an inner function inside a square root.** Suppose $f(x) = \sqrt{x + 5}$ and $g(x) = 2x - 1$, and we want to evaluate $(f \circ g)(3)$.

Step 1 — Identify the inner function. In $(f \circ g)(3)$, the inner function is $g$, because the composition means $f(g(3))$ and $g$ is applied first. The expression inside the square root of $f$ is where the inner function's output will land.

Step 2 — Evaluate the inner function. Substitute $x = 3$ into $g$:

$$
g(3) = 2(3) - 1 = 6 - 1 = 5
$$

So the inner function turns the input $3$ into the value $5$.

Step 3 — Feed that output into the outer function. Substitute $5$ into $f$, which places it inside the square root:

$$
f(5) = \sqrt{5 + 5} = \sqrt{10}
$$

Therefore $(f \circ g)(3) = \sqrt{10}$, which is approximately $3.16$. Here the inner function $g$ produced the value $5$ that became the input to the outer function $f$, and without $g$ working first the expression $f(g(3))$ could not be evaluated.

Step 4 — Check the domain of the composition. Notice that the domain of the composition depends on both the inner and outer functions: the original input must belong to the domain of $g$, and the output $g(x)$ must belong to the domain of $f$. The general condition is

$$
\operatorname{Dom}(f \circ g) = \{x \in \operatorname{Dom}(g) : g(x) \in \operatorname{Dom}(f)\}
$$

In this example, the composition simplifies to $(f \circ g)(x) = \sqrt{2x + 4}$. For the square root to be defined over the real numbers, the inside must be nonnegative:

$$
2x + 4 \geq 0 \quad \Rightarrow \quad x \geq -2
$$

Since $g$ itself accepts all real inputs, the only restriction comes from the outer function's square root, so the domain of the composition is $[-2, \infty)$. If $g(x)$ produced a value below $-5$, the square root would be undefined over the real numbers, which is why the composition is defined only when $x \geq -2$.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
