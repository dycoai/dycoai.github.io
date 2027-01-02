+++
title = "Matrix Vectorization"
description = ""
date = 2027-01-02T08:30:35-08:00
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
subjects = ["linear-algebra","numerical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand matrix vectorization as the process of converting a matrix into a single column vector by stacking the columns of the original matrix from left to right. Learn how to construct the vectorized form, denoted by \\(\operatorname{vec}(A)\\) for a matrix \\(A\\), by placing each column directly beneath the preceding column while preserving the order of the entries within each column. Recognize that vectorizing an \\(m\times n\\) matrix produces an \\(mn\times 1\\) column vector, where \\(m\\) is the number of rows and \\(n\\) is the number of columns of the original matrix. Use worked examples involving square and non-square matrices to practice vectorization, locating the new positions of individual matrix entries, and verifying that all original entries are preserved. Understand how matrix vectorization allows matrices to be represented as vectors for use in standard vector operations and mathematical formulas.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Matrix vectorization is the process of converting a matrix into a single column vector by stacking its columns one after another, so that every entry of the original matrix appears exactly once in the resulting vector while its arrangement changes from a rectangular grid into a single vertical list. The operation preserves all the matrix entries and their order within each column, and it is useful because it turns a matrix into an ordinary vector that can be handled by standard vector operations and formulas.

Its general form for an \(m \times n\) matrix \(A\) with columns \(\mathbf{a}_1, \mathbf{a}_2, \dots, \mathbf{a}_n\) is

\[
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix}
= \begin{pmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n \end{pmatrix}
\]

\[
\operatorname{vec}(A) = \begin{pmatrix} \mathbf{a}_1 \\ \mathbf{a}_2 \\ \vdots \\ \mathbf{a}_n \end{pmatrix}
\]

which is an \(mn \times 1\) column vector obtained by writing the first column of \(A\) at the top, then the second column directly below it, and continuing until all \(n\) columns have been stacked in order.

**Example 1: Vectorizing a \(2 \times 2\) matrix.** Consider

\[
A = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}
\]

First, identify the columns of \(A\):

\[
\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}, \qquad \mathbf{a}_2 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}
\]

Second, stack the first column at the top:

\[
\begin{pmatrix} 1 \\ 2 \end{pmatrix}
\]

Third, place the second column directly below it:

\[
\operatorname{vec}(A) = \begin{pmatrix} 1 \\ 2 \\ 3 \\ 4 \end{pmatrix}
\]

The result is a \(4 \times 1\) column vector containing all four entries of \(A\), with the first column's entries in positions \(1\) and \(2\) and the second column's entries in positions \(3\) and \(4\). Fourth, note that the entry in row \(1\), column \(2\) of \(A\), which is \(3\), now sits in position \(3\) of the vector, so the entries are rearranged but none are lost.

**Example 2: Vectorizing a \(3 \times 2\) matrix.** Consider

\[
B = \begin{pmatrix} 2 & -1 \\ 0 & 5 \\ 7 & 3 \end{pmatrix}
\]

First, identify the columns of \(B\):

\[
\mathbf{b}_1 = \begin{pmatrix} 2 \\ 0 \\ 7 \end{pmatrix}, \qquad \mathbf{b}_2 = \begin{pmatrix} -1 \\ 5 \\ 3 \end{pmatrix}
\]

Second, stack the first column at the top:

\[
\begin{pmatrix} 2 \\ 0 \\ 7 \end{pmatrix}
\]

Third, place the second column directly below it:

\[
\operatorname{vec}(B) = \begin{pmatrix} 2 \\ 0 \\ 7 \\ -1 \\ 5 \\ 3 \end{pmatrix}
\]

The result is a \(6 \times 1\) column vector, since \(B\) has \(3\) rows and \(2\) columns and \(3 \times 2 = 6\) entries in total. Fourth, check the placement: the first column's entries occupy positions \(1\), \(2\), and \(3\), and the second column's entries occupy positions \(4\), \(5\), and \(6\), so the entry \(-1\) from row \(1\), column \(2\) lands in position \(4\). Both examples show the same pattern: read the matrix column by column from left to right, write each column as a vertical list, and place each new column directly beneath the previous one, producing a single column vector whose length equals the total number of matrix entries.
[/detailed-explanation]












[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
