+++
title = "Cramer's Rule"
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
variation = "formula"
subjects = ["linear-algebra","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand Cramer's rule as a method for solving a system of linear equations with an equal number of equations and unknowns using determinants. Learn how to construct the coefficient matrix \\(A\\) from the coefficients of the unknowns and the constant vector \\(\mathbf{b}\\) from the right-hand sides of the equations. Calculate the determinant of the coefficient matrix and confirm that it is nonzero, ensuring that the system has a unique solution. Use worked examples to practice finding each unknown by replacing its corresponding column in the coefficient matrix with the constant vector, calculating the determinant of the modified matrix, and dividing it by the determinant of the original coefficient matrix. Learn how to verify the solution by substituting the calculated values into the original equations, and recognize the conditions and limitations of applying Cramer's rule.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
Cramer's rule solves a system of \(n\) linear equations in \(n\) unknowns by expressing each unknown as a ratio of two determinants, and it applies when the coefficient matrix is square and nonsingular—that is, when its determinant is nonzero. For the system

\[
A\mathbf{x} = \mathbf{b}
\]

with \(A\) an \(n \times n\) coefficient matrix and \(D = \det(A) \neq 0\), the value of the \(i\)-th unknown is

\[
x_i = \frac{D_i}{D}
\]

where \(D_i\) is the determinant of the matrix obtained from \(A\) by replacing its \(i\)-th column with the constant vector \(\mathbf{b}\). Once \(D\) has been calculated, each unknown can be determined by computing the corresponding determinant \(D_i\) and dividing it by \(D\), without using row reduction.

**Example 1: A \(2 \times 2\) system.** Solve the system

\[
2x + 3y = 8
\]

\[
x - 2y = -3
\]

First, write the coefficient matrix and the constant vector:

\[
A = \begin{pmatrix} 2 & 3 \\ 1 & -2 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 8 \\ -3 \end{pmatrix}
\]

Second, compute the determinant of \(A\):

\[
D = \det \begin{pmatrix} 2 & 3 \\ 1 & -2 \end{pmatrix} = (2)(-2) - (3)(1) = -4 - 3 = -7
\]

Since \(D \neq 0\), Cramer's rule applies. Third, form the matrix for \(x\) by replacing the first column of \(A\) with \(\mathbf{b}\):

\[
A_x = \begin{pmatrix} 8 & 3 \\ -3 & -2 \end{pmatrix}
\]

Fourth, compute its determinant:

\[
D_x = \det \begin{pmatrix} 8 & 3 \\ -3 & -2 \end{pmatrix} = (8)(-2) - (3)(-3) = -16 + 9 = -7
\]

Fifth, solve for \(x\):

\[
x = \frac{D_x}{D} = \frac{-7}{-7} = 1
\]

Sixth, form the matrix for \(y\) by replacing the second column of \(A\) with \(\mathbf{b}\):

\[
A_y = \begin{pmatrix} 2 & 8 \\ 1 & -3 \end{pmatrix}
\]

Seventh, compute its determinant:

\[
D_y = \det \begin{pmatrix} 2 & 8 \\ 1 & -3 \end{pmatrix} = (2)(-3) - (8)(1) = -6 - 8 = -14
\]

Eighth, solve for \(y\):

\[
y = \frac{D_y}{D} = \frac{-14}{-7} = 2
\]

Ninth, check the solution \((x, y) = (1, 2)\) in the original equations: \(2(1) + 3(2) = 8\) and \(1 - 2(2) = -3\), so both equations hold.

**Example 2: A \(3 \times 3\) system.** Solve the system

\[
x + 2y + z = 6
\]

\[
2x + y - z = 1
\]

\[
x - y + 2z = 5
\]

First, write the coefficient matrix and the constant vector:

\[
A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 1 & -1 \\ 1 & -1 & 2 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 6 \\ 1 \\ 5 \end{pmatrix}
\]

Second, compute \(D = \det(A)\) by expanding along the first row:

\[
D = 1 \det \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} - 2 \det \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} + 1 \det \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}
\]

Third, evaluate the three \(2 \times 2\) determinants:

\[
\det \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} = 2 - 1 = 1
\]

\[
\det \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} = 4 + 1 = 5
\]

