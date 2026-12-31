+++
title = "Adjugate Matrix"
description = ""
date = 2026-12-31T14:01:12-08:00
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
Understand the adjugate of a square matrix as the transpose of the cofactor matrix of the original square matrix. Learn how to calculate the cofactor of each entry of the original square matrix by deleting the row and column containing that entry, calculating the determinant of the remaining submatrix, and applying the alternating sign determined by the entry's row and column indices. Use worked examples to practice constructing the cofactor matrix and transposing it by interchanging its rows and columns to obtain the adjugate. Learn how to verify the adjugate by checking that its product with the original square matrix equals the determinant of the original square matrix multiplied by the identity matrix. Understand how to obtain the inverse of the original square matrix by dividing its adjugate by its determinant when the determinant is nonzero, and recognize that the adjugate exists even when the original square matrix is not invertible.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The adjugate matrix of an \(n \times n\) square matrix \(A\), denoted \(\operatorname{adj}(A)\), is defined as the transpose of its cofactor matrix \(C\), where each entry \(C_{ij}\) equals \((-1)^{i+j}\) times the determinant of the \((n-1) \times (n-1)\) submatrix obtained by deleting row \(i\) and column \(j\) from \(A\). To construct \(\operatorname{adj}(A)\), one first computes every cofactor \(C_{ij}\) to form the cofactor matrix \(C\), and then transposes this matrix so that the element in position \((i, j)\) of \(\operatorname{adj}(A)\) is actually the cofactor \(C_{ji}\) rather than \(C_{ij}\). This specific transposition is crucial because it establishes the fundamental identity \(A \cdot \operatorname{adj}(A) = \det(A) I\), which directly leads to the formula for the inverse of a nonsingular matrix:

\[
A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)
\]

**Example 1: The adjugate of a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 5 & 2 \\ 3 & 4 \end{pmatrix}
\]

First, compute the cofactor \(C_{11}\) by deleting row \(1\) and column \(1\), leaving the minor \(4\), and applying the sign \((-1)^{1+1} = +1\):

\[
C_{11} = (+1)(4) = 4
\]

Second, compute \(C_{12}\) by deleting row \(1\) and column \(2\), leaving the minor \(3\), and applying the sign \((-1)^{1+2} = -1\):

\[
C_{12} = (-1)(3) = -3
\]

Third, compute \(C_{21}\) by deleting row \(2\) and column \(1\), leaving the minor \(2\), and applying the sign \((-1)^{2+1} = -1\):

\[
C_{21} = (-1)(2) = -2
\]

Fourth, compute \(C_{22}\) by deleting row \(2\) and column \(2\), leaving the minor \(5\), and applying the sign \((-1)^{2+2} = +1\):

\[
C_{22} = (+1)(5) = 5
\]

Fifth, assemble the cofactor matrix:

\[
C = \begin{pmatrix} 4 & -3 \\ -2 & 5 \end{pmatrix}
\]

Sixth, transpose \(C\) to obtain the adjugate:

\[
\operatorname{adj}(A) = C^{T} = \begin{pmatrix} 4 & -2 \\ -3 & 5 \end{pmatrix}
\]

Seventh, verify the identity by computing \(A \cdot \operatorname{adj}(A)\):

\[
A \cdot \operatorname{adj}(A) = \begin{pmatrix} 5 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 4 & -2 \\ -3 & 5 \end{pmatrix} = \begin{pmatrix} 20 - 6 & -10 + 10 \\ 12 - 12 & -6 + 20 \end{pmatrix} = \begin{pmatrix} 14 & 0 \\ 0 & 14 \end{pmatrix}
\]

which equals \(\det(A) \cdot I\) since \(\det(A) = (5)(4) - (2)(3) = 20 - 6 = 14\). Eighth, write the inverse:

\[
A^{-1} = \frac{1}{14} \begin{pmatrix} 4 & -2 \\ -3 & 5 \end{pmatrix}
\]

**Example 2: The adjugate of a \(3 \times 3\) matrix.** Consider

\[
B = \begin{pmatrix} 2 & 1 & 3 \\ 0 & 1 & 4 \\ 5 & 2 & 0 \end{pmatrix}
\]

First, compute \(C_{11}\) by deleting row \(1\) and column \(1\), with sign \(+1\):

\[
C_{11} = (+1) \det \begin{pmatrix} 1 & 4 \\ 2 & 0 \end{pmatrix} = (1)(0) - (4)(2) = -8
\]

Second, compute \(C_{12}\) by deleting row \(1\) and column \(2\), with sign \(-1\):

\[
C_{12} = (-1) \det \begin{pmatrix} 0 & 4 \\ 5 & 0 \end{pmatrix} = (-1)\big((0)(0) - (4)(5)\big) = (-1)(-20) = 20
\]

Third, compute \(C_{13}\) by deleting row \(1\) and column \(3\), with sign \(+1\):

