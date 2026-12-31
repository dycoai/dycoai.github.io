+++
title = "Product Rule for Matrix-Valued Functions"
description = ""
date = 2026-12-31T09:02:15-08:00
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
variation = "formula"
subjects = ["calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the matrix product rule as a method for differentiating the product of two matrix-valued functions \\(A(t)\\) and \\(B(t)\\), where \\(t\\) is a scalar variable. Learn how to calculate the derivatives \\(A'(t)\\) and \\(B'(t)\\) by differentiating each matrix entry and apply the product rule \\(\frac{d}{dt}[A(t)B(t)]=A'(t)B(t)+A(t)B'(t)\\). Recognize the importance of compatible matrix dimensions and preserving the original multiplication order, since matrix multiplication is generally not commutative. Use worked examples involving matrix-vector and matrix-matrix products to practice applying the rule and verifying the results through direct differentiation.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The product rule for matrix-valued functions of a scalar variable states that the derivative of a matrix product is the derivative of the first factor times the second, plus the first factor times the derivative of the second, with the order of multiplication preserved throughout. For matrix-valued functions \(A(t)\) and \(B(t)\), the rule is written

\[
\frac{d}{dt}\big[A(t)B(t)\big] = A'(t)B(t) + A(t)B'(t)
\]

where \(A'(t)\) and \(B'(t)\) are the derivatives of the individual entries of each matrix with respect to \(t\). The order must be preserved because matrix multiplication is not commutative, so \(A'B\) and \(BA'\) are generally different, and the formula cannot be rearranged. The dimensions must also be compatible: if \(A(t)\) is \(m \times n\) and \(B(t)\) is \(n \times p\), then the product \(A(t)B(t)\) is \(m \times p\), and each term \(A'(t)B(t)\) and \(A(t)B'(t)\) must match those dimensions, which requires the inner dimensions to agree and the derivatives to have the same sizes as the matrices they differentiate.

**Example 1: A product of a \(2 \times 2\) matrix and a \(2 \times 1\) vector.** Let

\[
A(t) = \begin{pmatrix} t^2 & 1 \\ 0 & 3t \end{pmatrix}, \qquad B(t) = \begin{pmatrix} t \\ 2t^2 \end{pmatrix}
\]

First, check dimensional compatibility. \(A(t)\) is \(2 \times 2\) and \(B(t)\) is \(2 \times 1\), so the product \(A(t)B(t)\) is defined and is \(2 \times 1\). Second, differentiate each entry of \(A(t)\):

\[
A'(t) = \begin{pmatrix} 2t & 0 \\ 0 & 3 \end{pmatrix}
\]

Third, differentiate each entry of \(B(t)\):

\[
B'(t) = \begin{pmatrix} 1 \\ 4t \end{pmatrix}
\]

Fourth, apply the product rule:

\[
\frac{d}{dt}\big[A(t)B(t)\big] = A'(t)B(t) + A(t)B'(t)
\]

Fifth, compute the first term \(A'(t)B(t)\):

\[
A'(t)B(t) = \begin{pmatrix} 2t & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} t \\ 2t^2 \end{pmatrix} = \begin{pmatrix} 2t \cdot t + 0 \cdot 2t^2 \\ 0 \cdot t + 3 \cdot 2t^2 \end{pmatrix} = \begin{pmatrix} 2t^2 \\ 6t^2 \end{pmatrix}
\]

Sixth, compute the second term \(A(t)B'(t)\):

\[
A(t)B'(t) = \begin{pmatrix} t^2 & 1 \\ 0 & 3t \end{pmatrix} \begin{pmatrix} 1 \\ 4t \end{pmatrix} = \begin{pmatrix} t^2 \cdot 1 + 1 \cdot 4t \\ 0 \cdot 1 + 3t \cdot 4t \end{pmatrix} = \begin{pmatrix} t^2 + 4t \\ 12t^2 \end{pmatrix}
\]

Seventh, add the two terms:

\[
\frac{d}{dt}\big[A(t)B(t)\big] = \begin{pmatrix} 2t^2 \\ 6t^2 \end{pmatrix} + \begin{pmatrix} t^2 + 4t \\ 12t^2 \end{pmatrix} = \begin{pmatrix} 3t^2 + 4t \\ 18t^2 \end{pmatrix}
\]

Eighth, check by multiplying first and then differentiating. The product is

\[
A(t)B(t) = \begin{pmatrix} t^2 & 1 \\ 0 & 3t \end{pmatrix} \begin{pmatrix} t \\ 2t^2 \end{pmatrix} = \begin{pmatrix} t^3 + 2t^2 \\ 6t^3 \end{pmatrix}
\]

and differentiating entry by entry gives

\[
\begin{pmatrix} 3t^2 + 4t \\ 18t^2 \end{pmatrix}
\]

which matches the product-rule result.

**Example 2: A product of two \(2 \times 2\) matrices.** Let

\[
A(t) = \begin{pmatrix} t & 2 \\ 1 & t^2 \end{pmatrix}, \qquad B(t) = \begin{pmatrix} t^2 & 0 \\ 3t & 1 \end{pmatrix}
\]

First, check dimensional compatibility. Both matrices are \(2 \times 2\), so the product is \(2 \times 2\) and both terms of the product rule are defined. Second, differentiate \(A(t)\):

\[
A'(t) = \begin{pmatrix} 1 & 0 \\ 0 & 2t \end{pmatrix}
\]

Third, differentiate \(B(t)\):

\[
B'(t) = \begin{pmatrix} 2t & 0 \\ 3 & 0 \end{pmatrix}
\]

Fourth, compute the first term \(A'(t)B(t)\):

\[
A'(t)B(t) = \begin{pmatrix} 1 & 0 \\ 0 & 2t \end{pmatrix} \begin{pmatrix} t^2 & 0 \\ 3t & 1 \end{pmatrix} = \begin{pmatrix} t^2 & 0 \\ 6t^2 & 2t \end{pmatrix}
\]

Fifth, compute the second term \(A(t)B'(t)\):

\[
A(t)B'(t) = \begin{pmatrix} t & 2 \\ 1 & t^2 \end{pmatrix} \begin{pmatrix} 2t & 0 \\ 3 & 0 \end{pmatrix} = \begin{pmatrix} 2t^2 + 6 & 0 \\ 2t + 3t^2 & 0 \end{pmatrix}
\]

Sixth, add the two terms:

\[
\frac{d}{dt}\big[A(t)B(t)\big] = \begin{pmatrix} t^2 & 0 \\ 6t^2 & 2t \end{pmatrix} + \begin{pmatrix} 2t^2 + 6 & 0 \\ 2t + 3t^2 & 0 \end{pmatrix} = \begin{pmatrix} 3t^2 + 6 & 0 \\ 9t^2 + 2t & 2t \end{pmatrix}
\]

Seventh, check by multiplying first. The product is

\[
A(t)B(t) = \begin{pmatrix} t & 2 \\ 1 & t^2 \end{pmatrix} \begin{pmatrix} t^2 & 0 \\ 3t & 1 \end{pmatrix} = \begin{pmatrix} t^3 + 6t & 2 \\ t^2 + 3t^3 & t^2 \end{pmatrix}
\]

and differentiating entry by entry gives

\[
\begin{pmatrix} 3t^2 + 6 & 0 \\ 2t + 9t^2 & 2t \end{pmatrix}
\]

which matches the product-rule result. Note that reversing the order in either term would give \(B(t)A'(t)\) or \(B'(t)A(t)\), which are generally different matrices, so the order in the formula is essential.

These examples show how the matrix product rule is applied. The first step is to confirm that the dimensions are compatible, since the inner dimensions of the two matrices must agree for the product to exist and for each term \(A'B\) and \(AB'\) to have the same size as the product itself. Each matrix is differentiated entry by entry with respect to the scalar variable, producing matrices of the same dimensions as the originals. The two terms are then computed separately with the original order preserved—derivative of the first times the second, plus the first times the derivative of the second—and added entrywise. Finally, multiplying first and differentiating the result is a reliable check, since the product rule and direct differentiation must agree, and any mismatch usually signals a reversed order or a dimension error.
[/detailed-explanation]







[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
