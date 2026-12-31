+++
title = "Classical Adjoint"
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
variation = "definition"
subjects = ["linear-algebra","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand the classical adjoint, also known as the adjugate, of a square matrix as the transpose of the cofactor matrix of the original matrix. Learn how to calculate the cofactor of each entry by removing its corresponding row and column, finding the determinant of the remaining submatrix, and applying the appropriate positive or negative sign. Use worked examples to practice constructing the cofactor matrix and interchanging its rows and columns to obtain the adjugate. Learn how to verify the result by checking that the product of the original matrix and its adjugate equals its determinant times the identity matrix. Understand how to find the inverse by dividing the adjugate by the determinant, and recognize that every square matrix has an adjugate, but only matrices with nonzero determinants have an inverse.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The classical adjoint, also called the adjugate, of a square matrix \(A\) is the transpose of its cofactor matrix, written

\[
\operatorname{adj}(A) = C^{T}
\]

where \(C\) is the matrix whose entry in row \(i\), column \(j\) is the cofactor \(C_{ij} = (-1)^{i+j} M_{ij}\), and \(M_{ij}\) is the minor obtained by deleting row \(i\) and column \(j\) of \(A\). The adjugate's main function is to provide the inverse of an invertible matrix through the identity

\[
A \cdot \operatorname{adj}(A) = \det(A) \cdot I
\]

so that when \(\det(A) \neq 0\),

\[
A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)
\]

and when \(\det(A) = 0\) the adjugate still exists but no inverse does; the adjugate also appears in Cramer's rule and in the formula for the derivative of a determinant.

**Example 1: The adjugate of a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}
\]

First, compute the cofactor of each entry. For the entry in row \(1\), column \(1\), delete row \(1\) and column \(1\) to leave the minor \(4\), and apply the sign \((-1)^{1+1} = +1\):

\[
C_{11} = (+1)(4) = 4
\]

Second, for the entry in row \(1\), column \(2\), delete row \(1\) and column \(2\) to leave the minor \(2\), and apply the sign \((-1)^{1+2} = -1\):

\[
C_{12} = (-1)(2) = -2
\]

Third, for the entry in row \(2\), column \(1\), delete row \(2\) and column \(1\) to leave the minor \(1\), and apply the sign \((-1)^{2+1} = -1\):

\[
C_{21} = (-1)(1) = -1
\]

Fourth, for the entry in row \(2\), column \(2\), delete row \(2\) and column \(2\) to leave the minor \(3\), and apply the sign \((-1)^{2+2} = +1\):

\[
C_{22} = (+1)(3) = 3
\]

Fifth, assemble the cofactor matrix:

\[
C = \begin{pmatrix} 4 & -2 \\ -1 & 3 \end{pmatrix}
\]

Sixth, transpose the cofactor matrix to obtain the adjugate:

\[
\operatorname{adj}(A) = C^{T} = \begin{pmatrix} 4 & -1 \\ -2 & 3 \end{pmatrix}
\]

Seventh, verify the defining identity by computing \(A \cdot \operatorname{adj}(A)\):

\[
A \cdot \operatorname{adj}(A) = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix} \begin{pmatrix} 4 & -1 \\ -2 & 3 \end{pmatrix} = \begin{pmatrix} 12 - 2 & -3 + 3 \\ 8 - 8 & -2 + 12 \end{pmatrix} = \begin{pmatrix} 10 & 0 \\ 0 & 10 \end{pmatrix}
\]

which equals \(\det(A) \cdot I\) since \(\det(A) = 12 - 2 = 10\). Eighth, use the adjugate to write the inverse:

\[
A^{-1} = \frac{1}{10} \begin{pmatrix} 4 & -1 \\ -2 & 3 \end{pmatrix}
\]

**Example 2: The adjugate of a \(3 \times 3\) matrix.** Consider

\[
B = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 0 & 1 \end{pmatrix}
\]

First, compute the cofactor \(C_{11}\) by deleting row \(1\) and column \(1\):

\[
C_{11} = (+1) \det \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = (1)(1) - (1)(0) = 1
\]

