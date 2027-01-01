+++
title = "Linear Transformation Through Matrix Multiplication"
description = ""
date = 2027-01-01T14:41:26-08:00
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
subjects = ["linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand a linear transformation via matrix multiplication as a function that converts an input vector into an output vector by multiplying the input vector by a fixed matrix. Learn how the number of columns of the transformation matrix determines the dimension of the input vector space, while the number of rows determines the dimension of the output vector space. Use worked examples involving square and non-square matrices to practice calculating output vectors by multiplying each row of the transformation matrix by the corresponding components of the input vector and summing the products. Verify that matrix multiplication preserves vector addition and scalar multiplication by comparing the results of performing these operations before and after the transformation. Recognize that matrix multiplication defines a linear transformation even when the input and output vector spaces have different dimensions.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A linear transformation via matrix multiplication is a function that takes an input vector and produces an output vector by multiplying it by a fixed matrix, written

\[
T(\mathbf{x}) = A\mathbf{x}
\]

where \(A\) is an \(m \times n\) matrix and \(\mathbf{x}\) is a vector in \(\mathbb{R}^n\), so the output lies in \(\mathbb{R}^m\). It preserves vector addition and scalar multiplication because matrix multiplication distributes over sums and commutes with scalars:

\[
A(\mathbf{x} + \mathbf{y}) = A\mathbf{x} + A\mathbf{y}
\]

\[
A(c\mathbf{x}) = cA\mathbf{x}
\]

so adding two inputs and then transforming gives the same result as transforming each input and then adding, and scaling an input before transforming gives the same result as transforming first and then scaling.

**Example 1: A \(2 \times 2\) matrix acting on \(\mathbb{R}^2\).** Let

\[
A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}
\]

and define \(T(\mathbf{x}) = A\mathbf{x}\). First, transform the input vector \(\mathbf{x} = (1, 2)\) by multiplying:

\[
T(1, 2) = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} (2)(1) + (1)(2) \\ (0)(1) + (3)(2) \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}
\]

Second, transform a second input \(\mathbf{y} = (3, -1)\):

\[
T(3, -1) = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} (2)(3) + (1)(-1) \\ (0)(3) + (3)(-1) \end{pmatrix} = \begin{pmatrix} 5 \\ -3 \end{pmatrix}
\]

Third, check that addition is preserved by transforming the sum \(\mathbf{x} + \mathbf{y} = (4, 1)\):

\[
T(4, 1) = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 4 \\ 1 \end{pmatrix} = \begin{pmatrix} (2)(4) + (1)(1) \\ (0)(4) + (3)(1) \end{pmatrix} = \begin{pmatrix} 9 \\ 3 \end{pmatrix}
\]

and comparing with the sum of the separate outputs:

\[
T(\mathbf{x}) + T(\mathbf{y}) = \begin{pmatrix} 4 \\ 6 \end{pmatrix} + \begin{pmatrix} 5 \\ -3 \end{pmatrix} = \begin{pmatrix} 9 \\ 3 \end{pmatrix}
\]

which matches, so \(T\) preserves addition. Fourth, check scalar multiplication with \(c = 2\) on \(\mathbf{x} = (1, 2)\):

\[
T(2\mathbf{x}) = T(2, 4) = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 8 \\ 12 \end{pmatrix}
\]

and

\[
2T(\mathbf{x}) = 2\begin{pmatrix} 4 \\ 6 \end{pmatrix} = \begin{pmatrix} 8 \\ 12 \end{pmatrix}
\]

which matches, so \(T\) preserves scalar multiplication.

**Example 2: A \(2 \times 3\) matrix acting on \(\mathbb{R}^3\).** Let

\[
B = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix}
\]

and define \(S(\mathbf{x}) = B\mathbf{x}\). First, transform the input \(\mathbf{x} = (1, 2, 3)\) by multiplying:

\[
S(1, 2, 3) = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} = \begin{pmatrix} (1)(1) + (0)(2) + (2)(3) \\ (-1)(1) + (3)(2) + (1)(3) \end{pmatrix} = \begin{pmatrix} 7 \\ 8 \end{pmatrix}
\]

Second, transform a second input \(\mathbf{y} = (0, 1, -1)\):

\[
S(0, 1, -1) = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix} = \begin{pmatrix} (1)(0) + (0)(1) + (2)(-1) \\ (-1)(0) + (3)(1) + (1)(-1) \end{pmatrix} = \begin{pmatrix} -2 \\ 2 \end{pmatrix}
\]

Third, check addition by transforming \(\mathbf{x} + \mathbf{y} = (1, 3, 2)\):

\[
S(1, 3, 2) = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix} = \begin{pmatrix} (1)(1) + (0)(3) + (2)(2) \\ (-1)(1) + (3)(3) + (1)(2) \end{pmatrix} = \begin{pmatrix} 5 \\ 10 \end{pmatrix}
\]

and comparing with the sum of the separate outputs:

\[
S(\mathbf{x}) + S(\mathbf{y}) = \begin{pmatrix} 7 \\ 8 \end{pmatrix} + \begin{pmatrix} -2 \\ 2 \end{pmatrix} = \begin{pmatrix} 5 \\ 10 \end{pmatrix}
\]

which matches. Fourth, check scalar multiplication with \(c = -1\) on \(\mathbf{x}\):

\[
S(-\mathbf{x}) = S(-1, -2, -3) = \begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{pmatrix} \begin{pmatrix} -1 \\ -2 \\ -3 \end{pmatrix} = \begin{pmatrix} -7 \\ -8 \end{pmatrix}
\]

and

\[
(-1)S(\mathbf{x}) = -\begin{pmatrix} 7 \\ 8 \end{pmatrix} = \begin{pmatrix} -7 \\ -8 \end{pmatrix}
\]

which matches. Note that \(B\) has \(2\) rows and \(3\) columns, so it takes a three-dimensional input to a two-dimensional output, and the transformation is linear even though the input and output spaces have different dimensions.

In short, multiplying by a matrix gives a linear transformation because matrix multiplication distributes over vector addition and respects scalar multiplication, and the matrix's dimensions determine how the input and output spaces are related.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
