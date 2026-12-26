+++
title = "Outer Function"
description = ""
date = 2026-12-26T15:17:28-08:00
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
Understand what the outer function in a composition of functions is—the function \\(f\\) in the composition \\((f\circ g)(x)=f(g(x))\\), which is applied second and acts on the output \\(g(x)\\) of the inner function rather than directly on the original input \\(x\\). Recognize that the outer function determines the final operation in the composition and that reversing the order of composition exchanges the roles of the inner and outer functions and generally produces a different result. Understand how the domain of the outer function restricts which outputs of the inner function are acceptable and, consequently, which original inputs are permitted in the composition, as shown through worked examples of a quadratic outer function acting on the output of a linear inner function and a square-root outer function imposing a domain restriction on the composition.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
In a composition of functions, the outer function is the function that is applied second, and it receives the output of the other function, called the inner function, as its input. The composition of $f$ with $g$ is written $(f \circ g)(x)$, which means $f(g(x))$, and in this notation $f$ is the outer function while $g$ is the inner function. The outer function's role is to take the value $g(x)$ that the inner function has already produced and apply its own rule to that value. In symbols, the outer function acts on the inner function's output through the relationship

$$
(f \circ g)(x) = f(g(x))
$$

The inner function works first and the outer function works second, so the expression is read from the inside out. The outer function never sees the original input $x$ directly; it only sees the value that the inner function hands to it. If the roles were reversed, as in $(g \circ f)(x) = g(f(x))$, the outer and inner functions would swap and the result would generally be different.

**Example 1: an outer function that squares its input.** Suppose $f(x) = x^2 + 1$ and $g(x) = 3x - 2$, and we want to evaluate $(f \circ g)(4)$.

Step 1 — Identify the outer function. In $(f \circ g)(4)$, the function applied second is $f$, so $f$ is the outer function and $g$ is the inner function. The composition means $f(g(4))$, so the outer function $f$ will act on whatever value $g$ produces.

Step 2 — Let the inner function produce its output. Substitute $x = 4$ into $g$:

$$
g(4) = 3(4) - 2 = 12 - 2 = 10
$$

So the inner function hands the value $10$ to the outer function.

Step 3 — Apply the outer function to that output. The outer function $f$ squares its input and adds $1$, so substitute $10$ into $f$:

$$
f(10) = 10^2 + 1 = 100 + 1 = 101
$$

Therefore $(f \circ g)(4) = 101$. The outer function $f$ acted on the value $10$ supplied by the inner function, and it never used the original input $4$ directly. Reversing the order would make $f$ the inner function and $g$ the outer function, giving $(g \circ f)(4) = g(17) = 3(17) - 2 = 49$, which shows that the outer function's position fixes which rule is applied last.

**Example 2: an outer function that takes a square root.** Suppose $f(x) = \sqrt{x + 5}$ and $g(x) = 2x - 1$, and we want to evaluate $(f \circ g)(3)$.

Step 1 — Identify the outer function. In $(f \circ g)(3)$, the function applied second is $f$, so $f$ is the outer function and $g$ is the inner function. The composition means $f(g(3))$, so the outer function $f$ will act on the value that $g$ produces.

Step 2 — Let the inner function produce its output. Substitute $x = 3$ into $g$:

$$
g(3) = 2(3) - 1 = 6 - 1 = 5
$$

So the inner function hands the value $5$ to the outer function.

Step 3 — Apply the outer function to that output. The outer function $f$ adds $5$ to its input and takes the square root, so substitute $5$ into $f$:

$$
f(5) = \sqrt{5 + 5} = \sqrt{10}
$$

Therefore $(f \circ g)(3) = \sqrt{10}$, which is approximately $3.16$. Here the outer function $f$ acted on the value $5$ supplied by the inner function, and it was the outer function's square root that determined whether the composition was defined at all.

Step 4 — Check how the outer function affects the domain. Because the outer function here contains a square root, the value handed to it by the inner function must be at least $-5$; otherwise the square root would be undefined over the real numbers. The composition simplifies to $(f \circ g)(x) = \sqrt{2x + 4}$, and requiring the inside to be nonnegative gives

$$
2x + 4 \geq 0 \quad \Rightarrow \quad x \geq -2
$$

so the domain of the composition is $[-2, \infty)$. This shows that the outer function's rule can restrict which outputs of the inner function are acceptable, and therefore which original inputs are allowed.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
