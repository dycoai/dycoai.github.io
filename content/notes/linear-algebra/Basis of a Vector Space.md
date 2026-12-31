+++
title = "Basis of a Vector Space"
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
variation = "definition"
subjects = ["linear-algebra","abstract-algebra","machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand a basis \\(B=\\{v_1,v_2,\ldots,v_n\\}\\) of a vector space \\(V\\) over a field \\(\mathbb{F}\\) as a set of vectors that is both linearly independent and spans the entire space. Learn how to test linear independence by determining whether \\(c_1v_1+\cdots+c_nv_n=0\\) has only the zero-coefficient solution, and test spanning by expressing any vector \\(v\in V\\) as a linear combination of the basis vectors with coefficients \\(c_1,\ldots,c_n\in\mathbb{F}\\). Recognize that spanning guarantees the existence of this representation, while linear independence guarantees its uniqueness. Use worked examples to practice identifying bases, applying the determinant test to square matrices, and removing redundant vectors to construct a basis for a subspace.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A **basis** of a vector space \(V\) over a field \(\mathbb{F}\) is a set of vectors that is both linearly independent and spans the entire vector space. For a finite-dimensional vector space, a set \(B=\{v_1,v_2,\ldots,v_n\}\) is a basis if it satisfies two conditions. First, the vectors are linearly independent, meaning that the equation

\[
c_1v_1+c_2v_2+\cdots+c_nv_n=0
\]

holds only when \(c_1=c_2=\cdots=c_n=0\). Second, the vectors span \(V\), meaning that every vector \(v\in V\) can be expressed as a linear combination

\[
v=c_1v_1+c_2v_2+\cdots+c_nv_n,
\]

where the coefficients \(c_1,c_2,\ldots,c_n\) belong to \(\mathbb{F}\). The spanning condition guarantees that such a representation exists, while linear independence guarantees that the representation is unique.

**Example 1: Checking whether a set is a basis of \(\mathbb{R}^2\).** Consider the set

\[
B = \{(1, 2), \; (3, 4)\}
\]

First, check linear independence by setting up the dependence equation with coefficients \(c_1\) and \(c_2\):

\[
c_1(1, 2) + c_2(3, 4) = (0, 0)
\]

Second, separate the two coordinates into a system:

\[
c_1 + 3c_2 = 0
\]

\[
2c_1 + 4c_2 = 0
\]

Third, solve the system. From the first equation, \(c_1 = -3c_2\); substituting into the second gives

\[
2(-3c_2) + 4c_2 = -6c_2 + 4c_2 = -2c_2 = 0
\]

so \(c_2 = 0\) and therefore \(c_1 = 0\). Fourth, since the only solution is the trivial one, the vectors are linearly independent. Fifth, check spanning. A set of two linearly independent vectors in \(\mathbb{R}^2\) automatically spans \(\mathbb{R}^2\), but this can be confirmed by solving

\[
c_1(1, 2) + c_2(3, 4) = (x, y)
\]

for arbitrary \(x\) and \(y\). The system is

\[
c_1 + 3c_2 = x
\]

\[
2c_1 + 4c_2 = y
\]

Sixth, solve it. From the first equation, \(c_1 = x - 3c_2\); substituting into the second gives

\[
2(x - 3c_2) + 4c_2 = y \ \Rightarrow \ 2x - 2c_2 = y \ \Rightarrow \ c_2 = \frac{2x - y}{2}
\]

and then

\[
c_1 = x - 3\left(\frac{2x - y}{2}\right) = \frac{2x - 6x + 3y}{2} = \frac{-4x + 3y}{2}
\]

Since these coefficients exist for every \(x\) and \(y\), the set spans \(\mathbb{R}^2\), and together with linear independence it is a basis. As a check, the determinant of the matrix with these vectors as columns is

\[
\det \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix} = (1)(4) - (3)(2) = -2 \neq 0
\]

which confirms both independence and spanning at once.

**Example 2: Checking whether a set is a basis of a subspace of \(\mathbb{R}^3\).** Consider the three vectors

\[
v_1 = (1, 0, 1), \qquad v_2 = (0, 1, 1), \qquad v_3 = (1, 1, 2)
\]

First, check linear independence by solving

\[
c_1(1, 0, 1) + c_2(0, 1, 1) + c_3(1, 1, 2) = (0, 0, 0)
\]

Second, write the coordinate equations:

\[
c_1 + c_3 = 0
\]

\[
c_2 + c_3 = 0
\]

\[
c_1 + c_2 + 2c_3 = 0
\]

Third, solve. The first two equations give \(c_1 = -c_3\) and \(c_2 = -c_3\); substituting into the third gives

\[
(-c_3) + (-c_3) + 2c_3 = 0
\]

which is \(0 = 0\), so the system has nontrivial solutions, for example \(c_3 = 1\), \(c_1 = -1\), \(c_2 = -1\). Fourth, since a nontrivial combination gives the zero vector, the set is linearly dependent and therefore not a basis of \(\mathbb{R}^3\). Indeed,

\[
-v_1 - v_2 + v_3 = (-1, 0, -1) + (0, -1, -1) + (1, 1, 2) = (0, 0, 0)
\]

so \(v_3 = v_1 + v_2\). Fifth, note what the set does span: every vector in the set lies in the plane \(x + y - z = 0\), since

\[
1 + 0 - 1 = 0, \qquad 0 + 1 - 1 = 0, \qquad 1 + 1 - 2 = 0
\]

and the two independent vectors \(v_1\) and \(v_2\) span that plane. Sixth, the subset \(\{v_1, v_2\}\) is linearly independent and spans the plane, so it is a basis of the plane \(x + y - z = 0\), a two-dimensional subspace of \(\mathbb{R}^3\), even though the three-vector set is not a basis of \(\mathbb{R}^3\).

These examples show how the basis conditions are checked. Linear independence is tested by solving the homogeneous system \(c_1v_1 + \dots + c_nv_n = 0\); if the only solution is all coefficients zero, the vectors are independent, and if a nonzero solution exists, one vector is a combination of the others and the set is dependent. Spanning is tested by solving \(c_1v_1 + \dots + c_nv_n = w\) for an arbitrary vector \(w\); if the system is consistent for every \(w\), the set spans the space. A set of \(n\) vectors in an \(n\)-dimensional space is a basis exactly when the corresponding \(n \times n\) matrix has nonzero determinant, which packages both conditions into one computation. Finally, a linearly dependent set can still contain a basis as a subset—removing the redundant vectors leaves an independent spanning set—and a set of vectors may span a subspace of lower dimension without spanning the whole space, as in Example 2.
[/detailed-explanation]















[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
