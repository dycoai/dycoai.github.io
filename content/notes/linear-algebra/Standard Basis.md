+++
title = "Standard Basis"
description = ""
date = 2027-01-02T07:00:28-08:00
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
subjects = ["linear-algebra","geometry","machine-learning","natural-language-processing"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand the standard basis of an \\(n\\)-dimensional real coordinate space \\(\mathbb{R}^n\\) as a set of \\(n\\) vectors, each containing a single component equal to one in a different coordinate position and zeros in all other positions. Learn how to construct standard basis vectors and verify their linear independence by showing that only a linear combination with all zero coefficients produces the zero vector. Understand how the standard basis vectors span the entire coordinate space by expressing any vector as a linear combination of the standard basis vectors using its own components as coefficients. Use worked examples involving two-dimensional and three-dimensional coordinate spaces to practice constructing standard bases, verifying the basis conditions, and representing vectors in terms of their standard basis vectors.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The standard basis of \(\mathbb{R}^n\) is the set of \(n\) vectors in which each vector has exactly one component equal to \(1\) and all other components equal to \(0\). These vectors are linearly independent, because no one of them can be built from the others—each has a \(1\) in a position where all the others have \(0\)—and they span the whole space, because every vector in \(\mathbb{R}^n\) can be written as a combination of them using its own components as the coefficients.

Its general form is

\[
\{\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n\}
\]

where \(\mathbf{e}_j\) has a \(1\) in the \(j\)-th position and \(0\) everywhere else, so a typical vector \(\mathbf{x} = (x_1, x_2, \dots, x_n)\) can be written as

\[
\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \dots + x_n\mathbf{e}_n
\]

with the components of \(\mathbf{x}\) serving directly as the coefficients.

**Example 1: The standard basis of \(\mathbb{R}^2\).** The standard basis consists of

\[
\mathbf{e}_1 = (1, 0), \qquad \mathbf{e}_2 = (0, 1)
\]

First, check linear independence by setting a combination equal to the zero vector:

\[
c_1(1, 0) + c_2(0, 1) = (0, 0)
\]

which gives the two equations

\[
c_1 = 0, \qquad c_2 = 0
\]

so the only combination that produces zero is the trivial one, and the vectors are linearly independent. Second, check that they span \(\mathbb{R}^2\) by writing an arbitrary vector \((x, y)\) as a combination:

\[
(x, y) = x(1, 0) + y(0, 1)
\]

which shows every vector in \(\mathbb{R}^2\) is built from the two basis vectors. Third, demonstrate with a concrete vector, say \((3, -4)\):

\[
(3, -4) = 3(1, 0) + (-4)(0, 1) = (3, 0) + (0, -4)
\]

so the coefficients are simply the components of the vector itself.

**Example 2: The standard basis of \(\mathbb{R}^3\).** The standard basis consists of

\[
\mathbf{e}_1 = (1, 0, 0), \qquad \mathbf{e}_2 = (0, 1, 0), \qquad \mathbf{e}_3 = (0, 0, 1)
\]

First, check linear independence by setting a combination equal to zero:

\[
c_1(1, 0, 0) + c_2(0, 1, 0) + c_3(0, 0, 1) = (0, 0, 0)
\]

which gives the three equations

\[
c_1 = 0, \qquad c_2 = 0, \qquad c_3 = 0
\]

so the vectors are linearly independent. Second, check spanning by writing an arbitrary vector \((x, y, z)\) as a combination:

\[
(x, y, z) = x(1, 0, 0) + y(0, 1, 0) + z(0, 0, 1)
\]

Third, demonstrate with a concrete vector, say \((2, -1, 5)\):

\[
(2, -1, 5) = 2(1, 0, 0) + (-1)(0, 1, 0) + 5(0, 0, 1) = (2, 0, 0) + (0, -1, 0) + (0, 0, 5)
\]

Again the coefficients are exactly the components of the vector, so representing a vector in the standard basis amounts to reading off its coordinates. Both examples show the same pattern: the standard basis vectors are independent because each occupies its own coordinate direction, and they span the space because every vector's components give the coefficients needed to rebuild it.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
