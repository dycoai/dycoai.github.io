+++
title = "Outer Products"
description = ""
date = 2026-12-29T14:26:34-08:00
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
Understand that the outer product combines a column vector \(u\) with \(m\) components and a row vector \(v\) with \(n\) components to produce the \(m \times n\) matrix whose entry in row \(i\) and column \(j\) is \(u_i v_j\)—so each component of the first vector multiplies each component of the second, giving as many rows as the first vector has components and as many columns as the second vector has components; unlike the dot product, the outer product does not require the vectors to have the same dimension and produces a matrix rather than a scalar. Apply the procedure by noting the dimensions of the two vectors, multiplying each component of the first vector by each component of the second vector to form each row, and assembling the products into a matrix whose row \(i\), column \(j\) entry is \(u_i v_j\).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The outer product of two vectors is an operation that combines a column vector and a row vector to produce a matrix. In general mathematical form, if \(u\) is a column vector with \(m\) components and \(v\) is a row vector with \(n\) components, then their outer product is the \(m \times n\) matrix

\[
u =
\begin{pmatrix}
u_1 \\
u_2 \\
\vdots \\
u_m
\end{pmatrix},
\]

\[
v =
\begin{pmatrix}
v_1 & v_2 & \cdots & v_n
\end{pmatrix},
\]

\[
u v =
\begin{pmatrix}
u_1 v_1 & u_1 v_2 & \cdots & u_1 v_n \\
u_2 v_1 & u_2 v_2 & \cdots & u_2 v_n \\
\vdots & \vdots & \ddots & \vdots \\
u_m v_1 & u_m v_2 & \cdots & u_m v_n
\end{pmatrix},
\]

whose entry in row \(i\) and column \(j\) is \(u_i v_j\). In words, each component of the first vector multiplies each component of the second vector, so the result has as many rows as the first vector has components and as many columns as the second vector has components; unlike the dot product, the outer product does not require the vectors to have the same dimension and produces a matrix rather than a scalar.

**Example 1: Outer product of a two-component column vector and a three-component row vector.** Suppose

\[
u = \begin{pmatrix} 2 \\ 5 \end{pmatrix}, \qquad v = \begin{pmatrix} 3 & 4 & 1 \end{pmatrix}.
\]

First check the dimensions: \(u\) has \(2\) components and \(v\) has \(3\) components, so the outer product will be a \(2 \times 3\) matrix. Compute the first row by multiplying \(u_1 = 2\) by each component of \(v\):

\[
2 \cdot 3 = 6, \qquad 2 \cdot 4 = 8, \qquad 2 \cdot 1 = 2.
\]

Compute the second row by multiplying \(u_2 = 5\) by each component of \(v\):

\[
5 \cdot 3 = 15, \qquad 5 \cdot 4 = 20, \qquad 5 \cdot 1 = 5.
\]

Assemble the rows into the matrix:

\[
u v =
\begin{pmatrix}
6 & 8 & 2 \\
15 & 20 & 5
\end{pmatrix}.
\]

So the outer product is a \(2 \times 3\) matrix with entries \(u_i v_j\) in row \(i\) and column \(j\).

**Example 2: Outer product of a three-component column vector and a two-component row vector.** Suppose

\[
u = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}, \qquad v = \begin{pmatrix} 5 & -3 \end{pmatrix}.
\]

First check the dimensions: \(u\) has \(3\) components and \(v\) has \(2\) components, so the outer product will be a \(3 \times 2\) matrix. Compute the first row by multiplying \(u_1 = 1\) by each component of \(v\):

\[
1 \cdot 5 = 5, \qquad 1 \cdot (-3) = -3.
\]

Compute the second row by multiplying \(u_2 = -2\) by each component of \(v\):

\[
(-2) \cdot 5 = -10, \qquad (-2) \cdot (-3) = 6.
\]

Compute the third row by multiplying \(u_3 = 4\) by each component of \(v\):

\[
4 \cdot 5 = 20, \qquad 4 \cdot (-3) = -12.
\]

Assemble the rows into the matrix:

\[
u v =
\begin{pmatrix}
5 & -3 \\
-10 & 6 \\
20 & -12
\end{pmatrix}.
\]

So the outer product is a \(3 \times 2\) matrix. In both examples, the key steps are to note the dimensions of the two vectors, multiply each component of the first vector by each component of the second vector to form each row, and assemble the products into a matrix whose row \(i\), column \(j\) entry is \(u_i v_j\).
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
