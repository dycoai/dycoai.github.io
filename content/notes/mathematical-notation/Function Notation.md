+++
title = "Function Notation"
description = ""
date = 2026-12-27T10:12:16-08:00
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
variation = "notation"
subjects = ["mathematical-notation","algebra","precalculus","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what function notation is—the conventional mathematical representation \\(f(x)\\), read as “\\(f\\) of \\(x\\),” where \\(f\\) names the function, \\(x\\) represents the input, and \\(f(x)\\) denotes the corresponding output, with \\(y=f(x)\\) expressing the dependence of the output on the input. Recognize that different letters can identify functions and their inputs, and that function notation represents evaluation rather than multiplication. Understand how to evaluate a function by substituting a numerical value or an algebraic expression for its input variable, interpret the resulting input-output pair as a point on the function’s graph, and distinguish the outputs of different functions evaluated at the same input, as shown through worked examples of evaluating a quadratic function at positive and negative inputs and comparing linear and quadratic functions at a common input, including evaluation at an algebraic expression.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Function notation is the standard way of writing a function so that its name, its input, and its output are all shown clearly. The most common form is $f(x)$, read as "f of x," where $f$ is the name of the function and $x$ is the input placed inside the parentheses. The notation $f(x)$ stands for the output that the function $f$ produces when it receives the input $x$, so the whole expression $y = f(x)$ says that the output $y$ is determined by applying the rule $f$ to the input $x$. Other letters may be used for the function name, such as $g(x)$, $h(x)$, or $C(x)$, and other letters may be used for the input, such as $f(t)$ or $f(n)$; the letter inside the parentheses is always the input, and the letter outside names the function. The notation is not multiplication: $f(x)$ does not mean $f$ times $x$, but rather the value of the function $f$ at $x$. Function notation is useful because it makes evaluation explicit, so $f(3)$ clearly means "substitute $3$ for the input," and it allows different functions to be named and compared without confusion.

**Example 1: evaluating a function written in function notation.** Suppose a function is defined by

$$
f(x) = 2x^2 - 5
$$

The notation says that the function is named $f$, its input is $x$, and its output is found by squaring the input, multiplying by $2$, and subtracting $5$. To evaluate $f(3)$, substitute $3$ for every $x$ in the rule:

$$
f(3) = 2(3)^2 - 5 = 2(9) - 5 = 18 - 5 = 13
$$

So the input $3$ produces the output $13$, which corresponds to the point $(3, 13)$ on the graph. As a second check, evaluating at $x = -1$ gives

$$
f(-1) = 2(-1)^2 - 5 = 2(1) - 5 = 2 - 5 = -3
$$

so the input $-1$ produces the output $-3$, corresponding to $(-1, -3)$. The notation makes clear that each evaluation uses the same rule $f$ with a different input.

**Example 2: using different function names and showing input-output pairs.** Suppose two functions are defined by

$$
g(x) = 3x + 1 \quad \text{and} \quad h(x) = x^2 - 4
$$

The notation distinguishes the two functions by name: $g$ is the rule "triple the input and add $1$," while $h$ is the rule "square the input and subtract $4$." Evaluating each at the same input $x = 2$ gives

$$
g(2) = 3(2) + 1 = 6 + 1 = 7
$$

and

$$
h(2) = 2^2 - 4 = 4 - 4 = 0
$$

so the input $2$ produces the output $7$ under $g$ and the output $0$ under $h$, corresponding to the points $(2, 7)$ and $(2, 0)$ on their respective graphs. The notation also allows the input to be a variable expression rather than a single number: evaluating $g$ at $x + 1$ means replacing every $x$ in the rule with the whole expression $x + 1$, which gives

$$
g(x + 1) = 3(x + 1) + 1 = 3x + 3 + 1 = 3x + 4
$$

This shows that the symbol inside the parentheses is always the input, whether it is a plain number like $2$ or a more complicated expression like $x + 1$, and the function name outside tells which rule to apply.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
