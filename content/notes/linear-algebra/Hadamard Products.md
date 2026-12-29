+++
title = "Hadamard Products"
description = ""
date = 2026-12-30T06:55:44-08:00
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
subjects = ["linear-algebra","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that the Hadamard product, also called the entrywise product, multiplies two matrices of identical dimensions entry by entry to produce a new matrix of the same dimensions: if \(A\) and \(B\) are both \(m \times n\) matrices with entries \(a_{ij}\) and \(b_{ij}\), then their Hadamard product \(A \circ B\) is the \(m \times n\) matrix whose entry in row \(i\) and column \(j\) is \((A \circ B)_{ij} = a_{ij} b_{ij}\), so each entry of the result comes from multiplying the matching entries in the same position of the two matrices, and the matrices must have exactly the same number of rows and columns—unlike ordinary matrix multiplication, where the two matrices need not have the same shape but the number of columns of the first must equal the number of rows of the second. Apply the procedure by confirming that the two matrices have identical dimensions, multiplying each pair of corresponding entries in the same row and column, and assembling the products into a matrix of the same dimensions.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The Hadamard product, also called the entrywise product, is an operation that multiplies two matrices of identical dimensions entry by entry to produce a new matrix of the same dimensions. In general mathematical form, if \(A\) and \(B\) are both \(m \times n\) matrices with entries \(a_{ij}\) and \(b_{ij}\), then their Hadamard product, written \(A \circ B\), is the \(m \times n\) matrix whose entry in row \(i\) and column \(j\) is

\[
(A \circ B)_{ij} = a_{ij} b_{ij}.
\]

In words, each entry of the result comes from multiplying the matching entries in the same position of the two matrices; the matrices must have exactly the same number of rows and columns. This differs from ordinary matrix multiplication, where the two matrices need not have the same shape, but the number of columns of the first matrix must equal the number of rows of the second matrix.

**Example 1: Hadamard product of two \(2 \times 2\) matrices.** Suppose

\[
A = \begin{pmatrix} 2 & 3 \\ 4 & 5 \end{pmatrix}, \qquad B = \begin{pmatrix} 6 & 7 \\ 8 & 9 \end{pmatrix}.
\]

First check the dimensions: both matrices are \(2 \times 2\), so the Hadamard product is defined and will also be \(2 \times 2\). Multiply the entries position by position. For row \(1\), column \(1\):

\[
(A \circ B)_{11} = 2 \cdot 6 = 12.
\]

For row \(1\), column \(2\):

\[
(A \circ B)_{12} = 3 \cdot 7 = 21.
\]

For row \(2\), column \(1\):

\[
(A \circ B)_{21} = 4 \cdot 8 = 32.
\]

For row \(2\), column \(2\):

\[
(A \circ B)_{22} = 5 \cdot 9 = 45.
\]

Assemble the entries into the matrix:

\[
A \circ B =
\begin{pmatrix}
12 & 21 \\
32 & 45
\end{pmatrix}.
\]

So the Hadamard product is a \(2 \times 2\) matrix with each entry equal to the product of the matching entries of \(A\) and \(B\).

**Example 2: Hadamard product of two \(2 \times 3\) matrices.** Suppose

\[
A = \begin{pmatrix} 1 & -2 & 3 \\ 0 & 4 & -5 \end{pmatrix}, \qquad B = \begin{pmatrix} 6 & 7 & -1 \\ 2 & -3 & 8 \end{pmatrix}.
\]

First check the dimensions: both matrices are \(2 \times 3\), so the Hadamard product is defined and will also be \(2 \times 3\). Multiply the entries position by position. For row \(1\), the entries are

\[
1 \cdot 6 = 6, \qquad (-2) \cdot 7 = -14, \qquad 3 \cdot (-1) = -3.
\]

For row \(2\), the entries are

\[
0 \cdot 2 = 0, \qquad 4 \cdot (-3) = -12, \qquad (-5) \cdot 8 = -40.
\]

Assemble the entries into the matrix:

\[
A \circ B =
\begin{pmatrix}
6 & -14 & -3 \\
0 & -12 & -40
\end{pmatrix}.
\]

So the Hadamard product is a \(2 \times 3\) matrix. In both examples, the key steps are to confirm that the two matrices have identical dimensions, multiply each pair of corresponding entries in the same row and column, and assemble the products into a matrix of the same dimensions.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
