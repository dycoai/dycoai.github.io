+++
title = "Writing Functions from Equations"
description = ""
date = 2026-12-26T14:31:22-08:00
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
subjects = ["algebra","precalculus","mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to express an equation using function notation by identifying the independent variable \\(x\\) as the input and the dependent variable \\(y\\) as the output, rearranging the equation when necessary to isolate \\(y\\), and replacing \\(y\\) with \\(f(x)\\) to express the dependent variable as a function of the independent variable. Recognize that function notation makes the input-output relationship explicit without changing the original mathematical relationship and requires exactly one output for every input in the domain. Understand how to evaluate the resulting function at a specified input and verify that the corresponding input-output pair satisfies the original equation, as shown through worked examples of a linear equation already solved for the dependent variable and a linear equation requiring algebraic rearrangement before being expressed in function notation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Writing a function from an equation using function notation means replacing the dependent variable with a name like $f(x)$ so that the output is clearly tied to the input. The procedure has three steps: first decide which variable is the independent variable (the input, usually $x$) and which is the dependent variable (the output, usually $y$); second, solve the equation for the dependent variable so that it sits alone on one side; third, replace the dependent variable with the notation $f(x)$, read as "f of x." The purpose is to make the input-output relationship explicit, so that evaluating the function at a specific input, such as $f(3)$, is a clear instruction to substitute $3$ for $x$ in the expression. Function notation also makes it easy to compare two different functions, since each gets its own name, and it signals that for each allowed input there is exactly one output. The notation does not change the relationship described by the equation; it only renames the output side to show that it depends on the input.

**Worked example 1: a linear equation already solved for y.** Suppose the equation is $y = 3x - 5$, and the task is to express $y$ as a function of $x$.

Step 1 — Identify the variables. The equation is already solved for $y$, so $y$ is the dependent variable and $x$ is the independent variable.

Step 2 — Check that the dependent variable is alone. The left side is just $y$, with no other terms, so no rearranging is needed.

Step 3 — Replace $y$ with function notation. Write the output side as $f(x)$ in place of $y$, which gives

$$
f(x) = 3x - 5
$$

Step 4 — State the meaning. This says that the output $f(x)$ is found by tripling the input and subtracting $5$. As a check, evaluating at $x = 4$ gives

$$
f(4) = 3(4) - 5 = 12 - 5 = 7
$$

which matches the point $(4, 7)$ on the original equation's graph.

**Worked example 2: an equation that must be solved for y first.** Suppose the equation is $2y - 6x = 8$, and the task is to express $y$ as a function of $x$.

Step 1 — Identify the variables. The equation involves $x$ and $y$, and we want $y$ as the output, so $y$ is the dependent variable and $x$ is the independent variable.

Step 2 — Isolate the term containing $y$. Add $6x$ to both sides so the $y$-term stands alone:

$$
2y = 6x + 8
$$

Step 3 — Solve for $y$. Divide every term on both sides by $2$:

$$
y = \frac{6x + 8}{2} = 3x + 4
$$

Step 4 — Replace $y$ with function notation. Writing $f(x)$ in place of $y$ gives

$$
f(x) = 3x + 4
$$

Step 5 — State and check the result. This says the output is found by tripling the input and adding $4$. As a check, evaluating at $x = 2$ gives

$$
f(2) = 3(2) + 4 = 6 + 4 = 10
$$

and substituting $x = 2$ and $y = 10$ back into the original equation gives $2(10) - 6(2) = 20 - 12 = 8$, which matches, confirming the rewritten function describes the same relationship. One caution: if solving for $y$ ever produced two outputs for a single input, as in $y^2 = x$, the result would not be a function, because function notation requires exactly one output per input.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
