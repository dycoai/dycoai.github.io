+++
title = "Affine Transformations"
description = ""
date = 2026-12-30T09:24:23-08:00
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
subjects = ["linear-algebra","geometry","machine-learning","neural-network"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand that an affine transformation applies a linear transformation to a vector and then adds a fixed vector, with general form \(T(x) = Ax + b\), where \(A\) is a matrix representing the linear transformation, \(x\) is the input vector, and \(b\) is a fixed translation vector—so it first stretches, rotates, or otherwise linearly transforms the input \(x\) by multiplying by \(A\), then shifts the result by adding the fixed vector \(b\) to \(Ax\), with the linear part preserving vector addition and scalar multiplication while \(b\) shifts every transformed point by the same displacement. Recognize that every linear transformation is also an affine transformation, so the distinction is whether an affine transformation is also linear, which happens exactly when \(b = 0\), while a nonzero \(b\) breaks the linearity conditions. Apply the procedure by computing the linear part \(Ax\) by matrix-vector multiplication, adding the fixed translation vector \(b\) to \(Ax\), and determining whether the affine transformation is also linear by checking whether \(b = 0\).
[/learning-task]


[detailed-explanation title="Detailed Explanation - DeepSeek"]
An affine transformation is a function that applies a linear transformation to a vector and then adds a fixed vector, so it has the general form

\[
T(x) = A x + b,
\]

where \(A\) is a matrix representing the linear transformation, \(x\) is the input vector, and \(b\) is a fixed vector called the translation vector. In words, the affine transformation first stretches, rotates, or otherwise linearly transforms the input \(x\) by multiplying it by \(A\), and then shifts the result by adding the same fixed vector \(b\) to every input. The linear transformation represented by \(A\) preserves vector addition and scalar multiplication, while the translation vector \(b\) shifts every transformed point by the same displacement.

**Example 1: An affine transformation of two-dimensional vectors.** 

Suppose \(A\) and \(b\) are given by

\[
A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}, \qquad b = \begin{pmatrix} 4 \\ -1 \end{pmatrix},
\]

so the affine transformation is \(T(x) = Ax + b\). Suppose the input is \(x = (3, 2)\). First compute the linear part \(Ax\) by multiplying the matrix \(A\) by the vector \(x\). The first component is

\[
2 \cdot 3 + 1 \cdot 2 = 6 + 2 = 8.
\]

The second component is

\[
0 \cdot 3 + 3 \cdot 2 = 0 + 6 = 6.
\]

So

\[
Ax = \begin{pmatrix} 8 \\ 6 \end{pmatrix}.
\]

Next add the translation vector \(b\):

\[
T(x) = Ax + b = \begin{pmatrix} 8 \\ 6 \end{pmatrix} + \begin{pmatrix} 4 \\ -1 \end{pmatrix} = \begin{pmatrix} 8 + 4 \\ 6 + (-1) \end{pmatrix} = \begin{pmatrix} 12 \\ 5 \end{pmatrix}.
\]

So the affine transformation maps \((3, 2)\) to \((12, 5)\).

**Example 2: An affine transformation that shows why the translation matters.** 

Suppose \(A\) is the identity matrix and \(b = (5, -2)\), so the affine transformation is

\[
T(x, y) = (x + 5, \, y - 2).
\]

This transformation simply shifts every vector by \((5, -2)\). Suppose the input is \(u = (1, 4)\). Compute the output directly:

\[
T(1, 4) = (1 + 5, \, 4 - 2) = (6, 2).
\]

Now check that this is not a linear transformation by testing scalar multiplication with \(c = 3\). Compute \(T(cu)\):

\[
cu = 3(1, 4) = (3, 12),
\]

\[
T(cu) = (3 + 5, \, 12 - 2) = (8, 10).
\]

Now compute \(cT(u)\):

\[
cT(u) = 3(6, 2) = (18, 6).
\]

Since \(T(cu) = (8, 10)\) and \(cT(u) = (18, 6)\) are not equal, the transformation is not linear; the added vector \(b = (5, -2)\) breaks the linearity conditions, which is exactly what makes it an affine transformation rather than a purely linear one. In both examples, the key steps are to compute the linear part \(Ax\) by matrix-vector multiplication, add the fixed translation vector \(b\), and recognize that an affine transformation is linear when the translation vector \(b\) is zero and is not linear when \(b\) is nonzero.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
