+++
title = "Finite-Dimensional Real Vector Space"
description = ""
date = 2027-01-01T12:37:16-08:00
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
subjects = ["linear-algebra","abstract-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand a finite-dimensional real vector space as a vector space equipped with vector addition and scalar multiplication by real numbers that has a finite basis. Learn how to identify a basis by checking linear independence, meaning that only a linear combination with all zero coefficients produces the zero vector, and spanning, meaning that every vector in the vector space can be expressed as a linear combination of the basis vectors. Recognize that every vector has a unique representation in terms of a chosen basis and that the dimension of the vector space equals the number of vectors in any basis. Use worked examples involving coordinate vectors and polynomials with real coefficients to practice verifying basis conditions and determining the dimension of a vector space. Understand that a vector space can have different bases, but all its bases contain the same number of vectors.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A finite-dimensional real vector space is a vector space \(V\) over the field \(\mathbb{R}\) of real numbers that has a finite basis, so the structure is written

\[
(V, +, \cdot, \mathbb{R})
\]

where \(V\) is the set of vectors, \(+\) is vector addition, and \(\cdot\) is scalar multiplication by real numbers. The space is finite-dimensional precisely when there exists a finite set of vectors \(B = \{v_1, v_2, \dots, v_n\}\) that is linearly independent and spans \(V\), meaning every vector in \(V\) can be written as a linear combination

\[
v = c_1v_1 + c_2v_2 + \dots + c_nv_n
\]

with real coefficients \(c_1, \dots, c_n\), and the representation is unique. The number of vectors in any basis is the same and is called the dimension of \(V\), written \(\dim V = n\), so a finite-dimensional real vector space is one whose dimension is a finite nonnegative integer.

**Example 1: The space \(\mathbb{R}^2\) and its standard basis.** Consider \(V = \mathbb{R}^2\) with the usual componentwise addition and real scalar multiplication. First, identify a candidate basis, the standard basis

\[
B = \{e_1, e_2\} = \{(1, 0), (0, 1)\}
\]

Second, check linear independence by solving

\[
c_1(1, 0) + c_2(0, 1) = (0, 0)
\]

which gives the system

\[
c_1 = 0, \qquad c_2 = 0
\]

so the only combination producing the zero vector is the trivial one, and the set is linearly independent. Third, check spanning by writing an arbitrary vector \((x, y)\) as a combination:

\[
(x, y) = x(1, 0) + y(0, 1)
\]

which shows every vector in \(\mathbb{R}^2\) is a combination of \(e_1\) and \(e_2\). Fourth, since the set is independent and spans, it is a basis, and the dimension is the number of basis vectors:

\[
\dim \mathbb{R}^2 = 2
\]

Fifth, note that the basis is not unique—for instance \(\{(1, 1), (1, -1)\}\) is also a basis—but every basis of \(\mathbb{R}^2\) has exactly two vectors, so the dimension is well defined.

**Example 2: The space of polynomials of degree at most \(2\).** Consider \(V = P_2\), the set of polynomials of degree at most \(2\) with real coefficients, written as

\[
p(x) = a_0 + a_1x + a_2x^2
\]

with addition and scalar multiplication defined coefficient by coefficient. First, identify a candidate basis:

\[
B = \{1, x, x^2\}
\]

Second, check linear independence by setting a combination equal to the zero polynomial:

\[
c_0 \cdot 1 + c_1 x + c_2 x^2 = 0
\]

A polynomial is the zero polynomial only when all its coefficients are zero, so

\[
c_0 = 0, \qquad c_1 = 0, \qquad c_2 = 0
\]

which shows the set is linearly independent. Third, check spanning by observing that any \(p(x) = a_0 + a_1x + a_2x^2\) is already written as

\[
p(x) = a_0 \cdot 1 + a_1 \cdot x + a_2 \cdot x^2
\]

so every vector in \(P_2\) is a combination of the three basis elements. Fourth, conclude that \(B\) is a basis and the dimension is

\[
\dim P_2 = 3
\]

Fifth, note that a different basis could be chosen, such as \(\{1, x - 1, (x - 1)^2\}\), but any basis of \(P_2\) has exactly three vectors, so the dimension remains \(3\).
[/detailed-explanation]











[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
