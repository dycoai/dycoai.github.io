+++
title = "Evaluating Piecewise-Defined Functions"
description = ""
date = 2026-12-26T14:18:45-08:00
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
variation = "procedure"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to evaluate a piecewise-defined function by comparing a given input with the conditions associated with each expression, selecting the expression whose condition the input satisfies, and substituting the input into that expression to calculate the corresponding output—so the choice of expression depends on the interval containing the input. Recognize the importance of distinguishing between strict and inclusive inequalities when evaluating inputs at interval boundaries, and understand that an input satisfying none of the conditions lies outside the function’s domain and has no defined function value, as shown through worked examples of a two-piece function with linear and quadratic expressions and a three-piece function with linear, constant, and quadratic expressions evaluated at inputs across different intervals and at an interval boundary.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
Evaluating a piecewise-defined function means choosing which of several expressions to use based on the value of the input. A piecewise-defined function is written as a list of expressions, each paired with a condition that tells which inputs it applies to, such as "use this expression when $x < 0$" or "use this expression when $x \geq 2$." To evaluate the function at a given input, you first compare the input with each condition to find the one it satisfies, and then you substitute the input into the expression attached to that condition. The conditions are usually written with inequalities, so the key step is checking which interval contains the input; exactly one condition should apply, and if none applies, the input is outside the function's domain. You never use more than one expression for a single input, and you never blend expressions together.

**Worked example 1: a two-piece function with a split at zero.** Suppose the function is defined by

$$
f(x) = \begin{cases} 2x + 1 & \text{if } x < 0 \\ x^2 - 3 & \text{if } x \geq 0 \end{cases}
$$

and the question asks for $f(-2)$ and then $f(2)$.

Step 1 — Identify the input for the first request. The request is for $f(-2)$, so the input is $x = -2$.

Step 2 — Compare the input with the conditions. Check $x < 0$: since $-2$ is less than $0$, this condition is true, and the first expression applies. The second condition $x \geq 0$ is false, so the second expression is not used.

Step 3 — Substitute into the chosen expression. Use $2x + 1$ with $x = -2$, which gives

$$
f(-2) = 2(-2) + 1 = -4 + 1 = -3
$$

Step 4 — Identify the input for the second request. The request is for $f(2)$, so the input is $x = 2$.

Step 5 — Compare the input with the conditions. Check $x < 0$: since $2$ is not less than $0$, this condition is false. Check $x \geq 0$: since $2$ is greater than or equal to $0$, this condition is true, so the second expression applies.

Step 6 — Substitute into the chosen expression. Use $x^2 - 3$ with $x = 2$, which gives

$$
f(2) = (2)^2 - 3 = 4 - 3 = 1
$$

So $f(-2) = -3$ and $f(2) = 1$, each obtained from a different expression because the two inputs fall on opposite sides of the split at zero.

**Worked example 2: a three-piece function and an input outside the domain.** Suppose the function is defined by

$$
g(x) = \begin{cases} -x + 4 & \text{if } x \leq -1 \\ 3 & \text{if } -1 < x < 2 \\ x^2 - 1 & \text{if } x \geq 2 \end{cases}
$$

and the question asks for $g(-1)$, then $g(0)$, then $g(3)$, and finally $g(-5)$.

Step 1 — Identify the first input. The request is for $g(-1)$, so the input is $x = -1$.

Step 2 — Compare with the conditions. Check $x \leq -1$: since $-1$ is equal to $-1$, this condition is true, so the first expression applies. Note that the middle condition $-1 < x < 2$ uses a strict inequality at $-1$, so it does not apply here.

Step 3 — Substitute into the first expression. Use $-x + 4$ with $x = -1$, which gives

$$
g(-1) = -(-1) + 4 = 1 + 4 = 5
$$

Step 4 — Identify the second input. The request is for $g(0)$, so the input is $x = 0$.

Step 5 — Compare with the conditions. Check $x \leq -1$: false, since $0$ is not less than or equal to $-1$. Check $-1 < x < 2$: true, since $0$ lies between $-1$ and $2$, so the middle expression applies.

Step 6 — Substitute into the middle expression. The middle expression is the constant $3$, so

$$
g(0) = 3
$$

Step 7 — Identify the third input. The request is for $g(3)$, so the input is $x = 3$.

Step 8 — Compare with the conditions. Check $x \leq -1$: false. Check $-1 < x < 2$: false, since $3$ is not less than $2$. Check $x \geq 2$: true, since $3$ is greater than or equal to $2$, so the third expression applies.

Step 9 — Substitute into the third expression. Use $x^2 - 1$ with $x = 3$, which gives

$$
g(3) = (3)^2 - 1 = 9 - 1 = 8
$$

Step 10 — Handle an input with no matching condition. For $g(-5)$, check each condition: $-5 \leq -1$ is true, so the first expression actually does apply, and

$$
g(-5) = -(-5) + 4 = 5 + 4 = 9
$$

By contrast, an input that satisfied none of the three conditions, such as one falling in a gap deliberately left between intervals, would have no value, because the piecewise definition only covers inputs its conditions admit.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
