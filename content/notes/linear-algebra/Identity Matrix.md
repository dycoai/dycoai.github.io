+++
title = "Identity Matrix"
description = ""
date = 2026-12-31T15:05:46-08:00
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
subjects = ["linear-algebra","abstract-algebra","machine-learning","neural-network"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand the identity matrix as a square matrix with ones on the main diagonal and zeros everywhere else. Learn how to construct an identity matrix of a given size and understand its role as the multiplicative identity in matrix multiplication, similar to the number one in ordinary multiplication. Use worked examples to practice multiplying a matrix by an identity matrix on the left and right, selecting the appropriate identity matrix size according to the number of rows or columns of the original matrix, respectively. Recognize why multiplication by a compatible identity matrix leaves every entry and dimension of the original matrix unchanged, and why incompatible dimensions make the multiplication undefined. Understand the role of the identity matrix in defining matrix inverses and simplifying matrix calculations.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The identity matrix is a square matrix with \(1\)s on the main diagonal and \(0\)s everywhere else, conventionally denoted \(I_n\) for the \(n \times n\) version:

\[
I_n = \begin{pmatrix}
1 & 0 & \cdots & 0 \\
0 & 1 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & 1
\end{pmatrix}
\]

Its defining property is that it acts as the multiplicative identity for compatible matrix products: for any \(m \times n\) matrix \(A\),

\[
I_m A = A \quad \text{and} \quad A I_n = A
\]

so multiplying by the identity leaves a matrix unchanged, just as multiplying a number by \(1\) leaves the number unchanged. The dimensions must match the product—\(I_m\) on the left for an \(m \times n\) matrix and \(I_n\) on the right—which is why the subscript records the size.

**Example 1: Left multiplication by the identity.** Consider the \(2 \times 3\) matrix

\[
A = \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix}
\]

First, identify the identity matrix that can multiply \(A\) on the left. Since \(A\) has \(2\) rows, the left identity must be \(I_2\):

\[
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
\]

Second, form the product \(I_2 A\):

\[
I_2 A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix}
\]

Third, compute each entry of the product. The entry in row \(1\), column \(1\) is

\[
(1)(4) + (0)(0) = 4
\]

the entry in row \(1\), column \(2\) is

\[
(1)(-1) + (0)(5) = -1
\]

and continuing across the row and down the columns gives

\[
I_2 A = \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix} = A
\]

Fourth, note that \(I_2\) has \(2\) columns, matching \(A\)'s \(2\) rows, so the product is defined. The resulting matrix has dimensions \(2 \times 3\) and is unchanged from \(A\), confirming the left identity property.

**Example 2: Right multiplication by the identity.** Use the same matrix \(A\), and multiply on the right by the identity that matches its number of columns. First, since \(A\) has \(3\) columns, the right identity must be \(I_3\):

\[
I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
\]

Second, form the product \(A I_3\):

\[
A I_3 = \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
\]

Third, compute the entry in row \(1\), column \(1\):

\[
(4)(1) + (-1)(0) + (7)(0) = 4
\]

the entry in row \(1\), column \(2\):

\[
(4)(0) + (-1)(1) + (7)(0) = -1
\]

and the entry in row \(2\), column \(3\):

\[
(0)(0) + (5)(0) + (2)(1) = 2
\]

Fourth, assembling all entries gives

\[
A I_3 = \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix} = A
\]

confirming the right identity property. Fifth, note what happens if the wrong size is used: \(A I_2\) is not defined, because \(A\)'s \(3\) columns do not match \(I_2\)'s \(2\) rows, so the subscript on the identity must be chosen to make the inner dimensions agree.

These examples show how the identity matrix behaves. Its \(1\)s lie only on the main diagonal, so each entry of the product picks out exactly one entry of the other matrix and multiplies it by \(1\) while all other terms contribute \(0\), which is why the product equals the original matrix entry by entry. The identity works on either side, but the size must be chosen to fit the multiplication: \(I_m\) on the left of an \(m \times n\) matrix and \(I_n\) on the right, with the wrong size making the product undefined rather than merely changing the result. The identity matrix is square by definition, so it exists for every positive integer size, and it is the matrix analogue of the number \(1\), serving as the identity element in the group of invertible \(n \times n\) matrices and in the definition of matrix inverses, where \(A A^{-1} = A^{-1} A = I_n\). Finally, multiplying by the identity changes nothing, which makes it useful as a neutral element in algebraic manipulations and as a way to check that dimensions are compatible in a longer product.
[/detailed-explanation]















[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