\[
\det \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix} = -2 - 1 = -3
\]

so

\[
D = 1(1) - 2(5) + 1(-3) = 1 - 10 - 3 = -12
\]

Since \(D \neq 0\), Cramer's rule applies. Fourth, form \(A_x\) by replacing the first column with \(\mathbf{b}\) and compute its determinant:

\[
A_x = \begin{pmatrix} 6 & 2 & 1 \\ 1 & 1 & -1 \\ 5 & -1 & 2 \end{pmatrix}
\]

\[
D_x = 6 \det \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} - 2 \det \begin{pmatrix} 1 & -1 \\ 5 & 2 \end{pmatrix} + 1 \det \begin{pmatrix} 1 & 1 \\ 5 & -1 \end{pmatrix}
\]

\[
D_x = 6(2 - 1) - 2(2 + 5) + 1(-1 - 5) = 6(1) - 2(7) - 6 = 6 - 14 - 6 = -14
\]

Fifth, solve for \(x\):

\[
x = \frac{D_x}{D} = \frac{-14}{-12} = \frac{7}{6}
\]

Sixth, form \(A_y\) by replacing the second column with \(\mathbf{b}\) and compute its determinant:

\[
A_y = \begin{pmatrix} 1 & 6 & 1 \\ 2 & 1 & -1 \\ 1 & 5 & 2 \end{pmatrix}
\]

\[
D_y = 1 \det \begin{pmatrix} 1 & -1 \\ 5 & 2 \end{pmatrix} - 6 \det \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} + 1 \det \begin{pmatrix} 2 & 1 \\ 1 & 5 \end{pmatrix}
\]

\[
D_y = 1(2 + 5) - 6(4 + 1) + 1(10 - 1) = 7 - 30 + 9 = -14
\]

Seventh, solve for \(y\):

\[
y = \frac{D_y}{D} = \frac{-14}{-12} = \frac{7}{6}
\]

Eighth, form \(A_z\) by replacing the third column with \(\mathbf{b}\) and compute its determinant:

\[
A_z = \begin{pmatrix} 1 & 2 & 6 \\ 2 & 1 & 1 \\ 1 & -1 & 5 \end{pmatrix}
\]

\[
D_z = 1 \det \begin{pmatrix} 1 & 1 \\ -1 & 5 \end{pmatrix} - 2 \det \begin{pmatrix} 2 & 1 \\ 1 & 5 \end{pmatrix} + 6 \det \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}
\]

\[
D_z = 1(5 + 1) - 2(10 - 1) + 6(-2 - 1) = 6 - 18 - 18 = -30
\]

Ninth, solve for \(z\):

\[
z = \frac{D_z}{D} = \frac{-30}{-12} = \frac{5}{2}
\]

Tenth, check the solution \(\left(\frac{7}{6}, \frac{7}{6}, \frac{5}{2}\right)\) in the original equations. The first equation gives

\[
\frac{7}{6} + 2\left(\frac{7}{6}\right) + \frac{5}{2} = \frac{7}{6} + \frac{14}{6} + \frac{15}{6} = \frac{36}{6} = 6
\]

and the second gives

\[
2\left(\frac{7}{6}\right) + \frac{7}{6} - \frac{5}{2} = \frac{14}{6} + \frac{7}{6} - \frac{15}{6} = \frac{6}{6} = 1
\]

and the third gives

\[
\frac{7}{6} - \frac{7}{6} + 2\left(\frac{5}{2}\right) = 5
\]

so all three equations hold.

These examples show how Cramer's rule is applied. The first step is always to compute \(D = \det(A)\) and confirm it is nonzero, since a zero determinant means the system does not have a unique solution and the rule cannot be used. Each unknown then requires one additional determinant \(D_i\), formed by replacing the corresponding column of \(A\) with the constant vector \(\mathbf{b}\) while leaving the other columns unchanged, and the unknown equals \(D_i / D\). The rule is convenient for small systems and for problems where only one unknown is needed, since that unknown can be found from two determinants without solving for the others, but for larger systems the number of determinants grows and elimination methods become more efficient. Finally, the solution should be checked in the original equations, as in both examples, because a sign error in one determinant propagates directly into the corresponding unknown.
[/detailed-explanation]









[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
