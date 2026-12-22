+++
title = "Function Composition"
description = ""
date = 2026-12-14T15:12:08-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what function composition is, including its general form and why the order of the functions matters; then explore this through worked examples that show how to substitute one function into another, simplify the result, and determine the domain of the composed function.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Function composition is the process of applying one function to the output of another, so that the result of the first function becomes the input of the second. Its general form is written as

\[
(f \circ g)(x) = f(g(x))
\]

where \( f \) and \( g \) are the two functions, and the notation \( f \circ g \) is read as "\( f \) composed with \( g \)." The inner function \( g \) is applied first, and its output is fed into the outer function \( f \), so the order matters: \( f(g(x)) \) is generally not the same as \( g(f(x)) \). The domain of the composition consists of all \( x \) in the domain of \( g \) for which \( g(x) \) lies in the domain of \( f \).

**Worked example 1: find \( (f \circ g)(x) \) for \( f(x) = 2x + 3 \) and \( g(x) = x^2 - 1 \).**

Step 1 — Write the composition. By definition,

\[
(f \circ g)(x) = f(g(x))
\]

Step 2 — Substitute \( g(x) \) into \( f \). Replace every \( x \) in \( f \) with the expression \( x^2 - 1 \):

\[
f(g(x)) = 2(x^2 - 1) + 3
\]

Step 3 — Distribute. Multiply the 2 through the parentheses:

\[
= 2x^2 - 2 + 3
\]

Step 4 — Combine constants. Adding \( -2 \) and 3 gives

\[
(f \circ g)(x) = 2x^2 + 1
\]

Step 5 — Check the order with the reverse composition. Computing \( g(f(x)) \) instead gives \( (2x + 3)^2 - 1 = 4x^2 + 12x + 8 \), which is different, confirming that composition order matters.

**Worked example 2: find \( (f \circ g)(x) \) for \( f(x) = \sqrt{x - 2} \) and \( g(x) = x + 5 \).**

Step 1 — Write the composition. By definition,

\[
(f \circ g)(x) = f(g(x))
\]

Step 2 — Substitute \( g(x) \) into \( f \). Replace every \( x \) in \( f \) with \( x + 5 \):

\[
f(g(x)) = \sqrt{(x + 5) - 2}
\]

Step 3 — Simplify inside the radical. Combining \( 5 - 2 \) gives

\[
(f \circ g)(x) = \sqrt{x + 3}
\]

Step 4 — Determine the domain. The radicand requires \( x + 3 \geq 0 \), so \( x \geq -3 \), and since \( g(x) = x + 5 \) is defined for all real numbers, the composition's domain is \( x \geq -3 \). Checking the reverse composition \( g(f(x)) = \sqrt{x - 2} + 5 \) gives a different function with domain \( x \geq 2 \), again showing that order matters.

In both examples the procedure is the same: write the composition in the form \( f(g(x)) \), substitute the entire inner expression into the outer function wherever the variable appears, simplify the result, and determine the domain by checking both the inner function's domain and the values the outer function accepts. The inner function is always applied first, and the outer function second, so the substitution is the reverse of the notation's reading order. Simplification may involve distributing, combining constants, or simplifying inside a radical, and the domain requires attention whenever a square root or fraction appears. The reverse composition is worth computing as a check, since it usually produces a different function and demonstrates why the order cannot be swapped. When these steps are followed, the composed function is found exactly, along with its correct domain.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
