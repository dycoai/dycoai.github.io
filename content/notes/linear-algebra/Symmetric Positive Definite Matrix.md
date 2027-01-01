+++
title = "Symmetric Positive Definite Matrix"
description = ""
date = 2027-01-02T07:22:33-08:00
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
subjects = ["linear-algebra","optimization","numerical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand a symmetric positive definite matrix as a real square matrix that equals its own transpose and whose quadratic form \\(\mathbf{x}^T A\mathbf{x}\\) is strictly positive for every nonzero input vector \\(\mathbf{x}\\), where \\(A\\) is the symmetric matrix. Learn how to verify symmetry by checking that corresponding entries on opposite sides of the main diagonal are equal. Recognize that for a real symmetric matrix, having a strictly positive quadratic form for every nonzero vector is equivalent to having strictly positive eigenvalues. Use worked examples involving diagonal and non-diagonal matrices to practice verifying symmetry, expanding quadratic forms, completing the square to establish positive definiteness, and calculating eigenvalues to confirm that they are all positive. Understand how positive definiteness ensures that the quadratic form curves upward in every direction.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A symmetric positive definite matrix is a real square matrix \(A\) that satisfies three linked conditions: it equals its own transpose, so \(A = A^{T}\); its quadratic form is strictly positive for every nonzero vector \(\mathbf{x}\), meaning

\[
\mathbf{x}^{T}A\mathbf{x} > 0 \quad \text{for all } \mathbf{x} \neq \mathbf{0}
\]

and all of its eigenvalues are strictly positive. The symmetry condition says the matrix looks the same across its main diagonal, while the positive quadratic form means its graph curves upward in every direction, and the positive eigenvalues are the algebraic version of the same fact. For a real symmetric matrix, having a strictly positive quadratic form for every nonzero vector is equivalent to having strictly positive eigenvalues, so checking either condition establishes positive definiteness.

The general form of a symmetric matrix is

\[
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{12} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{1n} & a_{2n} & \cdots & a_{nn}
\end{pmatrix}
\]

where the entry in row \(i\), column \(j\) equals the entry in row \(j\), column \(i\), so only the diagonal and the entries above it need to be specified; positive definiteness then adds the requirement that \(\mathbf{x}^{T}A\mathbf{x} > 0\) for every nonzero \(\mathbf{x}\).

**Example 1: Verifying a diagonal matrix.** Consider

\[
A = \begin{pmatrix} 3 & 0 \\ 0 & 5 \end{pmatrix}
\]

First, check symmetry by comparing \(A\) with its transpose:

\[
A^{T} = \begin{pmatrix} 3 & 0 \\ 0 & 5 \end{pmatrix} = A
\]

so the matrix is symmetric. Second, compute the quadratic form for a general nonzero vector \(\mathbf{x} = (x, y)\):

\[
\mathbf{x}^{T}A\mathbf{x} = \begin{pmatrix} x & y \end{pmatrix} \begin{pmatrix} 3 & 0 \\ 0 & 5 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}
\]

Multiplying out gives

\[
\mathbf{x}^{T}A\mathbf{x} = 3x^2 + 5y^2
\]

Third, observe that \(3x^2 + 5y^2 > 0\) whenever \((x, y) \neq (0, 0)\), because both terms are nonnegative and at least one is positive unless both \(x\) and \(y\) are zero. Fourth, read the eigenvalues directly from the diagonal entries:

\[
\lambda_1 = 3 > 0, \qquad \lambda_2 = 5 > 0
\]

so all eigenvalues are strictly positive, confirming that \(A\) is symmetric positive definite.

**Example 2: Verifying a non-diagonal matrix.** Consider

\[
B = \begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix}
\]

First, check symmetry by comparing \(B\) with its transpose:

\[
B^{T} = \begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix} = B
\]

so the matrix is symmetric. Second, compute the quadratic form for a general nonzero vector \(\mathbf{x} = (x, y)\):

\[
\mathbf{x}^{T}B\mathbf{x} = \begin{pmatrix} x & y \end{pmatrix} \begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}
\]

Multiplying out gives

\[
\mathbf{x}^{T}B\mathbf{x} = 4x^2 + 2xy + 3y^2
\]

Third, complete the square to see that this expression is always positive. Rewrite it as

\[
4x^2 + 2xy + 3y^2 = \left(2x + \frac{1}{2}y\right)^2 + \frac{11}{4}y^2
\]

Both terms are squares with positive coefficients, so the sum is positive unless both \(2x + \frac{1}{2}y = 0\) and \(y = 0\), which forces \(x = 0\) as well; hence the quadratic form is strictly positive for every nonzero \((x, y)\). Fourth, check the eigenvalues by solving the characteristic equation:

\[
\det(B - \lambda I) = (4 - \lambda)(3 - \lambda) - 1 = \lambda^2 - 7\lambda + 11 = 0
\]

Using the quadratic formula gives

\[
\lambda = \frac{7 \pm \sqrt{49 - 44}}{2} = \frac{7 \pm \sqrt{5}}{2}
\]

so the eigenvalues are approximately \(4.62\) and \(2.38\), both strictly positive, confirming that \(B\) is symmetric positive definite. Both examples show the same checks: confirm symmetry, verify the quadratic form is positive for every nonzero vector, and confirm the eigenvalues are positive, with the diagonal case making the conditions easy to verify and the non-diagonal case illustrating both the completing-the-square method and the eigenvalue method.
[/detailed-explanation]









[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
