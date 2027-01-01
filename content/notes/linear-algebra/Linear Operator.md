+++
title = "Linear Operator"
description = ""
date = 2027-01-01T14:06:34-08:00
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
subjects = ["linear-algebra","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand a linear operator as a linear map from a vector space to itself, meaning that every input vector and its corresponding output vector belong to the same vector space. Learn how to verify that a function is a linear operator by checking whether it preserves vector addition and scalar multiplication and whether every output remains within the original vector space. Use worked examples involving coordinate vectors and polynomial differentiation to practice verifying these conditions, calculating output vectors, and applying a linear operator repeatedly to its own outputs. Recognize that every linear operator maps the zero vector to itself and preserves linear combinations with their original coefficients. Understand how the shared input and output space distinguishes a linear operator from a general linear map and makes linear operators fundamental to the study of eigenvalues, eigenvectors, and diagonalization.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A linear operator on a vector space \(V\) is a linear map from \(V\) to itself, written \(T: V \to V\), so it takes each vector in \(V\) and returns another vector in the same space while preserving addition and scalar multiplication:

\[
T(u + v) = T(u) + T(v)
\]

\[
T(cu) = cT(u)
\]

for all vectors \(u, v \in V\) and all scalars \(c\). The first condition says that adding two inputs and then applying \(T\) gives the same result as applying \(T\) to each input separately and adding the outputs; the second says that scaling an input and then applying \(T\) gives the same result as applying \(T\) first and then scaling the output. Because the domain and codomain are the same space, a linear operator can be applied repeatedly, composed with itself, and compared with the identity operator, which is why operators are the setting for eigenvalues, eigenvectors, and diagonalization.

**Example 1: A linear operator on \(\mathbb{R}^2\).** Let \(T: \mathbb{R}^2 \to \mathbb{R}^2\) be defined by

\[
T(x, y) = (3x - y, \; x + 2y)
\]

First, check that \(T\) preserves addition. Take two inputs \(u = (x_1, y_1)\) and \(v = (x_2, y_2)\), add them first, and then apply \(T\):

\[
T(u + v) = T(x_1 + x_2, \; y_1 + y_2) = (3(x_1 + x_2) - (y_1 + y_2), \; (x_1 + x_2) + 2(y_1 + y_2))
\]

Rearranging gives

\[
(3x_1 - y_1 + 3x_2 - y_2, \; x_1 + 2y_1 + x_2 + 2y_2)
\]

Now apply \(T\) to each input separately and add the outputs:

\[
T(u) + T(v) = (3x_1 - y_1, \; x_1 + 2y_1) + (3x_2 - y_2, \; x_2 + 2y_2)
\]

which is the same pair, so \(T\) respects addition. Second, check that \(T\) preserves scalar multiplication. Take an input \(u = (x_1, y_1)\) and a scalar \(c\), scale first, and apply \(T\):

\[
T(cu) = T(cx_1, cy_1) = (3cx_1 - cy_1, \; cx_1 + 2cy_1)
\]

Now apply \(T\) first and scale the output:

\[
cT(u) = c(3x_1 - y_1, \; x_1 + 2y_1) = (3cx_1 - cy_1, \; cx_1 + 2cy_1)
\]

so the two sides match and \(T\) respects scalar multiplication. Third, evaluate at a concrete input, say \(u = (1, 2)\):

\[
T(1, 2) = (3(1) - 2, \; 1 + 2(2)) = (1, 5)
\]

Fourth, apply \(T\) again to the output to see that repeated application stays in the same space:

\[
T(T(1, 2)) = T(1, 5) = (3(1) - 5, \; 1 + 2(5)) = (-2, 11)
\]

Fifth, verify that \(T\) sends the zero vector to the zero vector:

\[
T(0, 0) = (3(0) - 0, \; 0 + 2(0)) = (0, 0)
\]

**Example 2: A linear operator on the polynomials \(P_2\).** Let \(V = P_2\) be the space of polynomials of degree at most \(2\), and define the differentiation operator \(D: P_2 \to P_2\) by

\[
D(p(t)) = p'(t)
\]

First, check that \(D\) preserves addition. Take two polynomials \(p(t)\) and \(q(t)\), add them first, and differentiate the sum:

\[
D(p + q) = (p + q)'(t) = p'(t) + q'(t)
\]

Now apply \(D\) to each polynomial separately and add the results:

\[
D(p) + D(q) = p'(t) + q'(t)
\]

so the two sides match, because the derivative of a sum is the sum of the derivatives. Second, check scalar multiplication. For a scalar \(c\) and a polynomial \(p(t)\), scale first and differentiate:

\[
D(cp) = (cp)'(t) = c\,p'(t)
\]

Now differentiate first and scale:

\[
cD(p) = c\,p'(t)
\]

so the two sides match, because a constant multiple passes through the derivative. Third, evaluate on a concrete polynomial, say \(p(t) = 4t^2 - 3t + 5\):

\[
D(4t^2 - 3t + 5) = 8t - 3
\]

which is again a polynomial of degree at most \(2\), so the output stays in \(P_2\). Fourth, check the zero vector, the zero polynomial:

\[
D(0) = 0
\]

as required. Fifth, note that \(D\) is a linear operator on \(P_2\) because differentiating a nonconstant polynomial lowers its degree, while differentiating a constant polynomial gives the zero polynomial, so every output remains in \(P_2\).

In short, a linear operator is a linear map from a vector space to itself, so it preserves addition and scalar multiplication and keeps every output inside the same space.
[/detailed-explanation]











[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
