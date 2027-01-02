+++
title = "Chain Rule in Matrix Calculus"
description = ""
date = 2027-01-02T14:03:28-08:00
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
variation = "theorem"
subjects = ["calculus","linear-algebra","neural-network","optimization"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the chain rule in matrix calculus as a method for differentiating composite functions involving vectors by combining the derivatives of intermediate functions through matrix multiplication. Identify the original input vector \\(x\\), the intermediate vector \\(u=g(x)\\), and the final output vector \\(y=f(u)\\), where \\(g\\) is the inner function and \\(f\\) is the outer function. Learn how to construct the Jacobian matrix of each function by calculating the partial derivatives of each output component with respect to each input component. Calculate the Jacobian of the composite function by multiplying the Jacobian of the outer function evaluated at the intermediate vector by the Jacobian of the inner function evaluated at the original input vector, preserving this multiplication order. Use worked examples involving linear transformations and nonlinear vector-valued functions to practice constructing, evaluating, and multiplying Jacobian matrices. Understand how the resulting Jacobian describes the sensitivity of each final output component to small changes in each original input component while holding the other input components constant.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The chain rule in matrix calculus is a differentiation rule used to calculate the derivative of a composite function involving vectors or matrices. It combines the derivatives of intermediate functions through matrix multiplication to determine how changes in the input affect the final output. In simple terms, if a calculation is done in stages—input goes into one function, whose output goes into another—the chain rule says the overall sensitivity is the product of the sensitivities of each stage, applied in the correct order.

In its general form, suppose we have a composition of two functions: first \(u=g(x)\), then \(y=f(u)\), so the overall function is \(y=f(g(x))\). The chain rule states that the derivative of the composite function is the product of the derivatives of the outer and inner functions:

\[
\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}.
\]

Here \(x\) is the input, \(u=g(x)\) is the intermediate quantity, \(y=f(u)\) is the final output, \(dy/du\) is the derivative of the outer function with respect to the intermediate variable, and \(du/dx\) is the derivative of the inner function with respect to the input. The key point is that the intermediate variable \(u\) links the two derivative expressions, so multiplying them gives the derivative of the final output with respect to the original input.

In Jacobian notation, when the input \(x\) is a vector and the output \(y\) is a vector, the derivatives become matrices of partial derivatives called Jacobians. For a composition \(y=f(g(x))\), the chain rule becomes

\[
J_{y}(x)=J_{f}(g(x))\cdot J_{g}(x),
\]

where \(J_{y}(x)\) is the Jacobian matrix of the overall composite function (how each output component changes with each input component), \(J_{f}(g(x))\) is the Jacobian of the outer function evaluated at the intermediate point \(g(x)\), and \(J_{g}(x)\) is the Jacobian of the inner function at \(x\). Each Jacobian is a matrix whose entry in row \(i\) and column \(j\) is the partial derivative of output \(i\) with respect to input \(j\). The multiplication is ordinary matrix multiplication, and the order matters: the outer function's Jacobian goes on the left and the inner function's Jacobian goes on the right.

**Example 1: Composition of two linear transformations.** Consider two linear transformations on vectors in \(\mathbb{R}^2\). Let the first be \(g(x)=Ax\) with

\[
A=\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix},
\]

and the second be \(f(u)=Bu\) with

\[
B=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}.
\]

The composite function is \(y=f(g(x))=B(Ax)=(BA)x\).

**Step 1.** Recall that the Jacobian of a linear transformation \(Mx\) is simply the matrix \(M\), because each output component is a fixed linear combination of the inputs. So \(J_{g}(x)=A\) and \(J_{f}(u)=B\).

**Step 2.** Apply the chain rule in Jacobian notation:

\[
J_{y}(x)=J_{f}(g(x))\cdot J_{g}(x)=B\cdot A.
\]

**Step 3.** Compute the matrix product:

\[
BA=\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}=\begin{pmatrix} 2(1)+0(0) & 2(2)+0(1) \\ 1(1)+3(0) & 1(2)+3(1) \end{pmatrix}=\begin{pmatrix} 2 & 4 \\ 1 & 5 \end{pmatrix}.
\]

**Step 4.** Interpret. The overall transformation is \(y=(BA)x\), and its Jacobian is the matrix \(BA\). For example, with input \(x=(1,0)\), the intermediate value is \(g(x)=(1,0)\), and the final output is \(y=B(1,0)=(2,1)\). The Jacobian entry in row 1, column 1 is \(2\), meaning that an increase in the first input produces an increase in the first output equal to twice the input change, with the second input held fixed. For example, if \(x_1\) increases by \(0.01\), then \(y_1\) increases by exactly \(0.02\).

**Example 2: Composition of two vector functions.** Consider an input vector \(x=(x_1,x_2)\), an intermediate vector \(u=g(x)\) with

\[
u_1=x_1+x_2, \qquad u_2=x_1x_2,
\]

and a final output \(y=f(u)\) with

\[
y_1=u_1^2, \qquad y_2=u_1+u_2.
\]

We compute the Jacobian of the composite function \(y=f(g(x))\) at the point \(x=(1,2)\).

**Step 1.** Compute the Jacobian of the inner function \(g\). The partial derivatives are

\[
\frac{\partial u_1}{\partial x_1}=1,\quad \frac{\partial u_1}{\partial x_2}=1,\quad \frac{\partial u_2}{\partial x_1}=x_2,\quad \frac{\partial u_2}{\partial x_2}=x_1,
\]

so

\[
J_{g}(x)=\begin{pmatrix} 1 & 1 \\ x_2 & x_1 \end{pmatrix}.
\]

At \(x=(1,2)\),

\[
J_{g}(1,2)=\begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}.
\]

**Step 2.** Evaluate the intermediate vector at \(x=(1,2)\):

\[
u_1=1+2=3, \qquad u_2=(1)(2)=2.
\]

**Step 3.** Compute the Jacobian of the outer function \(f\) at \(u=(3,2)\). The partial derivatives are

\[
\frac{\partial y_1}{\partial u_1}=2u_1,\quad \frac{\partial y_1}{\partial u_2}=0,\quad \frac{\partial y_2}{\partial u_1}=1,\quad \frac{\partial y_2}{\partial u_2}=1,
\]

so

\[
J_{f}(u)=\begin{pmatrix} 2u_1 & 0 \\ 1 & 1 \end{pmatrix}.
\]

At \(u=(3,2)\),

\[
J_{f}(3,2)=\begin{pmatrix} 6 & 0 \\ 1 & 1 \end{pmatrix}.
\]

**Step 4.** Apply the chain rule in Jacobian notation:

\[
J_y(1,2)=J_f(g(1,2))\cdot J_g(1,2)=\begin{pmatrix} 6 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}.
\]

**Step 5.** Compute the product:

\[
J_{y}(1,2)=\begin{pmatrix} 6(1)+0(2) & 6(1)+0(1) \\ 1(1)+1(2) & 1(1)+1(1) \end{pmatrix}=\begin{pmatrix} 6 & 6 \\ 3 & 2 \end{pmatrix}.
\]

**Step 6.** Interpret. The matrix \(J_{y}(1,2)\) tells how the final output \(y\) responds to small changes in the input \(x\) near \((1,2)\). For instance, the entry in row 1, column 2 is \(6\), meaning that a small increase in \(x_2\) increases \(y_1\) by about \(6\) times that change. The chain rule produced this by multiplying the outer sensitivity \(J_{f}\) by the inner sensitivity \(J_{g}\), showing how the two stages combine through matrix multiplication.
[/detailed-explanation]








[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
