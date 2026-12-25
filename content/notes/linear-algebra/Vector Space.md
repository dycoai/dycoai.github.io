+++
title = "Vector Space"
description = ""
date = 2026-12-26T06:35:13-08:00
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
Understand what a vector space over a field is—a set \( V \) of vectors together with a field \( F \) of scalars and two operations, vector addition and scalar multiplication, satisfying a fixed list of axioms—and how the axioms require vector addition to be closed, commutative, associative, and to have a zero vector and additive inverses, while scalar multiplication must be closed and satisfy the distributive, compatibility, and identity laws—and explore this structure through examples of coordinate vectors in \( \mathbb{R}^2 \) and polynomials of degree at most \( 2 \), showing that elements can be ordered pairs, polynomials, or other objects as long as the two operations satisfy the full list of axioms over the chosen scalar field.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A vector space over a field is a set \(V\) of objects called vectors, together with a field \(F\) of scalars and two operations—vector addition and scalar multiplication—that satisfy a fixed list of axioms. The general structure is written

\[
(V, +, \cdot, F)
\]

where \(u + v\) is the sum of two vectors in \(V\), and \(c \cdot v\), often written \(cv\), is the product of a scalar \(c\) in \(F\) with a vector \(v\) in \(V\). Vector addition must be closed, commutative, and associative, must have a zero vector \(0\) with \(v + 0 = v\), and every vector must have an additive inverse \(-v\) with \(v + (-v) = 0\). Scalar multiplication must be closed and compatible with the field and the addition in both \(V\) and \(F\): for all scalars \(c, d\) and vectors \(u, v\),

\[
c(u + v) = cu + cv
\]

\[
(c + d)v = cv + dv
\]

\[
(cd)v = c(dv)
\]

and

\[
1v = v
\]

where \(1\) is the multiplicative identity of the field. These axioms are the rules that make linear combinations, spans, and bases meaningful, and the field \(F\) is usually the real numbers \(\mathbb{R}\) or the complex numbers \(\mathbb{C}\).

**Example 1: Coordinate vectors over the real numbers.** Let \(V = \mathbb{R}^2\) be the set of ordered pairs \((x, y)\) with real entries, and let \(F = \mathbb{R}\). Define addition componentwise and scalar multiplication componentwise:

\[
(x_1, y_1) + (x_2, y_2) = (x_1 + x_2, \; y_1 + y_2)
\]

\[
c(x, y) = (cx, cy)
\]

First, check closure: the sum of two pairs of real numbers is again a pair of real numbers, and multiplying by a real scalar produces another pair of real numbers. Second, check the additive axioms: addition is commutative and associative because real number addition is, the zero vector is \((0, 0)\) since

\[
(x, y) + (0, 0) = (x, y)
\]

and the additive inverse of \((x, y)\) is \((-x, -y)\), since

\[
(x, y) + (-x, -y) = (0, 0)
\]

Third, check the scalar axioms. Distributivity over vector addition holds because

\[
c\big((x_1, y_1) + (x_2, y_2)\big) = c(x_1 + x_2, \; y_1 + y_2) = (cx_1 + cx_2, \; cy_1 + cy_2)
\]

which equals

\[
c(x_1, y_1) + c(x_2, y_2) = (cx_1, cy_1) + (cx_2, cy_2)
\]

and distributivity over scalar addition holds because

\[
(c + d)(x, y) = ((c + d)x, \; (c + d)y) = (cx + dx, \; cy + dy)
\]

which equals \(c(x, y) + d(x, y)\). The compatibility axiom holds since \((cd)(x, y) = (cdx, cdy) = c(d(x, y))\), and the identity axiom holds because \(1(x, y) = (x, y)\). All the axioms are satisfied, so \(\mathbb{R}^2\) is a vector space over \(\mathbb{R}\).

**Example 2: Polynomials of bounded degree.** Let \(V = P_2\) be the set of polynomials of degree at most \(2\) with real coefficients, written as

\[
p(x) = a_0 + a_1 x + a_2 x^2
\]

and let \(F = \mathbb{R}\). Define addition by adding coefficients of like powers and scalar multiplication by multiplying each coefficient by the scalar:

\[
(a_0 + a_1 x + a_2 x^2) + (b_0 + b_1 x + b_2 x^2) = (a_0 + b_0) + (a_1 + b_1)x + (a_2 + b_2)x^2
\]

\[
c(a_0 + a_1 x + a_2 x^2) = ca_0 + ca_1 x + ca_2 x^2
\]

First, closure holds because adding or scaling coefficients of degree at most \(2\) never produces a term of degree \(3\) or higher. Second, the zero vector is the zero polynomial \(0 + 0x + 0x^2\), and the additive inverse of \(p(x)\) is \(-p(x)\), obtained by negating each coefficient, so

\[
p(x) + (-p(x)) = 0
\]

Third, commutativity and associativity follow from the corresponding properties of real number addition applied to each coefficient. Fourth, the scalar axioms hold coefficient by coefficient: for instance,

\[
c\big(p(x) + q(x)\big) = c \cdot p(x) + c \cdot q(x)
\]

because each coefficient satisfies \(c(a_i + b_i) = ca_i + cb_i\), and

\[
1 \cdot p(x) = p(x)
\]

because \(1 \cdot a_i = a_i\) for each coefficient. All the axioms are satisfied, so \(P_2\) is a vector space over \(\mathbb{R}\), even though its elements are polynomials rather than ordered pairs.

These examples show that a vector space is defined by its axioms rather than by what its elements look like. The elements may be ordered pairs, polynomials, matrices, functions, or anything else, as long as the two operations are defined on them and satisfy the full list of axioms. The field of scalars matters: \(\mathbb{R}^2\) is a vector space over \(\mathbb{R}\) and also over \(\mathbb{C}\) if complex scalars are allowed, but the same set with a different scalar field is a different structure, and the axioms must be checked against the field actually in use. Closure is the first thing to verify, since an operation that produces an element outside the set fails immediately, and the zero vector, additive inverses, and the scalar identity \(1v = v\) are the axioms most often checked explicitly. Finally, the abstract definition is what allows theorems about linear combinations, spans, linear independence, and dimension to apply uniformly to every vector space, regardless of whether the vectors are geometric arrows, coordinate lists, or polynomials.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
