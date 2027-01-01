+++
title = "Kronecker Product"
description = ""
date = 2026-12-31T07:44:05+08:00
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
subjects = ["linear-algebra","mathematical-analysis","numerical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the Kronecker product as a matrix operation that produces a block matrix by multiplying each entry of the first matrix by the entire second matrix. Learn how to construct the Kronecker product by forming scaled copies of the second matrix and arranging them according to the positions of the corresponding entries in the first matrix. Recognize that the dimensions of the resulting matrix are determined by multiplying the row counts of the two original matrices and multiplying their column counts. Use worked examples involving square and non-square matrices to practice calculating individual blocks, assembling the blocks into the resulting matrix, and verifying its dimensions. Understand that, unlike ordinary matrix multiplication, the Kronecker product does not require the inner dimensions of the two matrices to match.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The Kronecker product of two matrices is the block matrix obtained by multiplying each entry of the first matrix by the entire second matrix, so that every entry of the first becomes a scaled copy of the second. For an \(m \times n\) matrix \(A\) with entries \(a_{ij}\) and a \(p \times q\) matrix \(B\), the Kronecker product is written

\[
A \otimes B = \begin{pmatrix}
a_{11}B & a_{12}B & \cdots & a_{1n}B \\
a_{21}B & a_{22}B & \cdots & a_{2n}B \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1}B & a_{m2}B & \cdots & a_{mn}B
\end{pmatrix}
\]

where each block \(a_{ij}B\) is the matrix \(B\) with every entry multiplied by the scalar \(a_{ij}\). The result is an \((mp) \times (nq)\) matrix, because there are \(m\) block rows and \(n\) block columns, and each block is \(p\) rows by \(q\) columns, so the row count multiplies as \(m \cdot p\) and the column count as \(n \cdot q\).

**Example 1: The Kronecker product of a \(2 \times 2\) matrix and a \(2 \times 2\) matrix.** Let

\[
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix}
\]

First, determine the dimensions of the result. Both matrices are \(2 \times 2\), so the product is \((2 \cdot 2) \times (2 \cdot 2) = 4 \times 4\). Second, form the four blocks by scaling \(B\) by each entry of \(A\). For the entry \(a_{11} = 1\):

\[
a_{11}B = 1 \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix} = \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix}
\]

Third, for \(a_{12} = 2\):

\[
a_{12}B = 2 \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix} = \begin{pmatrix} 0 & 10 \\ 12 & 14 \end{pmatrix}
\]

Fourth, for \(a_{21} = 3\):

\[
a_{21}B = 3 \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix} = \begin{pmatrix} 0 & 15 \\ 18 & 21 \end{pmatrix}
\]

Fifth, for \(a_{22} = 4\):

\[
a_{22}B = 4 \begin{pmatrix} 0 & 5 \\ 6 & 7 \end{pmatrix} = \begin{pmatrix} 0 & 20 \\ 24 & 28 \end{pmatrix}
\]

Sixth, assemble the blocks into the block matrix with \(a_{11}B\) and \(a_{12}B\) in the first block row and \(a_{21}B\) and \(a_{22}B\) in the second:

\[
A \otimes B = \begin{pmatrix}
0 & 5 & 0 & 10 \\
6 & 7 & 12 & 14 \\
0 & 15 & 0 & 20 \\
18 & 21 & 24 & 28
\end{pmatrix}
\]

which is \(4 \times 4\), as predicted.

**Example 2: The Kronecker product of a \(2 \times 3\) matrix and a \(1 \times 2\) matrix.** Let

\[
C = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix}, \qquad D = \begin{pmatrix} 4 & -1 \end{pmatrix}
\]

First, determine the dimensions. \(C\) is \(2 \times 3\) and \(D\) is \(1 \times 2\), so the product is \((2 \cdot 1) \times (3 \cdot 2) = 2 \times 6\). Second, form the six blocks by scaling \(D\) by each entry of \(C\). For the first row of \(C\), the entries \(1\), \(0\), and \(2\) give

\[
1D = \begin{pmatrix} 4 & -1 \end{pmatrix}, \qquad 0D = \begin{pmatrix} 0 & 0 \end{pmatrix}, \qquad 2D = \begin{pmatrix} 8 & -2 \end{pmatrix}
\]

Third, for the second row of \(C\), the entries \(-1\), \(3\), and \(1\) give

\[
-1D = \begin{pmatrix} -4 & 1 \end{pmatrix}, \qquad 3D = \begin{pmatrix} 12 & -3 \end{pmatrix}, \qquad 1D = \begin{pmatrix} 4 & -1 \end{pmatrix}
\]

Fourth, assemble the blocks into two rows, each of length \(6\):

\[
C \otimes D = \begin{pmatrix}
4 & -1 & 0 & 0 & 8 & -2 \\
-4 & 1 & 12 & -3 & 4 & -1
\end{pmatrix}
\]

Fifth, check the dimensions: two rows and six columns, matching \((2 \cdot 1) \times (3 \cdot 2) = 2 \times 6\).
[/detailed-explanation]









[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
