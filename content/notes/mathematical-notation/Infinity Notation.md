+++
title = "Infinity Notation"
description = ""
date = 2026-12-27T10:45:07-08:00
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
subjects = ["mathematical-notation","precalculus","calculus","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what infinity notation is—the use of the mathematical symbols \\(\infty\\) and \\(-\infty\\) to represent unboundedness in the positive and negative directions, respectively, rather than finite real numbers. Recognize that positive infinity describes quantities growing beyond every finite upper bound, while negative infinity describes quantities decreasing below every finite lower bound, and that neither is an ordinary real input or output. Understand how to interpret infinity symbols in interval notation, where parentheses are always used at infinite boundaries because infinity is not an attainable real endpoint, and how to interpret arrow notation describing the unbounded behavior of functions as their inputs or outputs increase or decrease without bound, as shown through examples of unbounded intervals representing sets of real numbers and quadratic functions whose outputs tend toward positive or negative infinity.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Infinity notation uses the symbols $\infty$ and $-\infty$ to describe quantities that grow without bound or decrease without bound, rather than to name ordinary real numbers. The symbol $\infty$ stands for positive infinity, meaning values become larger than any fixed number you could name, and $-\infty$ stands for negative infinity, meaning values become smaller than any fixed number. In interval notation these symbols mark the open ends of unbounded intervals, as in

$$
(-\infty, 3] \quad \text{or} \quad [2, \infty)
$$

where the first interval contains all real numbers less than or equal to $3$, and the second contains all real numbers greater than or equal to $2$. Positive and negative infinity are not real numbers. In ordinary real-number mathematics, they cannot be substituted as real inputs or included as endpoints of real intervals. In the extended real number system, however, infinity symbols may represent additional elements subject to specific rules; for instance, $+\infty + 5 = +\infty$, while expressions such as $\infty - \infty$ remain undefined. In ordinary real-number interval notation, infinity symbols always appear with parentheses, because no real endpoint is being included.

**Example 1: infinity in an unbounded interval.** Suppose the solution to an inequality is all real numbers greater than or equal to $4$. This is written as

$$
[4, \infty)
$$

The square bracket at $4$ says that $4$ is included, while the parenthesis at $\infty$ says that the interval has no upper endpoint and that infinity itself is not part of the set. To see why the parenthesis is required in ordinary real-number interval notation, note that no real number equals $\infty$, so there is no real endpoint to include; the interval simply continues upward without stopping. Similarly, the set of all real numbers, which is the natural domain of every unrestricted real polynomial function, is written

$$
(-\infty, \infty)
$$

with parentheses at both ends. This shows how infinity notation marks an unbounded direction while keeping clear that no actual infinite value belongs to the set of real numbers.

**Example 2: infinity describing the behavior of a function.** Suppose $f(x) = x^2$. As the input grows larger in either direction, the output grows larger without any ceiling, and this is written

$$
f(x) \to \infty \quad \text{as} \quad x \to \infty
$$

and also $f(x) \to \infty$ as $x \to -\infty$, since squaring removes the sign of the input. The arrow notation describes a trend, not a value that is ever substituted; at $x = 10$ the output is $100$, at $x = 100$ it is $10000$, and the outputs keep rising past every fixed number. For the downward-opening parabola $f(x) = -x^2$, the outputs decrease without bound instead, written

$$
f(x) \to -\infty \quad \text{as} \quad x \to \pm\infty
$$

and the range of this function is $(-\infty, 0]$, again with a parenthesis at $-\infty$ because negative infinity is never attained. In both cases infinity describes how the outputs behave at the far ends of the graph, and it is never treated as an ordinary real input or output.
[/detailed-explanation]






[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
