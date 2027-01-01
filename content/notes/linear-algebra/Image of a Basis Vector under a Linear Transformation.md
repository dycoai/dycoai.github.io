+++
title = "Image of a Basis Vector Under a Linear Transformation"
description = ""
date = 2027-01-01T14:50:56-08:00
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
subjects = ["linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand the image of a basis vector under a linear transformation as the output vector obtained by applying the linear transformation to that basis vector. Learn how the images of the standard basis vectors of the input vector space form the corresponding columns of the transformation matrix. Use worked examples to practice calculating the image of each standard basis vector, constructing the transformation matrix by arranging these images as columns in the original basis order, and verifying that matrix multiplication reproduces the original transformation rule. Learn how to express any input vector as a linear combination of the standard basis vectors and calculate its image using the same coefficients to combine the images of those basis vectors. Recognize why knowing the images of all basis vectors uniquely determines the entire linear transformation.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The image of a basis vector under a linear transformation is the output vector obtained by applying the transformation to that basis vector, written \(T(\mathbf{e}_j)\) for the \(j\)-th basis vector \(\mathbf{e}_j\). For a linear transformation \(T(\mathbf{x}) = A\mathbf{x}\) given by a matrix \(A\), the images of the standard basis vectors are exactly the columns of \(A\):

\[
A = \begin{pmatrix} | & | & & | \\ T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \\ | & | & & | \end{pmatrix}
\]

because multiplying \(A\) by \(\mathbf{e}_j\) picks out the \(j\)-th column. This is why knowing where the standard basis vectors go determines the whole transformation: any vector can be written as a combination of basis vectors, so its image is the same combination of their images.

**Example 1: Constructing a matrix from the images of the basis vectors.** Let \(T: \mathbb{R}^2 \to \mathbb{R}^2\) be the linear transformation defined by

\[
T(x, y) = (3x - y, \; x + 2y)
\]

First, apply \(T\) to the first standard basis vector \(\mathbf{e}_1 = (1, 0)\):

\[
T(\mathbf{e}_1) = T(1, 0) = (3(1) - 0, \; 1 + 2(0)) = (3, 1)
\]

Second, apply \(T\) to the second standard basis vector \(\mathbf{e}_2 = (0, 1)\):

\[
T(\mathbf{e}_2) = T(0, 1) = (3(0) - 1, \; 0 + 2(1)) = (-1, 2)
\]

Third, place these images as the columns of the matrix of \(T\):

\[
A = \begin{pmatrix} 3 & -1 \\ 1 & 2 \end{pmatrix}
\]

Fourth, check that multiplying \(A\) by a general vector reproduces the original rule:

\[
A\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3x - y \\ x + 2y \end{pmatrix}
\]

which matches \(T(x, y)\), confirming that the columns are the images of the basis vectors.

**Example 2: Applying the columns to transform a vector.** Use the matrix \(A\) from Example 1, whose columns are \(T(\mathbf{e}_1) = (3, 1)\) and \(T(\mathbf{e}_2) = (-1, 2)\). First, write the input vector \(\mathbf{x} = (2, 5)\) as a combination of the standard basis vectors:

\[
(2, 5) = 2\mathbf{e}_1 + 5\mathbf{e}_2
\]

Second, apply \(T\) using linearity, so the image is the same combination of the images of the basis vectors:

\[
T(2, 5) = 2T(\mathbf{e}_1) + 5T(\mathbf{e}_2)
\]

Third, substitute the columns:

\[
T(2, 5) = 2(3, 1) + 5(-1, 2) = (6, 2) + (-5, 10) = (1, 12)
\]

Fourth, verify by multiplying the matrix directly:

\[
A\begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} (3)(2) + (-1)(5) \\ (1)(2) + (2)(5) \end{pmatrix} = \begin{pmatrix} 1 \\ 12 \end{pmatrix}
\]

which matches, showing that the image of any vector is built from the images of the basis vectors.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
