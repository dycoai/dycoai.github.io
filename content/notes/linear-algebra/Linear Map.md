+++
title = "Linear Map"
description = ""
date = 2027-01-01T13:51:37-08:00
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
subjects = ["linear-algebra","abstract-algebra","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand a linear map as a function between two vector spaces over the same field that preserves vector addition and scalar multiplication. Learn how to verify that a function is a linear map by checking whether adding two input vectors before applying the function gives the same result as adding their corresponding output vectors, and whether multiplying an input vector by a scalar before applying the function gives the same result as multiplying its output vector by the same scalar. Use worked examples to practice verifying these two conditions, calculating output vectors for given input vectors, and understanding how linear maps operate between vector spaces of different dimensions. Recognize that a linear map preserves linear combinations with their original coefficients and always maps the zero vector of the input space to the zero vector of the output space, but does not necessarily map distinct inputs to distinct outputs or reach every vector in the output space.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A linear map between vector spaces \(V\) and \(W\) over the same field is a function \(T: V \to W\) that preserves vector addition and scalar multiplication, meaning

\[
T(u + v) = T(u) + T(v)
\]

and

\[
T(cu) = cT(u)
\]

for all vectors \(u, v \in V\) and all scalars \(c\). The first condition says that adding two inputs and then applying \(T\) gives the same result as applying \(T\) to each input separately and then adding the outputs; the second says that scaling an input and then applying \(T\) gives the same result as applying \(T\) first and then scaling the output. Together the two conditions mean that \(T\) sends linear combinations to linear combinations with the same coefficients, so

\[
T(c_1v_1 + \dots + c_nv_n) = c_1T(v_1) + \dots + c_nT(v_n)
\]

and in particular \(T(0) = 0\).

**Example 1: A linear map from \(\mathbb{R}^2\) to \(\mathbb{R}^2\).** Let \(T: \mathbb{R}^2 \to \mathbb{R}^2\) be defined by

\[
T(x, y) = (2x + y, \; x - 3y)
\]

First, check that \(T\) preserves addition. Take two inputs \(u = (x_1, y_1)\) and \(v = (x_2, y_2)\), add them first, and then apply \(T\):

\[
T(u + v) = T(x_1 + x_2, \; y_1 + y_2) = (2(x_1 + x_2) + (y_1 + y_2), \; (x_1 + x_2) - 3(y_1 + y_2))
\]

Rearranging gives

\[
(2x_1 + y_1 + 2x_2 + y_2, \; x_1 - 3y_1 + x_2 - 3y_2)
\]

Now apply \(T\) to each input separately and add the outputs:

\[
T(u) + T(v) = (2x_1 + y_1, \; x_1 - 3y_1) + (2x_2 + y_2, \; x_2 - 3y_2)
\]

which is the same pair, so \(T\) respects addition. Second, check that \(T\) preserves scalar multiplication. Take an input \(u = (x_1, y_1)\) and a scalar \(c\), scale first, and apply \(T\):

\[
T(cu) = T(cx_1, cy_1) = (2cx_1 + cy_1, \; cx_1 - 3cy_1)
\]

Now apply \(T\) first and scale the output:

\[
cT(u) = c(2x_1 + y_1, \; x_1 - 3y_1) = (2cx_1 + cy_1, \; cx_1 - 3cy_1)
\]

so the two sides match and \(T\) respects scalar multiplication. Third, check a concrete value to see the map in action, say \(u = (1, 2)\):

\[
T(1, 2) = (2(1) + 2, \; 1 - 3(2)) = (4, -5)
\]

Fourth, verify that \(T\) sends the zero vector to the zero vector, as linear maps must:

\[
T(0, 0) = (2(0) + 0, \; 0 - 3(0)) = (0, 0)
\]

**Example 2: A linear map from \(\mathbb{R}^2\) to \(\mathbb{R}^3\).** Let \(S: \mathbb{R}^2 \to \mathbb{R}^3\) be defined by

\[
S(x, y) = (x + y, \; 2x, \; y)
\]

First, check that \(S\) preserves addition. Take \(u = (x_1, y_1)\) and \(v = (x_2, y_2)\), add first, and apply \(S\):

\[
S(u + v) = S(x_1 + x_2, \; y_1 + y_2) = ((x_1 + x_2) + (y_1 + y_2), \; 2(x_1 + x_2), \; y_1 + y_2)
\]

Now apply \(S\) separately and add:

\[
S(u) + S(v) = (x_1 + y_1, \; 2x_1, \; y_1) + (x_2 + y_2, \; 2x_2, \; y_2) = (x_1 + y_1 + x_2 + y_2, \; 2x_1 + 2x_2, \; y_1 + y_2)
\]

which matches the first result, so \(S\) respects addition. Second, check scalar multiplication with an input \(u = (x_1, y_1)\) and scalar \(c\):

\[
S(cu) = S(cx_1, cy_1) = (cx_1 + cy_1, \; 2cx_1, \; cy_1)
\]

and

\[
cS(u) = c(x_1 + y_1, \; 2x_1, \; y_1) = (cx_1 + cy_1, \; 2cx_1, \; cy_1)
\]

so the two sides match. Third, evaluate at a concrete input, say \(u = (3, -1)\):

\[
S(3, -1) = (3 + (-1), \; 2(3), \; -1) = (2, 6, -1)
\]

Fourth, observe that \(S\) maps the two-dimensional space into the three-dimensional space, and while it preserves the linear operations, it is not surjective—for instance, \((0, 0, 1)\) has no preimage, since the second coordinate \(2x\) would require \(x = 0\) and the third coordinate \(y\) would require \(y = 1\), but then the first coordinate would be \(1\) rather than \(0\). This shows that a linear map need not be onto even though it preserves the linear operations.

In short, a linear map preserves addition and scalar multiplication, sends zero to zero, and need not be one-to-one or onto.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