Second, compute \(C_{12}\) by deleting row \(1\) and column \(2\), with sign \(-1\):

\[
C_{12} = (-1) \det \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix} = (-1)\big((0)(1) - (1)(2)\big) = (-1)(-2) = 2
\]

Third, compute \(C_{13}\) by deleting row \(1\) and column \(3\), with sign \(+1\):

\[
C_{13} = (+1) \det \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} = (0)(0) - (1)(2) = -2
\]

Fourth, compute \(C_{21}\) by deleting row \(2\) and column \(1\), with sign \(-1\):

\[
C_{21} = (-1) \det \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix} = (-1)\big((2)(1) - (0)(0)\big) = -2
\]

Fifth, compute \(C_{22}\) by deleting row \(2\) and column \(2\), with sign \(+1\):

\[
C_{22} = (+1) \det \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} = (1)(1) - (0)(2) = 1
\]

Sixth, compute \(C_{23}\) by deleting row \(2\) and column \(3\), with sign \(-1\):

\[
C_{23} = (-1) \det \begin{pmatrix} 1 & 2 \\ 2 & 0 \end{pmatrix} = (-1)\big((1)(0) - (2)(2)\big) = (-1)(-4) = 4
\]

Seventh, compute \(C_{31}\) by deleting row \(3\) and column \(1\), with sign \(+1\):

\[
C_{31} = (+1) \det \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix} = (2)(1) - (0)(1) = 2
\]

Eighth, compute \(C_{32}\) by deleting row \(3\) and column \(2\), with sign \(-1\):

\[
C_{32} = (-1) \det \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = (-1)\big((1)(1) - (0)(0)\big) = -1
\]

Ninth, compute \(C_{33}\) by deleting row \(3\) and column \(3\), with sign \(+1\):

\[
C_{33} = (+1) \det \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = (1)(1) - (2)(0) = 1
\]

Tenth, assemble the cofactor matrix:

\[
C = \begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1 \end{pmatrix}
\]

Eleventh, transpose \(C\) to obtain the adjugate:

\[
\operatorname{adj}(B) = C^{T} = \begin{pmatrix} 1 & -2 & 2 \\ 2 & 1 & -1 \\ -2 & 4 & 1 \end{pmatrix}
\]

Twelfth, verify the identity by computing the entire product \(B \cdot \operatorname{adj}(B)\):

\[
\begin{aligned}
B \cdot \operatorname{adj}(B)
&= \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 0 & 1 \end{pmatrix}
\begin{pmatrix} 1 & -2 & 2 \\ 2 & 1 & -1 \\ -2 & 4 & 1 \end{pmatrix}\\[6pt]
&= \begin{pmatrix} 5 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 5 \end{pmatrix}\\[6pt]
&= 5I.
\end{aligned}
\]

Since \(\det B = 1(1) - 2(-2) + 0 = 1 + 4 = 5\), the identity \(B \cdot \operatorname{adj}(B) = \det(B) \cdot I\) is verified, and hence

\[
B^{-1} = \frac{1}{5} \begin{pmatrix} 1 & -2 & 2 \\ 2 & 1 & -1 \\ -2 & 4 & 1 \end{pmatrix}
\]

These examples show how the adjugate is computed. Each entry of the cofactor matrix is a signed minor, with the sign \((-1)^{i+j}\) alternating in a checkerboard pattern, and the adjugate is the transpose of that cofactor matrix—so the cofactor of the entry in row \(i\), column \(j\) lands in row \(j\), column \(i\) of the adjugate. For a \(2 \times 2\) matrix the cofactor computation is immediate, while for a \(3 \times 3\) matrix there are nine \(2 \times 2\) minors to evaluate, each with its sign. The defining identity \(A \cdot \operatorname{adj}(A) = \det(A) \cdot I\) is the reliable check on the computation, since the product must be a scalar multiple of the identity with the scalar equal to the determinant, and this identity is also what makes the adjugate useful for writing the inverse when the determinant is nonzero. Finally, the adjugate exists for every square matrix, invertible or not, but it yields an inverse only when \(\det(A) \neq 0\).
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
