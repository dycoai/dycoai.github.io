+++
title = "Matrix-Vector Multiplication"
description = ""
date = 2026-12-29T14:00:56-08:00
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
Understand that matrix-vector multiplication takes a matrix \(A\) with \(m\) rows and \(n\) columns and a column vector \(x\) with \(n\) entries and produces a new column vector \(y\) with \(m\) entries, where if \(A\) has entries \(a_{ij}\) and \(x\) has entries \(x_j\), then the \(i\)-th entry of the product is \(y_i = \sum_{j=1}^{n} a_{ij} x_j = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n\). Recognize that the dimensional requirement is that the number of columns of \(A\) must equal the number of entries of \(x\), because each row of \(A\) is paired with the entries of \(x\) one-to-one, and the result has as many entries as \(A\) has rows. Apply the procedure by confirming that the number of columns of the matrix equals the number of entries of the vector, multiplying each row of the matrix by the vector entry by entry, adding the products to get each entry of the result, and assembling the resulting column vector.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Matrix-vector multiplication takes a matrix \(A\) with \(m\) rows and \(n\) columns and a column vector \(x\) with \(n\) entries, and produces a new column vector \(y\) with \(m\) entries. In general mathematical form, if \(A\) has entries \(a_{ij}\) (row \(i\), column \(j\)) and \(x\) has entries \(x_j\), then the \(i\)-th entry of the product is

\[
y_i = \sum_{j=1}^{n} a_{ij} x_j = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n.
\]

The dimensional requirement is that the number of columns of \(A\) must equal the number of entries of \(x\), because each row of \(A\) is paired with the entries of \(x\) one-to-one; the result has as many entries as \(A\) has rows. The procedure is to multiply each row of \(A\) entry by entry with the vector \(x\) and add the products to get the corresponding entry of \(y\).

**Example 1: A \(2 \times 2\) matrix times a \(2\)-entry vector.** Suppose

\[
A = \begin{pmatrix} 2 & 3 \\ 4 & 1 \end{pmatrix}, \qquad x = \begin{pmatrix} 5 \\ 6 \end{pmatrix}.
\]

First check the dimensions: \(A\) has \(2\) columns and \(x\) has \(2\) entries, so the product is defined and will have \(2\) entries. Compute the first entry using the first row \((2, 3)\):

\[
y_1 = 2 \cdot 5 + 3 \cdot 6.
\]

Multiply each pair:

\[
2 \cdot 5 = 10, \qquad 3 \cdot 6 = 18.
\]

Add:

\[
y_1 = 10 + 18 = 28.
\]

Compute the second entry using the second row \((4, 1)\):

\[
y_2 = 4 \cdot 5 + 1 \cdot 6.
\]

Multiply each pair:

\[
4 \cdot 5 = 20, \qquad 1 \cdot 6 = 6.
\]

Add:

\[
y_2 = 20 + 6 = 26.
\]

So the product is

\[
Ax = \begin{pmatrix} 28 \\ 26 \end{pmatrix}.
\]

**Example 2: A \(3 \times 2\) matrix times a \(2\)-entry vector.** Suppose

\[
A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \\ 4 & 1 \end{pmatrix}, \qquad x = \begin{pmatrix} 7 \\ 2 \end{pmatrix}.
\]

First check the dimensions: \(A\) has \(2\) columns and \(x\) has \(2\) entries, so the product is defined and will have \(3\) entries. Compute the first entry using the first row \((1, 2)\):

\[
y_1 = 1 \cdot 7 + 2 \cdot 2 = 7 + 4 = 11.
\]

Compute the second entry using the second row \((0, 3)\):

\[
y_2 = 0 \cdot 7 + 3 \cdot 2 = 0 + 6 = 6.
\]

Compute the third entry using the third row \((4, 1)\):

\[
y_3 = 4 \cdot 7 + 1 \cdot 2 = 28 + 2 = 30.
\]

So the product is

\[
Ax = \begin{pmatrix} 11 \\ 6 \\ 30 \end{pmatrix}.
\]

In both examples, the key steps are to confirm that the number of columns of the matrix equals the number of entries of the vector, multiply each row of the matrix by the vector entry by entry, add the products to get each entry of the result, and assemble the resulting column vector.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
