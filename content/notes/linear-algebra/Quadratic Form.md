+++
title = "Quadratic Form"
description = ""
date = 2027-01-02T06:01:26-08:00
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
subjects = ["linear-algebra","calculus","optimization"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand a quadratic form as a polynomial expression in which every term has total degree two, including squared variables and products of two different variables, and which produces a single scalar from a vector input. Learn how to represent a quadratic form using the matrix expression \\(\mathbf{x}^T A\mathbf{x}\\), where \\(\mathbf{x}\\) is the input vector and \\(A\\) is a symmetric square matrix. Recognize that the diagonal entries of the symmetric matrix are the coefficients of the squared terms, while each matching pair of off-diagonal entries contains half the coefficient of the corresponding mixed term. Use worked examples involving two and three variables to practice constructing the symmetric matrix from a quadratic form, verifying the matrix representation through matrix multiplication, and evaluating the quadratic form at a given input vector.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A quadratic form is a scalar-valued polynomial expression whose terms all have total degree two, including squared terms and mixed products, and it can be written compactly using a vector and a symmetric matrix. For a vector \(\mathbf{x} = (x_1, \dots, x_n)\), the general form is

\[
Q(\mathbf{x}) = \mathbf{x}^{T} A \mathbf{x}
\]

where \(A\) is a symmetric \(n \times n\) matrix, meaning \(A^{T} = A\). The diagonal entries of \(A\) supply the coefficients of the squared terms, since \(a_{ii}x_i^2\) appears once, while each off-diagonal pair \(a_{ij} = a_{ji}\) together produces the mixed term \(2a_{ij}x_ix_j\), which is why the symmetric matrix has its mixed contribution split evenly between two matching entries.

**Example 1: A quadratic form in two variables.** Consider

\[
Q(x_1, x_2) = 3x_1^2 + 4x_1x_2 + 5x_2^2
\]

First, read off the diagonal entries from the squared terms:

\[
a_{11} = 3, \qquad a_{22} = 5
\]

Second, read off the off-diagonal entries from the mixed term. Since the mixed term is \(4x_1x_2\) and the symmetric matrix contributes \(2a_{12}x_1x_2\), set

\[
2a_{12} = 4 \ \Rightarrow \ a_{12} = a_{21} = 2
\]

Third, assemble the symmetric matrix:

\[
A = \begin{pmatrix} 3 & 2 \\ 2 & 5 \end{pmatrix}
\]

Fourth, verify by computing \(\mathbf{x}^{T} A \mathbf{x}\) with \(\mathbf{x} = (x_1, x_2)\):

\[
\mathbf{x}^{T} A \mathbf{x} = \begin{pmatrix} x_1 & x_2 \end{pmatrix} \begin{pmatrix} 3 & 2 \\ 2 & 5 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}
\]

Multiplying first gives

\[
A\mathbf{x} = \begin{pmatrix} 3x_1 + 2x_2 \\ 2x_1 + 5x_2 \end{pmatrix}
\]

and then

\[
\mathbf{x}^{T} A \mathbf{x} = x_1(3x_1 + 2x_2) + x_2(2x_1 + 5x_2) = 3x_1^2 + 4x_1x_2 + 5x_2^2
\]

which matches the original expression. Fifth, evaluate at a point, say \((x_1, x_2) = (1, 2)\):

\[
Q(1, 2) = 3(1)^2 + 4(1)(2) + 5(2)^2 = 3 + 8 + 20 = 31
\]

**Example 2: A quadratic form in three variables.** Consider

\[
Q(x_1, x_2, x_3) = 2x_1^2 - 6x_1x_3 + x_2^2 + 4x_2x_3 + 3x_3^2
\]

First, read off the diagonal entries from the squared terms:

\[
a_{11} = 2, \qquad a_{22} = 1, \qquad a_{33} = 3
\]

Second, read off the off-diagonal entries from the mixed terms. The term \(-6x_1x_3\) gives

\[
2a_{13} = -6 \ \Rightarrow \ a_{13} = a_{31} = -3
\]

and the term \(4x_2x_3\) gives

\[
2a_{23} = 4 \ \Rightarrow \ a_{23} = a_{32} = 2
\]

while there is no \(x_1x_2\) term, so

\[
a_{12} = a_{21} = 0
\]

Third, assemble the symmetric matrix:

\[
A = \begin{pmatrix} 2 & 0 & -3 \\ 0 & 1 & 2 \\ -3 & 2 & 3 \end{pmatrix}
\]

Fourth, verify by computing one mixed contribution from the matrix product. The \(x_1x_3\) terms come from \(a_{13}x_1x_3\) and \(a_{31}x_3x_1\), which together give

\[
-3x_1x_3 + (-3)x_3x_1 = -6x_1x_3
\]

matching the original expression, and the \(x_2x_3\) terms similarly give \(2x_2x_3 + 2x_3x_2 = 4x_2x_3\). Fifth, evaluate at a point, say \((x_1, x_2, x_3) = (2, -1, 1)\):

\[
Q(2, -1, 1) = 2(4) - 6(2)(1) + (-1)^2 + 4(-1)(1) + 3(1)
\]

which simplifies to

\[
8 - 12 + 1 - 4 + 3 = -4
\]

confirming that the quadratic form produces a single scalar from the vector input.
[/detailed-explanation]



