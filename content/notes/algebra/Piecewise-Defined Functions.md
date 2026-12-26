+++
title = "Piecewise-Defined Functions"
description = ""
date = 2026-12-26T15:35:48-08:00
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
Understand what a piecewise-defined function is—a single function defined by different mathematical expressions over specified subsets of its domain, represented using braces that group each expression with its corresponding condition. Recognize that these conditions, often expressed using inequalities, determine which rule applies to a given input and must collectively ensure that every input in the domain produces exactly one output; if conditions overlap, their corresponding expressions must agree on the overlapping inputs. Understand how to interpret piecewise notation, identify the applicable expression according to the input, and account for boundary inclusion and exclusion, as shown through worked examples of a two-piece function modeling shipping costs based on package weight and a three-piece function combining linear, constant, and quadratic expressions over different intervals.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A piecewise-defined function is a function whose rule changes depending on which part of the domain the input falls into. Instead of one expression for all inputs, it is written as a list of expressions, each paired with a condition that specifies the subset of the domain where that expression applies. The general mathematical notation is

$$
f(x) = \begin{cases} \text{expression}_1 & \text{if } x \text{ is in subset}_1 \\ \text{expression}_2 & \text{if } x \text{ is in subset}_2 \\ \vdots & \vdots \end{cases}
$$

The braces group the cases together, and each line gives one expression together with its condition. The subsets of the domain are usually described by inequalities and are typically chosen not to overlap. If the subsets overlap, their corresponding expressions must produce the same output for every input in the overlap, ensuring that each input receives exactly one output. To evaluate the function, you first check which condition the input satisfies, and then you use only the expression attached to that condition. The function is still a single function, because every allowed input is assigned exactly one output; the pieces are just different rules for different parts of the domain.

**Example 1: a two-piece function for shipping cost.** Suppose a shipping company charges according to the weight of a package: packages weighing up to $5$ pounds cost $\$3$, and packages weighing more than $5$ pounds cost $\$3$ plus $\$1$ for each pound above $5$. Writing $x$ for the weight in pounds and $C(x)$ for the cost in dollars, the function is

$$
C(x) = \begin{cases} 3 & \text{if } 0 < x \leq 5 \\ 3 + (x - 5) & \text{if } x > 5 \end{cases}
$$

Step 1 — Evaluate a light package. For a $4$-pound package, the input is $x = 4$. Since $4$ satisfies $0 < x \leq 5$, the first expression applies, so $C(4) = 3$. The cost is $\$3$.

Step 2 — Evaluate a heavier package. For an $8$-pound package, the input is $x = 8$. Since $8$ is greater than $5$, the second expression applies, so

$$
C(8) = 3 + (8 - 5) = 3 + 3 = 6
$$

The cost is $\$6$.

Step 3 — Check the boundary. At exactly $x = 5$, the condition $0 < x \leq 5$ holds, so the first expression applies and $C(5) = 3$. The second condition uses a strict inequality $x > 5$, so it does not apply at $5$. This shows how the conditions are arranged so that each input, including a boundary input, falls in exactly one piece.

**Example 2: a three-piece function with a constant middle piece.** Suppose a function is defined by

$$
g(x) = \begin{cases} -x + 4 & \text{if } x \leq -1 \\ 3 & \text{if } -1 < x < 2 \\ x^2 - 1 & \text{if } x \geq 2 \end{cases}
$$

Step 1 — Evaluate an input in the first piece. For $x = -1$, the condition $x \leq -1$ holds, so the first expression applies:

$$
g(-1) = -(-1) + 4 = 1 + 4 = 5
$$

Step 2 — Evaluate an input in the middle piece. For $x = 0$, the first condition fails because $0$ is not less than or equal to $-1$, but the condition $-1 < x < 2$ holds, so the middle expression applies. That expression is the constant $3$, so $g(0) = 3$. Every input between $-1$ and $2$ gives this same output, which is why the middle piece is a flat horizontal line.

Step 3 — Evaluate an input in the third piece. For $x = 3$, the first two conditions fail, but $x \geq 2$ holds, so the third expression applies:

$$
g(3) = 3^2 - 1 = 9 - 1 = 8
$$

Step 4 — Note how the pieces cover the domain. The three conditions together cover all real numbers: inputs at or below $-1$, inputs strictly between $-1$ and $2$, and inputs at or above $2$. The strict inequality at $-1$ in the middle condition prevents overlap with the first piece, and the strict inequality at $2$ prevents overlap with the third, so each input falls in exactly one piece. The domain is all real numbers, and the function is still a single function because every input produces exactly one output.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
