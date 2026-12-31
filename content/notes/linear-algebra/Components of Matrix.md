+++
title = "Components of Matrix"
description = ""
date = 2026-12-31T07:44:05+08:00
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
variation = "representation"
subjects = ["linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the components of a matrix, also called entries or elements, as the individual numbers arranged in horizontal rows and vertical columns. Learn how to identify the dimensions of an \\(m\times n\\) matrix, where \\(m\\) is the number of rows and \\(n\\) is the number of columns, and locate each entry \\(a\_{ij}\\) using its row index \\(i\\) and column index \\(j\\). Use worked examples to practice reading matrix entries, determining valid index pairs, and distinguishing between square and non-square matrices. Recognize that the order of the row and column indices determines the position of each entry and that diagonal entries are those whose row and column indices are equal.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The components of a matrix are its individual numbers, conventionally called its entries or elements, and each entry is identified by two indices: a row index and a column index. For a matrix \(A\), the entry in row \(i\) and column \(j\) is written \(a_{ij}\), where \(i\) tells which horizontal row the entry lies in and \(j\) tells which vertical column it lies in. A matrix with \(m\) rows and \(n\) columns is an \(m \times n\) matrix, and its entries are arranged in a rectangular array

\[
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix}
\]

so the first index always counts down the rows and the second index always counts across the columns, and the pair \((i, j)\) identifies exactly one entry.

**Example 1: Reading entries and indices from a \(2 \times 3\) matrix.** Consider

\[
A = \begin{pmatrix} 4 & -1 & 7 \\ 0 & 5 & 2 \end{pmatrix}
\]

First, determine the dimensions by counting rows and columns. There are \(2\) rows and \(3\) columns, so \(A\) is a \(2 \times 3\) matrix. Second, identify the entry \(a_{11}\) by locating row \(1\) and column \(1\):

\[
a_{11} = 4
\]

Third, identify \(a_{12}\) by staying in row \(1\) and moving to column \(2\):

\[
a_{12} = -1
\]

Fourth, identify \(a_{23}\) by locating row \(2\) and column \(3\):

\[
a_{23} = 2
\]

Fifth, identify \(a_{21}\) by locating row \(2\) and column \(1\):

\[
a_{21} = 0
\]

The first index stayed fixed within each row and the second index moved across the columns, which confirms how the indices address each entry. Note also that \(a_{13} = 7\) is a valid entry, while \(a_{31}\) does not exist because the matrix has only \(2\) rows.

**Example 2: A \(3 \times 3\) matrix and the meaning of the dimension pair.** Consider

\[
B = \begin{pmatrix} 2 & 0 & 1 \\ -3 & 4 & 5 \\ 6 & 7 & -8 \end{pmatrix}
\]

First, count the rows and columns: \(3\) rows and \(3\) columns, so \(B\) is a \(3 \times 3\) matrix, often called a square matrix because the two dimensions are equal. Second, identify the entry \(b_{22}\) at row \(2\), column \(2\):

\[
b_{22} = 4
\]

Third, identify \(b_{13}\) at row \(1\), column \(3\):

\[
b_{13} = 1
\]

Fourth, identify \(b_{31}\) at row \(3\), column \(1\):

\[
b_{31} = 6
\]

Fifth, observe that \(b_{13}\) and \(b_{31}\) are both entries but generally different numbers, since the row index and column index have exchanged roles; the indices are ordered, and \((1, 3)\) and \((3, 1)\) name different positions. Sixth, note the diagonal entries \(b_{11} = 2\), \(b_{22} = 4\), and \(b_{33} = -8\), where the row index equals the column index.

These examples show how matrix entries and indices work. The row index \(i\) ranges from \(1\) to \(m\) and the column index \(j\) ranges from \(1\) to \(n\), so an \(m \times n\) matrix has exactly \(mn\) entries, and the dimension pair is always written rows first and columns second. The order of the indices matters: \(a_{ij}\) and \(a_{ji}\) are generally different entries, and one may exist while the other does not if the matrix is not square. Entries can be any numbers—positive, negative, zero, fractions, or expressions—and the notation \(a_{ij}\) refers to a position in the array rather than a product of \(a\), \(i\), and \(j\). Finally, the diagonal entries \(a_{ii}\) are those whose row and column indices are equal, and the dimensions determine which index pairs are valid, so checking the row and column counts first prevents referring to entries that do not exist.
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