[detailed-explanation title="Detailed Explanation"]
The following two examples show how to build the quadratic form from the general form \(\mathbf{x}^{T} A \mathbf{x}\) by multiplying the components through in order: first multiply the matrix \(A\) by the column vector \(\mathbf{x}\) to get an intermediate vector, then multiply the row vector \(\mathbf{x}^{T}\) by that result to obtain the scalar expression. For a symmetric \(n \times n\) matrix \(A\), the multiplication unfolds in array form as

\[
\mathbf{x}^{T} A \mathbf{x} = \begin{pmatrix} x_1 & x_2 & \cdots & x_n \end{pmatrix}
\begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{12} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{1n} & a_{2n} & \cdots & a_{nn}
\end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix}
\]

so the intermediate vector is \(A\mathbf{x}\), whose \(i\)-th entry is \(\sum_{j} a_{ij}x_j\), and the final scalar is the sum \(\sum_{i} x_i \big(\sum_{j} a_{ij}x_j\big)\), which expands into the squared terms from the diagonal and the doubled mixed terms from the off-diagonal pairs.

**Example 1: Constructing a two-variable quadratic form from a diagonal matrix.** Let

\[
A = \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}
\]

and let \(\mathbf{x} = (x_1, x_2)\). First, write the general form with the row vector, the matrix, and the column vector:

\[
Q(\mathbf{x}) = \begin{pmatrix} x_1 & x_2 \end{pmatrix} \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}
\]

Second, multiply the matrix by the column vector to get the intermediate vector:

\[
A\mathbf{x} = \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 4x_1 + 0x_2 \\ 0x_1 + 9x_2 \end{pmatrix} = \begin{pmatrix} 4x_1 \\ 9x_2 \end{pmatrix}
\]

Third, multiply the row vector by this result:

\[
Q(\mathbf{x}) = \begin{pmatrix} x_1 & x_2 \end{pmatrix} \begin{pmatrix} 4x_1 \\ 9x_2 \end{pmatrix} = x_1(4x_1) + x_2(9x_2) = 4x_1^2 + 9x_2^2
\]

Fourth, evaluate at \((x_1, x_2) = (2, -1)\) by substituting into the derived quadratic form:

\[
Q(2, -1) = 4(2)^2 + 9(-1)^2 = 16 + 9 = 25
\]

Fifth, verify by evaluating the original matrix expression at the same input:

\[
\begin{aligned}
\mathbf{x}^{T} A \mathbf{x}
&= \begin{pmatrix} 2 & -1 \end{pmatrix}
\begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}
\begin{pmatrix} 2 \\ -1 \end{pmatrix}\\
&= \begin{pmatrix} 2 & -1 \end{pmatrix}
\begin{pmatrix} 8 \\ -9 \end{pmatrix}\\
&= 16 + 9\\
&= 25.
\end{aligned}
\]

Both methods produce the same result, verifying that the derived quadratic form agrees with the original matrix expression at the given input.

**Example 2: Constructing a three-variable quadratic form from a matrix with nonzero off-diagonal entries.** Let

\[
A = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 5 & -1 \\ 0 & -1 & 3 \end{pmatrix}
\]

and let \(\mathbf{x} = (x_1, x_2, x_3)\). First, write the general form:

\[
Q(\mathbf{x}) = \begin{pmatrix} x_1 & x_2 & x_3 \end{pmatrix} \begin{pmatrix} 1 & 2 & 0 \\ 2 & 5 & -1 \\ 0 & -1 & 3 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
\]

Second, multiply the matrix by the column vector:

\[
A\mathbf{x} = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 5 & -1 \\ 0 & -1 & 3 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} x_1 + 2x_2 \\ 2x_1 + 5x_2 - x_3 \\ -x_2 + 3x_3 \end{pmatrix}
\]

Third, multiply the row vector by this intermediate vector:

\[
Q(\mathbf{x}) = x_1(x_1 + 2x_2) + x_2(2x_1 + 5x_2 - x_3) + x_3(-x_2 + 3x_3)
\]

Fourth, expand each product:

\[
Q(\mathbf{x}) = x_1^2 + 2x_1x_2 + 2x_1x_2 + 5x_2^2 - x_2x_3 - x_2x_3 + 3x_3^2
\]

Fifth, combine like terms, noting that the two \(x_1x_2\) terms and the two \(x_2x_3\) terms each pair up:

\[
Q(\mathbf{x}) = x_1^2 + 4x_1x_2 + 5x_2^2 - 2x_2x_3 + 3x_3^2
\]

Sixth, evaluate at \((x_1, x_2, x_3) = (1, 2, 3)\) by substituting into the derived quadratic form:

\[
Q(1, 2, 3) = 1 + 4(1)(2) + 5(4) - 2(2)(3) + 3(9) = 1 + 8 + 20 - 12 + 27 = 44
\]

Seventh, verify by evaluating the original matrix expression at the same input:

\[
\begin{aligned}
\mathbf{x}^{T} A \mathbf{x}
&= \begin{pmatrix} 1 & 2 & 3 \end{pmatrix}
\begin{pmatrix} 1 & 2 & 0 \\ 2 & 5 & -1 \\ 0 & -1 & 3 \end{pmatrix}
\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}\\
&= \begin{pmatrix} 1 & 2 & 3 \end{pmatrix}
\begin{pmatrix} 5 \\ 9 \\ 7 \end{pmatrix}\\
&= 5 + 18 + 21\\
&= 44.
\end{aligned}
\]

Both methods produce the same result, verifying that the derived quadratic form agrees with the original matrix expression at the given input, and the symbolic expansion already established that the agreement holds for every input vector.
[/detailed-explanation]










[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
