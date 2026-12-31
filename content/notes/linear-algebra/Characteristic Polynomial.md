+++
title = "Characteristic Polynomial"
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
Understand the characteristic polynomial \\(p(\lambda)=\det(\lambda I-A)\\) of a square matrix \\(A\\), where \\(\lambda\\) is a scalar variable and \\(I\\) is the identity matrix of the same size as \\(A\\). Learn how to construct the matrix \\(\lambda I-A\\), calculate its determinant, and solve the equation \\(p(\lambda)=0\\) to find the eigenvalues and their algebraic multiplicities. Recognize that for an \\(n\times n\\) matrix, the characteristic polynomial has degree \\(n\\), leading coefficient \\(1\\), and constant term \\((-1)^n\det A\\). Use worked examples involving \\(2\times 2\\) and \\(3\times 3\\) matrices to practice these calculations and verify the results using these fundamental properties.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The characteristic polynomial of a square matrix \(A\) is the polynomial in the variable \(\lambda\) defined by

\[
p(\lambda) = \det(\lambda I - A)
\]

where \(I\) is the identity matrix of the same size as \(A\). It is obtained by subtracting \(A\) from \(\lambda I\), computing the determinant of the resulting matrix, and expanding the result as a polynomial in \(\lambda\). The characteristic polynomial is tied to the eigenvalues of \(A\) through the equation \(p(\lambda) = 0\): a scalar \(\lambda\) is an eigenvalue of \(A\) exactly when \(\lambda I - A\) is not invertible, which happens exactly when its determinant is zero, so the roots of the characteristic polynomial are precisely the eigenvalues of \(A\). For an \(n \times n\) matrix the polynomial has degree \(n\), with leading term \(\lambda^n\), and its constant term is \((-1)^n \det A\).

**Example 1: The characteristic polynomial of a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}
\]

First, form the matrix \(\lambda I - A\) by subtracting each entry of \(A\) from the corresponding entry of \(\lambda I\):

\[
\lambda I - A = \begin{pmatrix} \lambda - 3 & -1 \\ -2 & \lambda - 4 \end{pmatrix}
\]

Second, compute the determinant using the \(2 \times 2\) formula \(ad - bc\):

\[
p(\lambda) = \det \begin{pmatrix} \lambda - 3 & -1 \\ -2 & \lambda - 4 \end{pmatrix} = (\lambda - 3)(\lambda - 4) - (-1)(-2)
\]

Third, expand the product:

\[
(\lambda - 3)(\lambda - 4) = \lambda^2 - 7\lambda + 12
\]

and simplify the subtracted term:

\[
(-1)(-2) = 2
\]

so

\[
p(\lambda) = \lambda^2 - 7\lambda + 12 - 2 = \lambda^2 - 7\lambda + 10
\]

Fourth, find the roots by setting the polynomial equal to zero:

\[
\lambda^2 - 7\lambda + 10 = 0
\]

Fifth, factor the quadratic:

\[
(\lambda - 2)(\lambda - 5) = 0
\]

so the roots are \(\lambda = 2\) and \(\lambda = 5\), which are the eigenvalues of \(A\). Sixth, check the constant term against \((-1)^n \det A\) with \(n = 2\): the constant term is \(10\), and

\[
\det A = (3)(4) - (1)(2) = 10
\]

so \((-1)^2 \det A = 10\), matching.

**Example 2: The characteristic polynomial of a \(3 \times 3\) matrix.** Consider

\[
B = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}
\]

First, form the matrix \(\lambda I - B\):

\[
\lambda I - B = \begin{pmatrix} \lambda - 2 & 0 & -1 \\ 0 & \lambda - 3 & 0 \\ -1 & 0 & \lambda - 2 \end{pmatrix}
\]

Second, expand the determinant along the second row, since it contains two zeros:

\[
p(\lambda) = \det(\lambda I - B) = (\lambda - 3) \cdot \det \begin{pmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{pmatrix}
\]

Third, compute the \(2 \times 2\) determinant:

\[
\det \begin{pmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{pmatrix} = (\lambda - 2)^2 - (-1)(-1) = (\lambda - 2)^2 - 1
\]

Fourth, expand the square:

\[
(\lambda - 2)^2 - 1 = \lambda^2 - 4\lambda + 4 - 1 = \lambda^2 - 4\lambda + 3
\]

Fifth, multiply by the factor \((\lambda - 3)\):

\[
p(\lambda) = (\lambda - 3)(\lambda^2 - 4\lambda + 3)
\]

Sixth, factor the quadratic:

\[
\lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3)
\]

so

\[
p(\lambda) = (\lambda - 3)(\lambda - 1)(\lambda - 3) = (\lambda - 1)(\lambda - 3)^2
\]

Seventh, read off the roots: \(\lambda = 1\) and \(\lambda = 3\), with \(\lambda = 3\) appearing twice, so the eigenvalues are \(1\) and \(3\), the latter with multiplicity \(2\). Eighth, check the constant term with \(n = 3\): the constant term of \(p(\lambda)\) is \((-1)^3 \cdot 1 \cdot 3 \cdot 3 = -9\), and

\[
\det B = 2(6 - 0) - 0 + 1(0 - 3) = 12 - 3 = 9
\]

so \((-1)^3 \det B = -9\), matching.

These examples show how characteristic polynomials are found and used. The matrix \(\lambda I - A\) is formed by placing \(\lambda\) on the diagonal and subtracting the entries of \(A\), and the characteristic polynomial is the determinant of that matrix, computed by cofactor expansion or by the \(2 \times 2\) formula and then expanded and simplified. The roots of the polynomial are the eigenvalues, found by factoring or by the quadratic formula, and repeated roots correspond to eigenvalues of higher multiplicity. The degree equals the size of the matrix, the leading coefficient is \(1\), and the constant term is \((-1)^n \det A\), which serves as a useful check on the expansion. Finally, the characteristic polynomial is the starting point for finding eigenvalues, eigenvectors, diagonalizability, and the Cayley–Hamilton theorem, which states that a matrix satisfies its own characteristic polynomial.
[/detailed-explanation]










[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
