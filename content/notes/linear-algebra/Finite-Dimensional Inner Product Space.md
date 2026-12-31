+++
title = "Finite-Dimensional Inner Product Space"
description = ""
date = 2026-12-31T15:49:41-08:00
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
subjects = ["linear-algebra","mathematical-analysis","abstract-algebra","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand a finite-dimensional inner product space as a real or complex vector space that has a finite basis and is equipped with an inner product for measuring vector lengths and studying geometric relationships between vectors. Recognize the essential properties of an inner product, including symmetry for real vector spaces, conjugate symmetry for complex vector spaces, linearity in the first argument, and positive definiteness. Use worked examples involving two-dimensional and three-dimensional real vector spaces to practice calculating inner products, measuring vector lengths, determining angles between nonzero vectors, and checking orthogonality. Learn how to identify the dimension of a vector space by counting the vectors in a basis and distinguish between orthogonal vectors, whose inner product is zero, and orthonormal vectors, which are mutually orthogonal and each have unit length. Recognize that every finite-dimensional inner product space admits an orthonormal basis and that every subspace has an orthogonal complement.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A finite-dimensional inner product space is a vector space \(V\) over a field—usually \(\mathbb{R}\) or \(\mathbb{C}\)—that has finite dimension and is equipped with an inner product, so the structure is written

\[
(V, \langle \cdot, \cdot \rangle)
\]

where \(V\) has a finite basis and \(\langle \cdot, \cdot \rangle\) assigns to each pair of vectors \(u\) and \(v\) a scalar satisfying the inner product axioms: symmetry (or conjugate symmetry over \(\mathbb{C}\), meaning \(\langle u, v \rangle = \overline{\langle v, u \rangle}\)), linearity in the first argument, and positive definiteness, meaning \(\langle v, v \rangle \ge 0\) with equality only for \(v = 0\). For example, \(\mathbb{R}^n\) with the standard dot product

\[
\langle u, v \rangle = u_1v_1 + u_2v_2 + \dots + u_nv_n
\]

is a finite-dimensional inner product space of dimension \(n\), and the axioms hold because each coordinate contributes a product of real numbers, so symmetry and linearity follow from commutativity and distributivity of real arithmetic, while positive definiteness follows because a sum of squares is zero only when every coordinate is zero. The finite dimension guarantees that orthonormal bases exist, that every subspace has an orthogonal complement, and that lengths and angles can be computed from coordinates.

**Example 1: The space \(\mathbb{R}^2\) with the standard dot product.** Consider \(V = \mathbb{R}^2\) with \(\langle u, v \rangle = u_1v_1 + u_2v_2\), and let \(u = (3, 4)\) and \(v = (1, 2)\). First, verify symmetry by computing the inner product in both orders:

\[
\langle u, v \rangle = (3)(1) + (4)(2) = 3 + 8 = 11
\]

\[
\langle v, u \rangle = (1)(3) + (2)(4) = 3 + 8 = 11
\]

so \(\langle u, v \rangle = \langle v, u \rangle\). Second, compute the length of \(u\) from the inner product:

\[
\langle u, u \rangle = (3)(3) + (4)(4) = 9 + 16 = 25
\]

\[
\|u\| = \sqrt{25} = 5
\]

Third, compute the length of \(v\):

\[
\langle v, v \rangle = (1)(1) + (2)(2) = 1 + 4 = 5
\]

\[
\|v\| = \sqrt{5}
\]

Fourth, compute the cosine of the angle between them:

\[
\cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|} = \frac{11}{5\sqrt{5}} \approx 0.984
\]

so \(\theta \approx 10.3^\circ\), an acute angle consistent with the positive inner product. Fifth, note that the dimension is \(2\), since the standard basis \(\{(1, 0), (0, 1)\}\) has two vectors and is orthonormal: each basis vector has length \(1\) and the two are orthogonal, since

\[
\langle (1, 0), (0, 1) \rangle = (1)(0) + (0)(1) = 0
\]

**Example 2: The space \(\mathbb{R}^3\) with orthogonality and an orthonormal basis.** Consider \(V = \mathbb{R}^3\) with the standard dot product, and let \(u = (2, -3, 1)\) and \(v = (3, 2, 0)\). First, compute the inner product:

\[
\langle u, v \rangle = (2)(3) + (-3)(2) + (1)(0) = 6 - 6 + 0 = 0
\]

Second, since the inner product is zero, \(u\) and \(v\) are orthogonal. Third, compute the length of \(u\):

\[
\langle u, u \rangle = (2)^2 + (-3)^2 + (1)^2 = 4 + 9 + 1 = 14
\]

\[
\|u\| = \sqrt{14}
\]

Fourth, compute the length of \(v\):

\[
\langle v, v \rangle = (3)^2 + (2)^2 + (0)^2 = 9 + 4 = 13
\]

\[
\|v\| = \sqrt{13}
\]

Fifth, check the standard basis of \(\mathbb{R}^3\), namely \(e_1 = (1, 0, 0)\), \(e_2 = (0, 1, 0)\), and \(e_3 = (0, 0, 1)\), for orthonormality. Each has length \(1\), since

\[
\langle e_1, e_1 \rangle = 1, \qquad \langle e_2, e_2 \rangle = 1, \qquad \langle e_3, e_3 \rangle = 1
\]

and each pair is orthogonal, since

\[
\langle e_1, e_2 \rangle = 0, \qquad \langle e_1, e_3 \rangle = 0, \qquad \langle e_2, e_3 \rangle = 0
\]

Sixth, note that the dimension is \(3\), since the standard basis has three vectors, and that \(u\) and \(v\) are orthogonal but not orthonormal, because their lengths are \(\sqrt{14}\) and \(\sqrt{13}\) rather than \(1\).

[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
