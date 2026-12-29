+++
title = "Dot Products"
description = ""
date = 2026-12-29T14:17:27-08:00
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
subjects = ["linear-algebra","deep-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that the dot product of two real vectors combines two vectors of the same dimension into a single number called a scalar: if \(u = (u_1, u_2, \ldots, u_n)\) and \(v = (v_1, v_2, \ldots, v_n)\) are vectors with \(n\) components each, then \(u \cdot v = u_1 v_1 + u_2 v_2 + \cdots + u_n v_n = \sum_{i=1}^{n} u_i v_i\), meaning you multiply the corresponding components of the two vectors and add all the products, with the vectors required to have the same number of components and the result being a single number rather than a vector. Apply the procedure by confirming that the two vectors have the same number of components, multiplying each pair of corresponding components, and adding all the products to obtain the scalar result.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The dot product of two real vectors is a way to combine two vectors of the same dimension into a single number, called a scalar. In general mathematical form, if \(u = (u_1, u_2, \ldots, u_n)\) and \(v = (v_1, v_2, \ldots, v_n)\) are vectors with \(n\) components each, then their dot product is

\[
u \cdot v = u_1 v_1 + u_2 v_2 + \cdots + u_n v_n = \sum_{i=1}^{n} u_i v_i.
\]

In words, you multiply the corresponding components of the two vectors and add all the products; the vectors must have the same number of components, and the result is a single number rather than a vector.

**Example 1: Dot product of two two-dimensional vectors.** Suppose

\[
u = (3, 4), \qquad v = (2, 5).
\]

First check that the vectors have the same dimension: both have \(2\) components, so the dot product is defined. Multiply the corresponding components:

\[
u_1 v_1 = 3 \cdot 2 = 6,
\]

\[
u_2 v_2 = 4 \cdot 5 = 20.
\]

Add the products:

\[
u \cdot v = 6 + 20 = 26.
\]

So the dot product is \(26\).

**Example 2: Dot product of two three-dimensional vectors.** Suppose

\[
u = (1, -2, 3), \qquad v = (4, 5, -1).
\]

First check that the vectors have the same dimension: both have \(3\) components, so the dot product is defined. Multiply the corresponding components:

\[
u_1 v_1 = 1 \cdot 4 = 4,
\]

\[
u_2 v_2 = (-2) \cdot 5 = -10,
\]

\[
u_3 v_3 = 3 \cdot (-1) = -3.
\]

Add the products:

\[
u \cdot v = 4 + (-10) + (-3) = 4 - 10 - 3 = -9.
\]

So the dot product is \(-9\). In both examples, the key steps are to confirm that the two vectors have the same number of components, multiply each pair of corresponding components, and add all the products to obtain the scalar result.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
