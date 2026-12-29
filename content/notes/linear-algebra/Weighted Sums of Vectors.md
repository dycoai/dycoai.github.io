+++
title = "Weighted Sums of Vectors"
description = ""
date = 2026-12-30T07:19:36-08:00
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
variation = "operation"
subjects = ["linear-algebra","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that a weighted sum of vectors combines several vectors of the same dimension by multiplying each vector by a scalar weight and then adding the results: if \(v^{(1)}, v^{(2)}, \ldots, v^{(k)}\) are vectors with \(n\) components each and \(c_1, c_2, \ldots, c_k\) are scalar weights, then the weighted sum is \(c_1 v^{(1)} + c_2 v^{(2)} + \cdots + c_k v^{(k)} = \sum_{i=1}^{k} c_i v^{(i)}\), where each component of the result is the corresponding weighted sum of the components—scalar multiplication stretches or shrinks each vector, and vector addition combines the scaled vectors component by component, with all vectors required to have the same dimension so their components can be added position by position. Apply the procedure by confirming that all vectors have the same dimension, multiplying each vector by its scalar weight component by component, and then adding the scaled vectors component by component to obtain the resulting vector.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A weighted sum of vectors combines several vectors of the same dimension by multiplying each vector by a scalar weight and then adding the results. In general mathematical form, if \(v^{(1)}, v^{(2)}, \ldots, v^{(k)}\) are vectors with \(n\) components each and \(c_1, c_2, \ldots, c_k\) are scalar weights, then the weighted sum is

\[
c_1 v^{(1)} + c_2 v^{(2)} + \cdots + c_k v^{(k)} = \sum_{i=1}^{k} c_i v^{(i)},
\]

where each component of the result is the corresponding weighted sum of the components. In words, scalar multiplication stretches or shrinks each vector, and vector addition combines the scaled vectors component by component; all vectors must have the same dimension so their components can be added position by position.

**Example 1: Weighted sum of two two-dimensional vectors.** Suppose

\[
u = (3, 4), \qquad v = (2, -1),
\]

with weights \(c_1 = 2\) and \(c_2 = 3\), and we want \(2u + 3v\). First multiply each vector by its weight, component by component. For \(u\):

\[
2u = 2(3, 4) = (2 \cdot 3, 2 \cdot 4) = (6, 8).
\]

For \(v\):

\[
3v = 3(2, -1) = (3 \cdot 2, 3 \cdot (-1)) = (6, -3).
\]

Next add the scaled vectors component by component:

\[
2u + 3v = (6, 8) + (6, -3) = (6 + 6, 8 + (-3)) = (12, 5).
\]

So the weighted sum is the vector \((12, 5)\).

**Example 2: Weighted sum of three three-dimensional vectors.** Suppose

\[
u = (1, -2, 3), \qquad v = (4, 0, -1), \qquad w = (2, 5, 6),
\]

with weights \(c_1 = 1\), \(c_2 = -2\), and \(c_3 = 3\), and we want \(u - 2v + 3w\). First multiply each vector by its weight, component by component. For \(u\):

\[
1u = (1, -2, 3).
\]

For \(v\):

\[
-2v = -2(4, 0, -1) = (-8, 0, 2).
\]

For \(w\):

\[
3w = 3(2, 5, 6) = (6, 15, 18).
\]

Next add the scaled vectors component by component. The first components give

\[
1 + (-8) + 6 = -1.
\]

The second components give

\[
-2 + 0 + 15 = 13.
\]

The third components give

\[
3 + 2 + 18 = 23.
\]

Assembling the components gives

\[
u - 2v + 3w = (-1, 13, 23).
\]

So the weighted sum is the vector \((-1, 13, 23)\). In both examples, the key steps are to confirm that all vectors have the same dimension, multiply each vector by its scalar weight component by component, and then add the scaled vectors component by component to obtain the resulting vector.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
