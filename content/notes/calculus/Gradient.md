+++
title = "Gradient"
description = ""
date = 2026-12-31T08:58:31-08:00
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
subjects = ["calculus","linear-algebra","optimization","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand the gradient \\(\nabla f\\) of a function of several variables as a vector containing its first-order partial derivatives. Learn how to calculate the gradient of functions \\(f(x,y)\\) and \\(f(x,y,z)\\) by differentiating with respect to each variable \\(x\\), \\(y\\), and \\(z\\) while holding the others constant. Use worked examples to practice calculating and evaluating gradients at specific points, interpreting their direction as the direction of steepest increase and their magnitude as the maximum rate of increase. Recognize how gradients relate to level curves and level surfaces, and understand the meaning of a zero gradient.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The gradient of a differentiable scalar-valued function of several variables is the vector formed by collecting all of its first-order partial derivatives into one ordered list. For a function \(f(x, y)\) of two variables, the gradient is written

\[
\nabla f(x, y) = \left( \frac{\partial f}{\partial x}, \; \frac{\partial f}{\partial y} \right)
\]

and for a function \(f(x, y, z)\) of three variables it is

\[
\nabla f(x, y, z) = \left( \frac{\partial f}{\partial x}, \; \frac{\partial f}{\partial y}, \; \frac{\partial f}{\partial z} \right)
\]

where each component is a partial derivative, computed by differentiating with respect to one variable while treating the others as constants. The gradient is a vector, not a number, and when it is nonzero it points in the direction in which the function increases most rapidly, with its length giving the rate of increase in that direction; it is perpendicular to the level curves or level surfaces of the function at that point. When the gradient is the zero vector, it has no direction and all directional derivatives are zero.

**Example 1: The gradient of a two-variable polynomial.** Find the gradient of

\[
f(x, y) = x^2 y + 3xy^2 - 2x
\]

First, compute the partial derivative with respect to \(x\) by differentiating each term with \(y\) treated as a constant:

\[
\frac{\partial f}{\partial x} = 2xy + 3y^2 - 2
\]

Second, compute the partial derivative with respect to \(y\) by differentiating each term with \(x\) treated as a constant:

\[
\frac{\partial f}{\partial y} = x^2 + 6xy
\]

Third, assemble the gradient as the ordered pair of these partial derivatives:

\[
\nabla f(x, y) = \left( 2xy + 3y^2 - 2, \; x^2 + 6xy \right)
\]

Fourth, evaluate the gradient at a specific point to interpret it, say at \((1, 2)\):

\[
\nabla f(1, 2) = \left( 2(1)(2) + 3(4) - 2, \; 1^2 + 6(1)(2) \right)
\]

Fifth, simplify each component:

\[
\nabla f(1, 2) = (4 + 12 - 2, \; 1 + 12) = (14, 13)
\]

The vector \((14, 13)\) points in the direction of steepest increase of \(f\) from the point \((1, 2)\), and its length \(\sqrt{14^2 + 13^2} = \sqrt{365} \approx 19.1\) gives the rate of increase in that direction.

**Example 2: The gradient of a three-variable function.** Find the gradient of

\[
g(x, y, z) = x^2 + y^2 + z^2
\]

First, compute the partial derivative with respect to \(x\), treating \(y\) and \(z\) as constants:

\[
\frac{\partial g}{\partial x} = 2x
\]

Second, compute the partial derivative with respect to \(y\):

\[
\frac{\partial g}{\partial y} = 2y
\]

Third, compute the partial derivative with respect to \(z\):

\[
\frac{\partial g}{\partial z} = 2z
\]

Fourth, assemble the gradient as the ordered triple:

\[
\nabla g(x, y, z) = (2x, 2y, 2z)
\]

Fifth, evaluate at a point, say \((1, -2, 2)\):

\[
\nabla g(1, -2, 2) = (2(1), \; 2(-2), \; 2(2)) = (2, -4, 4)
\]

Sixth, interpret the result. The function \(g\) measures the squared distance from the origin, so its level surfaces are spheres centered at the origin, and the gradient \((2, -4, 4)\) points radially outward from the origin through the point \((1, -2, 2)\), perpendicular to the sphere at that point. Its length \(\sqrt{4 + 16 + 16} = \sqrt{36} = 6\) gives the rate of increase of \(g\) in that outward direction, and the gradient vanishes only at the origin, where the function has its minimum.

These examples show how gradients are computed and read. Each component is a partial derivative obtained by differentiating with respect to one variable while holding the others fixed, and the components are collected in the same order as the variables in the function's definition. The gradient is evaluated at a point by substituting the coordinates into each component, producing a vector rather than a scalar, and the geometric meaning follows from that vector: when the gradient is nonzero, it points toward the greatest increase, its length measures the steepest rate of increase, and it is perpendicular to the level curves or level surfaces through the point. When the gradient is zero, all directional derivatives are zero and there is no direction of steepest increase, as happens at the origin for \(g(x, y, z) = x^2 + y^2 + z^2\), where \(\nabla g(0, 0, 0) = (0, 0, 0)\). For a function such as squared distance, the gradient points radially away from the center at every nonzero point, which matches the geometry of its spherical level surfaces. Finally, the gradient is defined only where all the partial derivatives exist, and it is the basic object behind directional derivatives, linear approximation, and optimization in several variables.
[/detailed-explanation]















[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
