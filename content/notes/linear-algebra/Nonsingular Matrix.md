+++
title = "Nonsingular Matrix"
description = ""
date = 2027-01-01T15:14:27-08:00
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
subjects = ["linear-algebra","algebra","machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand a nonsingular matrix as a square matrix that has an inverse, a nonzero determinant, and linearly independent rows and columns. Recognize that these three conditions are equivalent, so verifying any one of them establishes that the square matrix is nonsingular. Use worked examples to practice determining whether a square matrix is nonsingular by calculating its determinant, examining the linear independence of its rows or columns, and calculating its inverse when it exists. Learn how to verify the inverse by multiplying the original square matrix by its inverse and confirming that the resulting matrix is the identity matrix. Distinguish a nonsingular matrix from a singular matrix, which has a zero determinant, linearly dependent rows and columns, and no inverse.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A nonsingular matrix is a square matrix that has an inverse, and this happens exactly when its determinant is nonzero and its rows and columns are linearly independent. For an \(n \times n\) matrix \(A\), the three conditions are equivalent:

\[
\det(A) \neq 0 \quad \Longleftrightarrow \quad A^{-1} \text{ exists} \quad \Longleftrightarrow \quad \text{the rows (and columns) of } A \text{ are linearly independent}
\]

so checking any one of them establishes that \(A\) is nonsingular. A singular matrix, by contrast, has determinant zero, no inverse, and linearly dependent rows or columns.

**Example 1: Verifying nonsingularity by the determinant.** Consider

\[
A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}
\]

First, compute the determinant of the \(2 \times 2\) matrix:

\[
\det(A) = (2)(4) - (3)(1) = 8 - 3 = 5
\]

Second, since \(\det(A) = 5 \neq 0\), the matrix is nonsingular and has an inverse. Third, find the inverse to confirm:

\[
A^{-1} = \frac{1}{\det(A)}\begin{pmatrix} 4 & -3 \\ -1 & 2 \end{pmatrix} = \frac{1}{5}\begin{pmatrix} 4 & -3 \\ -1 & 2 \end{pmatrix}
\]

Fourth, verify the inverse property by multiplying:

\[
A A^{-1} = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} \cdot \frac{1}{5}\begin{pmatrix} 4 & -3 \\ -1 & 2 \end{pmatrix} = \frac{1}{5}\begin{pmatrix} 8 - 3 & -6 + 6 \\ 4 - 4 & -3 + 8 \end{pmatrix} = \frac{1}{5}\begin{pmatrix} 5 & 0 \\ 0 & 5 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
\]

so the inverse exists and \(A\) is nonsingular. Fifth, note that the rows \((2, 3)\) and \((1, 4)\) are linearly independent, since neither is a multiple of the other, consistent with the nonzero determinant.

**Example 2: Verifying singularity and nonsingularity by linear independence.** First consider

\[
B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}
\]

Compute the determinant:

\[
\det(B) = (1)(4) - (2)(2) = 4 - 4 = 0
\]

Since the determinant is zero, \(B\) is singular and has no inverse. The rows \((1, 2)\) and \((2, 4)\) are linearly dependent, because the second row is twice the first:

\[
(2, 4) = 2(1, 2)
\]

which confirms the singularity from the linear independence test as well. Now consider

\[
C = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{pmatrix}
\]

Compute the determinant by expanding along the first row:

\[
\det(C) = 1 \cdot \det\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix} - 2 \cdot \det\begin{pmatrix} 0 & 3 \\ 2 & 1 \end{pmatrix} + 0 \cdot \det\begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}
\]

Evaluating the \(2 \times 2\) determinants gives

\[
\det(C) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13
\]

Since \(\det(C) = 13 \neq 0\), the matrix \(C\) is nonsingular, and its three rows are linearly independent, so \(C\) has an inverse. These two cases show that a zero determinant signals singular behavior and dependent rows, while a nonzero determinant signals an inverse and independent rows.
[/detailed-explanation]










[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
