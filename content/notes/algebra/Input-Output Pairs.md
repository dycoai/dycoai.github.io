+++
title = "Input-Output Pairs"
description = ""
date = 2026-12-25T09:43:24-08:00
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
subjects = ["algebra","precalculus","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Input-output pairs in the context of functions are ordered pairs that record an input value together with the output value the function produces from it, written in the ordered-pair notation \( (x, f(x)) \), where the first component \( x \) is the input belonging to the domain and the second component \( f(x) \) is the corresponding output belonging to the range—the pair is ordered so the input always comes first and the output always comes second, a pair \( (a, b) \) belongs to the graph exactly when \( b = f(a) \), and each input is paired with exactly one output, as shown through examples of input-output pairs of a linear function and of a quadratic function where different inputs can share an output and a reversed pair fails because substituting the first component does not produce the second.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Input-output pairs in the context of functions are ordered pairs that record an input value together with the output value the function produces from it, written in the ordered-pair notation

\[
(x, f(x))
\]

where the first component \(x\) is the input, which belongs to the domain of the function, and the second component \(f(x)\) is the corresponding output, which belongs to the range. The pair is ordered, so the input always comes first and the output always comes second, and a pair \((a, b)\) belongs to the graph of the function exactly when \(b = f(a)\). Each input in the domain is paired with exactly one output, which is what makes the relationship a function, and the collection of all such pairs forms the graph of the function in the coordinate plane.

**Example 1: input-output pairs of a linear function.** Consider the function

\[
f(x) = 2x + 3
\]

Find the input-output pairs for the inputs \(x = -1\), \(x = 0\), and \(x = 4\), and identify the input and output in each pair.

Step 1 — Compute the output for \(x = -1\). Substituting gives \(f(-1) = 2(-1) + 3 = -2 + 3 = 1\), so the input-output pair is

\[
(-1, 1)
\]

where \( -1 \) is the input and \(1\) is the corresponding output.

Step 2 — Compute the output for \(x = 0\). Substituting gives \(f(0) = 2(0) + 3 = 3\), so the input-output pair is

\[
(0, 3)
\]

where \(0\) is the input and \(3\) is the output, and this pair also shows that the y-intercept is at \((0, 3)\).

Step 3 — Compute the output for \(x = 4\). Substituting gives \(f(4) = 2(4) + 3 = 8 + 3 = 11\), so the input-output pair is

\[
(4, 11)
\]

where \(4\) is the input and \(11\) is the output.

Step 4 — Interpret the pairs. Each pair records one input with its single output, and the first component is always the input while the second is always the output, so the pairs \((-1, 1)\), \((0, 3)\), and \((4, 11)\) lie on the graph of the function and show how the output changes as the input changes.

**Example 2: input-output pairs of a quadratic function and the meaning of order.** Consider the function

\[
g(x) = x^2 - 4
\]

Find the input-output pairs for the inputs \(x = -3\), \(x = 1\), and \(x = 3\), and explain why \((0, -4)\) is an input-output pair while \((-4, 0)\) is not.

Step 1 — Compute the output for \(x = -3\). Substituting gives \(g(-3) = (-3)^2 - 4 = 9 - 4 = 5\), so the pair is

\[
(-3, 5)
\]

with input \( -3 \) and output \(5\).

Step 2 — Compute the output for \(x = 1\). Substituting gives \(g(1) = 1^2 - 4 = 1 - 4 = -3\), so the pair is

\[
(1, -3)
\]

with input \(1\) and output \( -3 \).

Step 3 — Compute the output for \(x = 3\). Substituting gives \(g(3) = 3^2 - 4 = 9 - 4 = 5\), so the pair is

\[
(3, 5)
\]

with input \(3\) and output \(5\), and this pair has the same output as the pair \((-3, 5)\), showing that two different inputs can share an output in a function that is not one-to-one.

Step 4 — Check the pair \((0, -4)\). Substituting \(x = 0\) gives \(g(0) = 0^2 - 4 = -4\), so \((0, -4)\) is an input-output pair with input \(0\) and output \( -4 \).

Step 5 — Check the reversed pair \((-4, 0)\). The pair \((-4, 0)\) would claim that the input \( -4 \) produces the output \(0\), but substituting \(x = -4\) gives \(g(-4) = (-4)^2 - 4 = 16 - 4 = 12\), which is not \(0\). Therefore \((-4, 0)\) is not an input-output pair, showing that the order of the components matters and that swapping the input and output produces a different pair that generally does not belong to the function.

In both examples each input-output pair had the input as its first component and the corresponding output as its second component, and a pair belonged to the function exactly when substituting the first component produced the second. For the linear function the pairs \((-1, 1)\), \((0, 3)\), and \((4, 11)\) showed a steady change in output as input increased, while for the quadratic function the pairs \((-3, 5)\) and \((3, 5)\) showed that different inputs can share an output and the reversed pair \((-4, 0)\) failed because substituting the first component did not produce the second. The ordered-pair notation \((x, f(x))\) therefore records the input-output relationship unambiguously, and the order of the components is essential to its meaning. When these pairs are identified and checked, the input-output behavior of a function is described accurately.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
