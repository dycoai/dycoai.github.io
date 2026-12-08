+++
title = "Column Space, Row Space and Nulll Space"
description = ""
date = 2026-11-29T04:58:27+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["linear-algebra","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[task-instruction title="Task Instruction - DeepSeek"]
column space, row space and null space of a matrix with definition in each of three paragraphs. and followed with one example for each. make sure the varibales should be in prose while the longer expressions should be displayed in the centers of individual lines for longer mathematical expressions, for readers without much college linear algebra background, no analogy and contrastive sentence structure should be used.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
## Column Space

The column space of a matrix is the set of all possible linear combinations of its column vectors. When you multiply a matrix by a vector, the result is always a combination of the matrix's columns, so the column space tells you every output vector the matrix can produce. For a matrix with real number entries, the column space is a subspace of the space of all real column vectors with as many entries as the matrix has rows. To find the column space, you identify which columns are pivot columns after row reduction, and those pivot columns from the original matrix form a basis for the column space.

The column space of a matrix \( A \) is written as follows:

\[
\text{Col}(A) = \{ A\mathbf{x} \mid \mathbf{x} \in \mathbb{R}^n \}
\]

**Example.** Consider the matrix

\[
A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix}
\]

The second column is twice the first column, so the columns are linearly dependent. The pivot column is the first column, and a basis for the column space is the single vector

\[
\begin{bmatrix} 1 \\ 3 \end{bmatrix}
\]

The column space is therefore the set of all scalar multiples of this vector, which is a line through the origin in two-dimensional space.

## Row Space

The row space of a matrix is the set of all possible linear combinations of its row vectors. It is a subspace of the space of all real row vectors with as many entries as the matrix has columns. Row reduction does not change the row space, so you can perform Gaussian elimination on the matrix and the nonzero rows of the resulting row echelon form give a basis for the row space. The dimension of the row space equals the dimension of the column space, and this shared number is called the rank of the matrix.

The row space of a matrix \( A \) is written as follows:

\[
\text{Row}(A) = \{ \mathbf{y}^T A \mid \mathbf{y} \in \mathbb{R}^m \}
\]

**Example.** For the same matrix

\[
A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix}
\]

row reduction produces the row echelon form

\[
\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}
\]

The only nonzero row is the first row, so a basis for the row space is the single vector

\[
\begin{bmatrix} 1 & 2 \end{bmatrix}
\]

The row space is the set of all scalar multiples of this row vector, which is a line through the origin in two-dimensional space.

## Null Space

The null space of a matrix is the set of all vectors that the matrix sends to the zero vector. In other words, it contains every solution to the homogeneous equation formed by setting the matrix times a vector equal to zero. The null space is a subspace of the space of all real column vectors with as many entries as the matrix has columns. To find the null space, you solve the homogeneous system by row reducing the matrix and expressing the pivot variables in terms of the free variables.

The null space of a matrix \( A \) is written as follows:

\[
\text{Null}(A) = \{ \mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \mathbf{0} \}
\]

**Example.** For the matrix

\[
A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix}
\]

we solve the equation

\[
\begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}
\]

Row reduction gives the equation

\[
x_1 + 2x_2 = 0
\]

so the solution is

\[
x_1 = -2x_2
\]

with \( x_2 \) free. The null space consists of all vectors of the form

\[
\begin{bmatrix} -2x_2 \\ x_2 \end{bmatrix} = x_2 \begin{bmatrix} -2 \\ 1 \end{bmatrix}
\]

A basis for the null space is the single vector

\[
\begin{bmatrix} -2 \\ 1 \end{bmatrix}
\]

The null space is the set of all scalar multiples of this vector, which is a line through the origin in two-dimensional space.
[/llm-response]

[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
