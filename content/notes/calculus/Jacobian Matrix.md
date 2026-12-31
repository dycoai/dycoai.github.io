+++
title = "Jacobian Matrix"
description = ""
date = 2026-12-31T08:57:05-08:00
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
subjects = ["calculus","linear-algebra","mathematical-analysis","optimization","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the Jacobian \\(J\_{\mathbf{F}}\\) as a matrix of first-order partial derivatives that describes how the outputs of a vector-valued function change with its inputs. Learn how to construct an \\(m\times n\\) Jacobian matrix for a function \\(\mathbf{F}:\mathbb{R}^n\to\mathbb{R}^m\\), where \\(m\\) is the number of output components, \\(n\\) is the number of input variables, and each entry \\(\partial F_i/\partial x_j\\) represents the rate of change of output \\(F_i\\) with respect to input \\(x_j\\). Use worked examples to practice constructing and evaluating Jacobian matrices, approximating output changes from small input changes, and interpreting the absolute value of the determinant of a square Jacobian as the local area or volume scaling factor.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The Jacobian of a differentiable vector-valued function is the matrix of all its first-order partial derivatives, collecting the derivatives of every component function with respect to every input variable. For a function \(\mathbf{F}: \mathbb{R}^n \to \mathbb{R}^m\) with component functions \(F_1, F_2, \dots, F_m\) of variables \(x_1, x_2, \dots, x_n\), the Jacobian matrix has \(m\) rows—one per component function—and \(n\) columns—one per input variable—and its entry in row \(i\), column \(j\) is the partial derivative of the \(i\)-th component with respect to the \(j\)-th variable:

\[
J_{\mathbf{F}} = \begin{pmatrix}
\dfrac{\partial F_1}{\partial x_1} & \dfrac{\partial F_1}{\partial x_2} & \cdots & \dfrac{\partial F_1}{\partial x_n} \\[8pt]
\dfrac{\partial F_2}{\partial x_1} & \dfrac{\partial F_2}{\partial x_2} & \cdots & \dfrac{\partial F_2}{\partial x_n} \\[8pt]
\vdots & \vdots & \ddots & \vdots \\[8pt]
\dfrac{\partial F_m}{\partial x_1} & \dfrac{\partial F_m}{\partial x_2} & \cdots & \dfrac{\partial F_m}{\partial x_n}
\end{pmatrix}
\]

The Jacobian is the matrix representation of the derivative of \(\mathbf{F}\): at a point, it is the linear map that best approximates the change in \(\mathbf{F}\) for a small change in the input, acting on a displacement vector by matrix multiplication to produce the corresponding first-order change in the output. When \(m = n\), the Jacobian is square, and the absolute value of its determinant measures how the function stretches or shrinks volumes locally.

**Example 1: The Jacobian of a function from \(\mathbb{R}^2\) to \(\mathbb{R}^2\).** Consider

\[
\mathbf{F}(x, y) = (x^2 + y, \; xy)
\]

First, identify the component functions \(F_1(x, y) = x^2 + y\) and \(F_2(x, y) = xy\), so the Jacobian will have two rows and two columns. Second, compute the partial derivatives of the first component:

\[
\frac{\partial F_1}{\partial x} = 2x, \qquad \frac{\partial F_1}{\partial y} = 1
\]

Third, compute the partial derivatives of the second component:

\[
\frac{\partial F_2}{\partial x} = y, \qquad \frac{\partial F_2}{\partial y} = x
\]

Fourth, assemble the Jacobian matrix with the first component in the top row and the second component in the bottom row:

\[
J_{\mathbf{F}}(x, y) = \begin{pmatrix} 2x & 1 \\ y & x \end{pmatrix}
\]

Fifth, evaluate at a point, say \((1, 2)\):

\[
J_{\mathbf{F}}(1, 2) = \begin{pmatrix} 2(1) & 1 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}
\]

Sixth, interpret the result. The determinant at \((1, 2)\) is

\[
\det J_{\mathbf{F}}(1, 2) = (2)(1) - (1)(2) = 0
\]

which shows that the linear approximation collapses area near \((1, 2)\), and the two rows being identical means the two output components change at the same rate there. A small displacement \((dx, dy)\) produces the approximate output change given by the matrix product

\[
\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} dx \\ dy \end{pmatrix} = \begin{pmatrix} 2\,dx + dy \\ 2\,dx + dy \end{pmatrix}
\]

so both components change by the same first-order amount.

**Example 2: The Jacobian of a function from \(\mathbb{R}^2\) to \(\mathbb{R}^3\).** Consider

\[
\mathbf{G}(x, y) = (x + y, \; x^2, \; y^3)
\]

First, identify the three component functions \(G_1 = x + y\), \(G_2 = x^2\), and \(G_3 = y^3\), so the Jacobian will have three rows and two columns. Second, compute the partial derivatives of the first component:

\[
\frac{\partial G_1}{\partial x} = 1, \qquad \frac{\partial G_1}{\partial y} = 1
\]

Third, compute the partial derivatives of the second component:

\[
\frac{\partial G_2}{\partial x} = 2x, \qquad \frac{\partial G_2}{\partial y} = 0
\]

Fourth, compute the partial derivatives of the third component:

\[
\frac{\partial G_3}{\partial x} = 0, \qquad \frac{\partial G_3}{\partial y} = 3y^2
\]

Fifth, assemble the Jacobian matrix:

\[
J_{\mathbf{G}}(x, y) = \begin{pmatrix} 1 & 1 \\ 2x & 0 \\ 0 & 3y^2 \end{pmatrix}
\]

Sixth, evaluate at a point, say \((1, 2)\):

\[
J_{\mathbf{G}}(1, 2) = \begin{pmatrix} 1 & 1 \\ 2 & 0 \\ 0 & 12 \end{pmatrix}
\]

Seventh, interpret the result. The matrix has three rows and two columns, matching three output components and two input variables, and a small displacement \((dx, dy)\) produces the approximate output change

\[
\begin{pmatrix} 1 & 1 \\ 2 & 0 \\ 0 & 12 \end{pmatrix} \begin{pmatrix} dx \\ dy \end{pmatrix} = \begin{pmatrix} dx + dy \\ 2\,dx \\ 12\,dy \end{pmatrix}
\]

so the first component changes by \(dx + dy\), the second by \(2\,dx\), and the third by \(12\,dy\). Because the matrix is not square, it has no determinant, and the function maps the plane into three-dimensional space rather than mapping the plane to itself.

These examples show how Jacobian matrices are built and read. The rows correspond to the output components and the columns to the input variables, so an \(m\)-component function of \(n\) variables produces an \(m \times n\) matrix, and each entry is a partial derivative computed by differentiating one component with respect to one variable while holding the others fixed. The Jacobian is evaluated at a point by substituting the coordinates into every entry, producing a numerical matrix that acts on displacement vectors by multiplication and gives the first-order change in the output. The determinant is defined only for square Jacobians, where its absolute value measures the local volume scaling, and a zero determinant signals that the linear approximation collapses some direction. Finally, the Jacobian generalizes the ordinary derivative to vector-valued functions and to functions of several variables, reducing to a row vector when \(m = 1\) and to a column vector when \(n = 1\), and it is the basic object behind the multivariable chain rule, implicit function theorems, and change-of-variables formulas.
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
