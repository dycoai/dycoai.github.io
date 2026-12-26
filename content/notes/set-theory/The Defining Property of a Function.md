+++
title = "The Defining Property of a Function"
description = ""
date = 2026-12-26T15:27:48-08:00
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
subjects = ["set-theory","algebra","mathematical-logic"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand the defining property of a function \\(f:D\to C\\)—for every input \\(x\in D\\), there exists exactly one output \\(y\in C\\) such that \\(f(x)=y\\), meaning that every element of the domain must have an assigned output and no input can have multiple distinct outputs. Recognize the distinction between the codomain, which is the set of permitted outputs, and the range, which is the set of outputs actually attained, and understand that different inputs may share the same output without violating the defining property. Learn how to distinguish functions from relations that are not functions by examining ordered pairs, equations, and graphs using the vertical line test, as shown through worked examples comparing relations with valid and invalid input-output assignments and comparing an upward-opening parabola with a sideways parabola that becomes a function when appropriately restricted.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The defining property of a function is that every element of its domain is assigned to exactly one element of its codomain. In mathematical notation, a function $f$ from a domain $D$ to a codomain $C$ is a rule such that for each $x \in D$ there exists exactly one $y \in C$ with

$$
f(x) = y
$$

The phrase "exactly one" has two parts. The "at least one" part says every input in the domain must actually be assigned an output, so no allowed input is left without a value. The "at most one" part says a single input cannot produce two different outputs, so there is no ambiguity about what the function gives back. The codomain is the set of outputs that are allowed in principle, while the range is the subset of the codomain consisting of outputs actually produced. The range may be equal to the codomain. The requirement applies to every input in the domain but not to every value in the codomain. On a graph, this property is checked with the vertical line test: a vertical line may cross the graph at most once, because two crossings at the same $x$ would mean one input has two outputs.

**Example 1: a relation that is a function, and a relation that fails the property.** Consider the relation consisting of the ordered pairs $\{(1, 2), (2, 4), (3, 6)\}$, with domain $\{1, 2, 3\}$. Each input appears in exactly one pair: the input $1$ is assigned only the output $2$, the input $2$ is assigned only the output $4$, and the input $3$ is assigned only the output $6$. Since every domain element gets exactly one output, the relation is a function, and its range is $\{2, 4, 6\}$. Now consider the relation $\{(1, 2), (1, 5), (3, 6)\}$ with domain $\{1, 3\}$. The input $1$ appears twice, paired with two different outputs, so

$$
f(1) = 2 \quad \text{and} \quad f(1) = 5
$$

cannot both hold for a function. The relation violates the "at most one" part and is not a function, even though the input $3$ is perfectly well behaved. Its graph would show the points $(1, 2)$ and $(1, 5)$ stacked on the same vertical line $x = 1$, which is exactly what the vertical line test forbids.

**Example 2: an equation whose graph passes and one whose graph fails.** Consider the equation $y = x^2$, whose graph is an upward-opening parabola. For every real input $x$, squaring produces exactly one output: $x = 3$ gives $y = 9$, and $x = -3$ also gives $y = 9$. The fact that two different inputs share the same output is allowed, because the requirement is one output per input, not one input per output. The domain is all real numbers, and each input has exactly one output, so $y = x^2$ defines a function; every vertical line crosses the parabola exactly once. Now consider the equation $x = y^2$, whose graph is a sideways parabola opening to the right. At the input $x = 4$, the equation is satisfied by both $y = 2$ and $y = -2$, since

$$
2^2 = 4 \quad \text{and} \quad (-2)^2 = 4
$$

so the input $4$ is paired with two different outputs. The vertical line $x = 4$ crosses the graph twice, at $(4, 2)$ and $(4, -2)$, so the relation fails the defining property and is not a function. More generally, at every positive input $x$ the equation produces two outputs, $\sqrt{x}$ and $-\sqrt{x}$. The sideways parabola does not define $y$ as a function of $x$ unless the relation is restricted appropriately, for example by requiring $y \geq 0$. This selects the upper branch, $y = \sqrt{x}$, for which every input in the domain $[0, \infty)$ has exactly one output. Requiring $y \geq 0$ restricts the allowable outputs rather than the domain, and it is that restriction that removes the lower branch and leaves a genuine function.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
