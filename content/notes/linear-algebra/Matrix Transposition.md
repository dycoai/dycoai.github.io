+++
title = "Matrix Transposition"
description = ""
date = 2026-12-29T14:11:19-08:00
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
Understand that matrix transposition turns a matrix into a new matrix by interchanging its rows and columns: if \(A\) is an \(m \times n\) matrix with entries \(a_{ij}\), its transpose \(A^{T}\) is the \(n \times m\) matrix whose entry in row \(j\) and column \(i\) is \(a_{ij}\), written \((A^{T})_{ji} = a_{ij}\)—so the first row of \(A\) becomes the first column of \(A^{T}\), the second row becomes the second column, and so on, swapping the dimensions and moving the entry in position \((i, j)\) to position \((j, i)\). Apply the procedure by noting that the transpose swaps the number of rows and columns, turning each row of the original matrix into the corresponding column of the transpose, and verifying that each entry \(a_{ij}\) appears in position \((j, i)\) of the transpose.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Matrix transposition is an operation that turns a matrix into a new matrix by interchanging its rows and columns. If \(A\) is an \(m \times n\) matrix with entries \(a_{ij}\), its transpose, written \(A^{T}\), is the \(n \times m\) matrix whose entry in row \(j\) and column \(i\) is \(a_{ij}\); in symbols,

\[
(A^{T})_{ji} = a_{ij}.
\]

In words, the first row of \(A\) becomes the first column of \(A^{T}\), the second row becomes the second column, and so on, so the dimensions are swapped and the entry in position \((i, j)\) moves to position \((j, i)\).

**Example 1: Transposing a \(2 \times 3\) matrix.** Suppose

\[
A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}.
\]

First note the dimensions: \(A\) has \(2\) rows and \(3\) columns, so \(A^{T}\) will have \(3\) rows and \(2\) columns. Next write each row of \(A\) as a column of \(A^{T}\). The first row \((1, 2, 3)\) becomes the first column:

\[
\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}.
\]

The second row \((4, 5, 6)\) becomes the second column:

\[
\begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}.
\]

Putting the columns side by side gives

\[
A^{T} = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}.
\]

Check the entry positions: the entry \(a_{12} = 2\) in row \(1\), column \(2\) of \(A\) moves to row \(2\), column \(1\) of \(A^{T}\), and indeed \((A^{T})_{21} = 2\).

**Example 2: Transposing a \(3 \times 2\) matrix.** Suppose

\[
B = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}.
\]

First note the dimensions: \(B\) has \(3\) rows and \(2\) columns, so \(B^{T}\) will have \(2\) rows and \(3\) columns. Next write each row of \(B\) as a column of \(B^{T}\). The first row \((7, 8)\) becomes the first column:

\[
\begin{pmatrix} 7 \\ 8 \end{pmatrix}.
\]

The second row \((9, 10)\) becomes the second column:

\[
\begin{pmatrix} 9 \\ 10 \end{pmatrix}.
\]

The third row \((11, 12)\) becomes the third column:

\[
\begin{pmatrix} 11 \\ 12 \end{pmatrix}.
\]

Putting the columns side by side gives

\[
B^{T} = \begin{pmatrix} 7 & 9 & 11 \\ 8 & 10 & 12 \end{pmatrix}.
\]

Check the entry positions: the entry \(b_{31} = 11\) in row \(3\), column \(1\) of \(B\) moves to row \(1\), column \(3\) of \(B^{T}\), and indeed \((B^{T})_{13} = 11\). In both examples, the key steps are to note that the transpose swaps the number of rows and columns, turn each row of the original matrix into the corresponding column of the transpose, and verify that each entry \(a_{ij}\) appears in position \((j, i)\) of the transpose.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
