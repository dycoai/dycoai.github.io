+++
title = "Matrix Dimensions and Shape Compatibility"
description = ""
date = 2026-12-29T14:15:24-08:00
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
variation = "procedure"
subjects = ["linear-algebra","deep-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that matrix dimensions describe the shape of a matrix and are written as "rows \(\times\) columns," so a matrix with \(m\) rows and \(n\) columns is an \(m \times n\) matrix, and that shape compatibility depends on the operation: for addition or subtraction both matrices must have exactly the same dimensions; for matrix multiplication \(AB\) the number of columns of \(A\) must equal the number of rows of \(B\), and the product has the number of rows of \(A\) and the number of columns of \(B\); and for transposition any matrix can be transposed, with an \(m \times n\) matrix producing an \(n \times m\) transpose. Apply the procedure by counting rows and columns to write each matrix's dimensions, then comparing the relevant dimensions for the operation—matching dimensions for addition or subtraction, matching inner dimensions for multiplication, and swapping dimensions for transposition—to decide whether the operation is defined and what the resulting dimensions will be.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Matrix dimensions describe the shape of a matrix and are written as "rows \(\times\) columns," so a matrix with \(m\) rows and \(n\) columns is called an \(m \times n\) matrix. Shape compatibility depends on the operation being performed: for addition or subtraction, both matrices must have exactly the same dimensions; for matrix multiplication \(AB\), the number of columns of \(A\) must equal the number of rows of \(B\), and the product has the number of rows of \(A\) and the number of columns of \(B\); and for transposition, any matrix can be transposed, with an \(m \times n\) matrix producing an \(n \times m\) transpose.

**Example 1: Determining dimensions and checking addition and multiplication compatibility.** Suppose

\[
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}, \qquad B = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}.
\]

First determine the dimensions of each matrix by counting rows and columns. Matrix \(A\) has \(2\) rows and \(3\) columns, so \(A\) is \(2 \times 3\). Matrix \(B\) has \(3\) rows and \(2\) columns, so \(B\) is \(3 \times 2\). Next check addition: \(A + B\) would require both matrices to have the same dimensions, but \(2 \times 3 \neq 3 \times 2\), so the sum is not defined. Next check multiplication \(AB\): the number of columns of \(A\) is \(3\), and the number of rows of \(B\) is \(3\), so the inner dimensions match and the product is defined, with dimensions

\[
(2 \times 3)(3 \times 2) \rightarrow 2 \times 2.
\]

So \(AB\) is a \(2 \times 2\) matrix. Finally check \(BA\): the number of columns of \(B\) is \(2\), and the number of rows of \(A\) is \(2\), so the inner dimensions match and

\[
(3 \times 2)(2 \times 3) \rightarrow 3 \times 3,
\]

so \(BA\) is a \(3 \times 3\) matrix, different in shape from \(AB\).

**Example 2: Checking compatibility of a product and a transpose.** Suppose

\[
C = \begin{pmatrix} 5 & 6 & 7 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{pmatrix}.
\]

First determine the dimensions. Matrix \(C\) has \(1\) row and \(3\) columns, so \(C\) is \(1 \times 3\), and matrix \(D\) has \(3\) rows and \(2\) columns, so \(D\) is \(3 \times 2\). Next check multiplication \(CD\): the number of columns of \(C\) is \(3\), and the number of rows of \(D\) is \(3\), so the inner dimensions match and

\[
(1 \times 3)(3 \times 2) \rightarrow 1 \times 2,
\]

so \(CD\) is a \(1 \times 2\) matrix. Next check \(DC\): the number of columns of \(D\) is \(2\), and the number of rows of \(C\) is \(1\), so the inner dimensions do not match and \(DC\) is not defined. Finally, check whether \(D^{T}C\) is defined. Since \(D\) is \(3 \times 2\), its transpose \(D^{T}\) is \(2 \times 3\). Matrix \(C\) is \(1 \times 3\). The number of columns of \(D^{T}\) is \(3\), while the number of rows of \(C\) is \(1\). Since the inner dimensions do not match, \(D^{T}C\) is not defined. In both examples, the key steps are to count rows and columns to write each matrix's dimensions, then compare the relevant dimensions for the operation—matching dimensions for addition or subtraction, matching inner dimensions for multiplication, and swapping dimensions for transposition—to decide whether the operation is defined and what the resulting dimensions will be.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
