+++
title = "Trace of a Matrix Product"
description = ""
date = 2027-01-02T07:37:25-08:00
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
subjects = ["linear-algebra","calculus","optimization","neural-network"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand the trace of a square matrix as the sum of its main diagonal entries, running from the top-left corner to the bottom-right corner of the matrix. Learn how to calculate the trace by identifying and adding the entries whose row and column indices are equal. Recognize that the trace of a square matrix also equals the sum of all its eigenvalues, including complex eigenvalues, counted with their algebraic multiplicities, meaning that each repeated eigenvalue is counted according to the number of times it occurs as a root of the characteristic polynomial. Use worked examples involving \\(2\times2\\) and \\(3\times3\\) matrices to practice calculating traces, finding eigenvalues through the characteristic equation, and verifying that the sum of the main diagonal entries equals the sum of the eigenvalues.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The trace of a matrix is the sum of the entries along its main diagonal, the diagonal that runs from the top-left entry to the bottom-right entry of a square matrix. It is also equal to the sum of all the matrix's eigenvalues, counted with their algebraic multiplicities, meaning an eigenvalue that repeats is counted as many times as it repeats. These two descriptions always give the same number: adding the diagonal entries is the quick computational way, while adding the eigenvalues reveals the trace's meaning in terms of the matrix's action on vectors.

Its general form for an \(n \times n\) matrix \(A\) with entries \(a_{ij}\) is

\[
\operatorname{tr}(A) = a_{11} + a_{22} + \dots + a_{nn} = \sum_{i=1}^{n} a_{ii}
\]

and its equivalent form in terms of eigenvalues \(\lambda_1, \lambda_2, \dots, \lambda_n\) is

\[
\operatorname{tr}(A) = \lambda_1 + \lambda_2 + \dots + \lambda_n
\]

where each eigenvalue is included once for every time it appears, so a repeated eigenvalue contributes its value repeatedly.

**Example 1: The trace of a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}
\]

First, identify the main diagonal entries, which are \(a_{11} = 3\) and \(a_{22} = 4\). Second, add them to get the trace:

\[
\operatorname{tr}(A) = 3 + 4 = 7
\]

Third, check the eigenvalue sum by solving the characteristic equation:

\[
\det(A - \lambda I) = (3 - \lambda)(4 - \lambda) - (1)(2) = \lambda^2 - 7\lambda + 10 = 0
\]

Fourth, factor the quadratic:

\[
(\lambda - 2)(\lambda - 5) = 0
\]

so the eigenvalues are \(\lambda_1 = 2\) and \(\lambda_2 = 5\). Fifth, add the eigenvalues:

\[
\lambda_1 + \lambda_2 = 2 + 5 = 7
\]

which matches the diagonal sum, confirming that the trace equals the sum of the eigenvalues.

**Example 2: The trace of a \(3 \times 3\) matrix.** Consider

\[
B = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}
\]

First, identify the main diagonal entries, which are \(b_{11} = 2\), \(b_{22} = 3\), and \(b_{33} = 2\). Second, add them to get the trace:

\[
\operatorname{tr}(B) = 2 + 3 + 2 = 7
\]

Third, find the eigenvalues by expanding the determinant along the second row, which contains two zeros:

\[
\det(B - \lambda I) = (3 - \lambda) \cdot \det \begin{pmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda \end{pmatrix}
\]

Fourth, compute the \(2 \times 2\) determinant:

\[
\det \begin{pmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda \end{pmatrix} = (2 - \lambda)^2 - 1
\]

Fifth, factor the result:

\[
(2 - \lambda)^2 - 1 = \big((2 - \lambda) - 1\big)\big((2 - \lambda) + 1\big) = (1 - \lambda)(3 - \lambda)
\]

Sixth, assemble the characteristic polynomial:

\[
\det(B - \lambda I) = (3 - \lambda)(1 - \lambda)(3 - \lambda) = (1 - \lambda)(3 - \lambda)^2
\]

so the eigenvalues are \(\lambda_1 = 1\) and \(\lambda_2 = 3\) with multiplicity \(2\), counted twice. Seventh, add the eigenvalues with multiplicity:

\[
1 + 3 + 3 = 7
\]

which matches the diagonal sum of \(7\), confirming the trace-eigenvalue identity for this \(3 \times 3\) matrix. Both examples show the same pattern: the trace is read off the main diagonal in one addition, and it equals the eigenvalue sum once the characteristic polynomial is solved, with repeated eigenvalues counted each time they appear.
[/detailed-explanation]














[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
