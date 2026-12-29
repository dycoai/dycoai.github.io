+++
title = "Matrix Multiplication"
description = ""
date = 2026-12-29T14:07:28-08:00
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
subjects = ["linear-algebra","deep-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that matrix multiplication combines two matrices \(A\) and \(B\) to produce a product matrix \(C = AB\), where if \(A\) has entries \(a_{ij}\) and \(B\) has entries \(b_{jk}\), then the entry in row \(i\) and column \(k\) of the product is \(c_{ik} = \sum_{j=1}^{n} a_{ij} b_{jk} = a_{i1}b_{1k} + a_{i2}b_{2k} + \cdots + a_{in}b_{nk}\). Recognize that the dimensional requirement is that the number of columns of \(A\) must equal the number of rows of \(B\), because each row of \(A\) must contain the same number of entries as each column of \(B\), so if \(A\) is \(m \times n\) and \(B\) is \(n \times p\), the product \(AB\) is \(m \times p\). Apply the procedure by confirming that the number of columns of the first matrix equals the number of rows of the second, multiplying each row of the first matrix by each column of the second entry by entry, adding the products to get each entry of the result, and assembling the resulting matrix with the correct dimensions.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Matrix multiplication combines two matrices \(A\) and \(B\) to produce a product matrix \(C = AB\). In general mathematical form, if \(A\) has entries \(a_{ij}\) and \(B\) has entries \(b_{jk}\), then the entry in row \(i\) and column \(k\) of the product is

\[
c_{ik} = \sum_{j=1}^{n} a_{ij} b_{jk} = a_{i1}b_{1k} + a_{i2}b_{2k} + \cdots + a_{in}b_{nk}.
\]

The dimensional requirement is that the number of columns of \(A\) must equal the number of rows of \(B\), because each row of \(A\) must contain the same number of entries as each column of \(B\); if \(A\) is \(m \times n\) and \(B\) is \(n \times p\), the product \(AB\) is \(m \times p\). The procedure is to multiply the entries of each row of \(A\) by the corresponding entries of each column of \(B\), then add the products to obtain the corresponding entry of \(C\).

**Example 1: Multiplying two \(2 \times 2\) matrices.** Suppose

\[
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}.
\]

First check the dimensions: \(A\) is \(2 \times 2\) and \(B\) is \(2 \times 2\), so the number of columns of \(A\) equals the number of rows of \(B\), and the product is \(2 \times 2\). Compute the entry in row \(1\), column \(1\) using row \((1, 2)\) of \(A\) and column \((5, 7)\) of \(B\):

\[
c_{11} = 1 \cdot 5 + 2 \cdot 7 = 5 + 14 = 19.
\]

Compute the entry in row \(1\), column \(2\) using row \((1, 2)\) of \(A\) and column \((6, 8)\) of \(B\):

\[
c_{12} = 1 \cdot 6 + 2 \cdot 8 = 6 + 16 = 22.
\]

Compute the entry in row \(2\), column \(1\) using row \((3, 4)\) of \(A\) and column \((5, 7)\) of \(B\):

\[
c_{21} = 3 \cdot 5 + 4 \cdot 7 = 15 + 28 = 43.
\]

Compute the entry in row \(2\), column \(2\) using row \((3, 4)\) of \(A\) and column \((6, 8)\) of \(B\):

\[
c_{22} = 3 \cdot 6 + 4 \cdot 8 = 18 + 32 = 50.
\]

So the product is

\[
AB = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}.
\]

**Example 2: Multiplying a \(2 \times 3\) matrix by a \(3 \times 2\) matrix.** Suppose

\[
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}, \qquad B = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}.
\]

First check the dimensions: \(A\) is \(2 \times 3\) and \(B\) is \(3 \times 2\), so the number of columns of \(A\) equals the number of rows of \(B\), and the product is \(2 \times 2\). Compute the entry in row \(1\), column \(1\) using row \((1, 2, 3)\) of \(A\) and column \((7, 9, 11)\) of \(B\):

\[
c_{11} = 1 \cdot 7 + 2 \cdot 9 + 3 \cdot 11 = 7 + 18 + 33 = 58.
\]

Compute the entry in row \(1\), column \(2\) using row \((1, 2, 3)\) of \(A\) and column \((8, 10, 12)\) of \(B\):

\[
c_{12} = 1 \cdot 8 + 2 \cdot 10 + 3 \cdot 12 = 8 + 20 + 36 = 64.
\]

Compute the entry in row \(2\), column \(1\) using row \((4, 5, 6)\) of \(A\) and column \((7, 9, 11)\) of \(B\):

\[
c_{21} = 4 \cdot 7 + 5 \cdot 9 + 6 \cdot 11 = 28 + 45 + 66 = 139.
\]

Compute the entry in row \(2\), column \(2\) using row \((4, 5, 6)\) of \(A\) and column \((8, 10, 12)\) of \(B\):

\[
c_{22} = 4 \cdot 8 + 5 \cdot 10 + 6 \cdot 12 = 32 + 50 + 72 = 154.
\]

So the product is

\[
AB = \begin{pmatrix} 58 & 64 \\ 139 & 154 \end{pmatrix}.
\]

In both examples, the key steps are to confirm that the number of columns of the first matrix equals the number of rows of the second, multiply each row of the first matrix by each column of the second entry by entry, add the products to get each entry of the result, and assemble the resulting matrix with the correct dimensions.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
