+++
title = "Log-Determinant Function"
description = ""
date = 2027-01-01T14:15:06-08:00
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
subjects = ["linear-algebra","calculus","optimization","probability","statistics","machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand the log-determinant as the natural logarithm of the determinant of a square matrix, which produces a single real number representing the matrix's volume-scaling factor on a logarithmic scale. Learn how to calculate the log-determinant by first computing the determinant of the square matrix, confirming that the determinant is positive, and then taking its natural logarithm. Use worked examples to practice calculating log-determinants and applying the product rule, which states that the log-determinant of the product of two square matrices of the same size with positive determinants equals the sum of their individual log-determinants. Recognize that the log-determinant of the inverse of a square matrix with a positive determinant is the negative of the original matrix's log-determinant. Understand why the real-valued log-determinant is undefined for matrices with zero or negative determinants and how its additive properties make it useful in statistics, optimization, and numerical linear algebra.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The log-determinant function assigns to a square matrix \(A\) the natural logarithm of its determinant, written

\[
\log\det(A) = \ln(\det A)
\]

where \(\det A\) is the determinant of \(A\) and \(\ln\) is the natural logarithm. The function is defined only when \(A\) is a square matrix with positive determinant, since the logarithm of zero or of a negative number is not a real number; in particular, invertible matrices with negative determinant are excluded from the real-valued version. Because the determinant is a single number summarizing how the matrix scales volumes, the log-determinant turns that scaling into an additive quantity: the logarithm converts products into sums, which makes \(\log\det\) useful in statistics, optimization, and numerical linear algebra.

**Example 1: Computing the log-determinant of a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}
\]

First, compute the determinant using the \(2 \times 2\) formula \(ad - bc\):

\[
\det A = (3)(4) - (1)(2) = 12 - 2 = 10
\]

Second, check that the determinant is positive, which it is, so the real log-determinant is defined. Third, take the natural logarithm of the determinant:

\[
\log\det(A) = \ln(10) \approx 2.3026
\]

Fourth, note the result is a single number rather than a matrix, and that it measures the matrix's volume-scaling factor on a logarithmic scale—here \(A\) stretches areas by a factor of \(10\), and the log-determinant records \(\ln 10\).

**Example 2: Using the product rule for log-determinants.** Consider two matrices

\[
B = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}, \qquad C = \begin{pmatrix} 1 & 2 \\ 0 & 4 \end{pmatrix}
\]

First, compute the determinant of each matrix. For the diagonal matrix \(B\), the determinant is the product of the diagonal entries:

\[
\det B = (2)(3) = 6
\]

For the upper-triangular matrix \(C\), the determinant is also the product of the diagonal entries:

\[
\det C = (1)(4) = 4
\]

Second, compute the product \(BC\):

\[
BC = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 1 & 2 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 0 & 12 \end{pmatrix}
\]

Third, compute the determinant of the product directly:

\[
\det(BC) = (2)(12) - (4)(0) = 24
\]

Fourth, apply the log-determinant product rule, which follows from \(\det(BC) = \det B \cdot \det C\) and the logarithm rule \(\ln(xy) = \ln x + \ln y\):

\[
\log\det(BC) = \ln(24) = \ln 6 + \ln 4 = \log\det(B) + \log\det(C)
\]

Fifth, check the numerical values:

\[
\ln(24) \approx 3.1781, \qquad \ln 6 \approx 1.7918, \qquad \ln 4 \approx 1.3863
\]

and indeed

\[
1.7918 + 1.3863 = 3.1781
\]

so the product rule holds. Sixth, note the inverse rule as a consequence: for a square matrix \(A\) with positive determinant,

\[
\log\det(A^{-1}) = \ln\left(\frac{1}{\det A}\right) = -\ln(\det A) = -\log\det(A)
\]

which shows that inverting a matrix negates its log-determinant.

In short, the log-determinant is the natural logarithm of a matrix's determinant, defined for square matrices with positive determinant, and it turns the product rule for determinants into an addition rule.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
