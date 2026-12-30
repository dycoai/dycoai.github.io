+++
title = "Convex Combinations"
description = ""
date = 2026-12-30T07:23:29-08:00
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
subjects = ["linear-algebra","geometry","optimization","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a convex combination is a weighted sum of vectors in which the weights are nonnegative and add up to \(1\): if \(v^{(1)}, v^{(2)}, \ldots, v^{(k)}\) are vectors of the same dimension and \(c_1, c_2, \ldots, c_k\) are scalar weights, then \(c_1 v^{(1)} + c_2 v^{(2)} + \cdots + c_k v^{(k)}\) is a convex combination when \(c_i \ge 0\) for every \(i\) and \(c_1 + c_2 + \cdots + c_k = 1\)—each vector is scaled by a nonnegative fraction, and the fractions together make one whole, so the result is a kind of weighted average of the vectors that lies between them rather than beyond them. Apply the procedure by checking that all weights are nonnegative and sum to \(1\), multiplying each vector by its weight component by component, and then adding the scaled vectors component by component to obtain the resulting vector.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A convex combination is a weighted sum of vectors in which the weights are nonnegative and add up to \(1\). In general mathematical form, if \(v^{(1)}, v^{(2)}, \ldots, v^{(k)}\) are vectors of the same dimension and \(c_1, c_2, \ldots, c_k\) are scalar weights, then the combination

\[
c_1 v^{(1)} + c_2 v^{(2)} + \cdots + c_k v^{(k)}
\]

is a convex combination when the weights satisfy the two defining conditions

\[
c_i \ge 0 \quad \text{for every } i, \qquad c_1 + c_2 + \cdots + c_k = 1.
\]

In words, each vector is scaled by a nonnegative fraction, and the fractions together make one whole, so the result is a kind of weighted average of the vectors that lies between them rather than beyond them.

**Example 1: A convex combination of two two-dimensional vectors.** 

Suppose

\[
u = (2, 6), \qquad v = (10, 2),
\]

with weights \(c_1 = 0.25\) and \(c_2 = 0.75\), and we want \(0.25u + 0.75v\). First check the defining conditions: both weights are nonnegative, since \(0.25 \ge 0\) and \(0.75 \ge 0\), and they sum to one:

\[
0.25 + 0.75 = 1.
\]

So the combination is a convex combination. Next multiply each vector by its weight, component by component. For \(u\):

\[
0.25u = 0.25(2, 6) = (0.5, 1.5).
\]

For \(v\):

\[
0.75v = 0.75(10, 2) = (7.5, 1.5).
\]

Now add the scaled vectors component by component:

\[
0.25u + 0.75v = (0.5, 1.5) + (7.5, 1.5) = (0.5 + 7.5, 1.5 + 1.5) = (8, 3).
\]

So the convex combination is the vector \((8, 3)\), which lies between \(u\) and \(v\).

**Example 2: A convex combination of three three-dimensional vectors.** 

Suppose

\[
u = (1, 0, 4), \qquad v = (3, 6, 0), \qquad w = (5, 3, 2),
\]

with weights \(c_1 = 0.2\), \(c_2 = 0.5\), and \(c_3 = 0.3\), and we want \(0.2u + 0.5v + 0.3w\). First check the defining conditions: all three weights are nonnegative, since \(0.2 \ge 0\), \(0.5 \ge 0\), and \(0.3 \ge 0\), and they sum to one:

\[
0.2 + 0.5 + 0.3 = 1.
\]

So the combination is a convex combination. Next multiply each vector by its weight, component by component. For \(u\):

\[
0.2u = 0.2(1, 0, 4) = (0.2, 0, 0.8).
\]

For \(v\):

\[
0.5v = 0.5(3, 6, 0) = (1.5, 3, 0).
\]

For \(w\):

\[
0.3w = 0.3(5, 3, 2) = (1.5, 0.9, 0.6).
\]

Now add the scaled vectors component by component. The first components give

\[
0.2 + 1.5 + 1.5 = 3.2.
\]

The second components give

\[
0 + 3 + 0.9 = 3.9.
\]

The third components give

\[
0.8 + 0 + 0.6 = 1.4.
\]

Assembling the components gives

\[
0.2u + 0.5v + 0.3w = (3.2, 3.9, 1.4).
\]

So the convex combination is the vector \((3.2, 3.9, 1.4)\). In both examples, the key steps are to check that all weights are nonnegative and sum to \(1\), multiply each vector by its weight component by component, and then add the scaled vectors component by component to obtain the resulting vector.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