\[
C_{13} = (+1) \det \begin{pmatrix} 0 & 1 \\ 5 & 2 \end{pmatrix} = (0)(2) - (1)(5) = -5
\]

Fourth, compute \(C_{21}\) by deleting row \(2\) and column \(1\), with sign \(-1\):

\[
C_{21} = (-1) \det \begin{pmatrix} 1 & 3 \\ 2 & 0 \end{pmatrix} = (-1)\big((1)(0) - (3)(2)\big) = (-1)(-6) = 6
\]

Fifth, compute \(C_{22}\) by deleting row \(2\) and column \(2\), with sign \(+1\):

\[
C_{22} = (+1) \det \begin{pmatrix} 2 & 3 \\ 5 & 0 \end{pmatrix} = (2)(0) - (3)(5) = -15
\]

Sixth, compute \(C_{23}\) by deleting row \(2\) and column \(3\), with sign \(-1\):

\[
C_{23} = (-1) \det \begin{pmatrix} 2 & 1 \\ 5 & 2 \end{pmatrix} = (-1)\big((2)(2) - (1)(5)\big) = (-1)(4 - 5) = 1
\]

Seventh, compute \(C_{31}\) by deleting row \(3\) and column \(1\), with sign \(+1\):

\[
C_{31} = (+1) \det \begin{pmatrix} 1 & 3 \\ 1 & 4 \end{pmatrix} = (1)(4) - (3)(1) = 1
\]

Eighth, compute \(C_{32}\) by deleting row \(3\) and column \(2\), with sign \(-1\):

\[
C_{32} = (-1) \det \begin{pmatrix} 2 & 3 \\ 0 & 4 \end{pmatrix} = (-1)\big((2)(4) - (3)(0)\big) = (-1)(8) = -8
\]

Ninth, compute \(C_{33}\) by deleting row \(3\) and column \(3\), with sign \(+1\):

\[
C_{33} = (+1) \det \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = (2)(1) - (1)(0) = 2
\]

Tenth, assemble the cofactor matrix:

\[
C = \begin{pmatrix} -8 & 20 & -5 \\ 6 & -15 & 1 \\ 1 & -8 & 2 \end{pmatrix}
\]

Eleventh, transpose \(C\) to obtain the adjugate:

\[
\operatorname{adj}(B) = C^{T} = \begin{pmatrix} -8 & 6 & 1 \\ 20 & -15 & -8 \\ -5 & 1 & 2 \end{pmatrix}
\]

Twelfth, verify the identity by computing the entire product \(B \cdot \operatorname{adj}(B)\):

\[
\begin{aligned}
B \cdot \operatorname{adj}(B)
&= \begin{pmatrix} 2 & 1 & 3 \\ 0 & 1 & 4 \\ 5 & 2 & 0 \end{pmatrix}
\begin{pmatrix} -8 & 6 & 1 \\ 20 & -15 & -8 \\ -5 & 1 & 2 \end{pmatrix}\\[6pt]
&= \begin{pmatrix} -16 + 20 - 15 & 12 - 15 + 3 & 2 - 8 + 6 \\ 0 + 20 - 20 & 0 - 15 + 4 & 0 - 8 + 8 \\ -40 + 40 + 0 & 30 - 30 + 0 & 5 - 16 + 0 \end{pmatrix}\\[6pt]
&= \begin{pmatrix} -11 & 0 & 0 \\ 0 & -11 & 0 \\ 0 & 0 & -11 \end{pmatrix}\\[6pt]
&= -11 I.
\end{aligned}
\]

Since \(\det(B) = 2(0 - 8) - 1(0 - 20) + 3(0 - 5) = -16 + 20 - 15 = -11\), the identity \(B \cdot \operatorname{adj}(B) = \det(B) \cdot I\) is verified, and hence

\[
B^{-1} = -\frac{1}{11} \begin{pmatrix} -8 & 6 & 1 \\ 20 & -15 & -8 \\ -5 & 1 & 2 \end{pmatrix} = \frac{1}{11} \begin{pmatrix} 8 & -6 & -1 \\ -20 & 15 & 8 \\ 5 & -1 & -2 \end{pmatrix}
\]

These examples show how the adjugate is obtained. Each entry of the cofactor matrix is a signed minor, with the sign pattern \((-1)^{i+j}\) alternating in a checkerboard arrangement, and the adjugate is the transpose of that cofactor matrix, which is why the cofactor of the entry in row \(i\), column \(j\) moves to row \(j\), column \(i\). For a \(2 \times 2\) matrix there are four minors to evaluate, while for a \(3 \times 3\) matrix there are nine, each a \(2 \times 2\) determinant with its sign. The identity \(A \cdot \operatorname{adj}(A) = \det(A) \cdot I\) is the reliable check on the computation, since the product must be a scalar multiple of the identity with the scalar equal to the determinant, and this identity is also what makes the adjugate useful for writing the inverse whenever \(\det(A) \neq 0\). Finally, the adjugate exists for every square matrix, invertible or not, but it yields an inverse only when the determinant is nonzero.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
