+++
title = "Inner Product"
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
subjects = ["linear-algebra","geometry","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand an inner product as a rule that assigns a real number to each pair of vectors in a real vector space. Recognize its three fundamental properties: symmetry, meaning that exchanging the two vectors does not change the inner product; linearity, meaning that the inner product preserves linear combinations in either argument; and positive definiteness, meaning that the inner product of a vector with itself is positive unless the vector is zero. Learn how to calculate the standard inner product, also called the dot product, by multiplying corresponding vector components and adding the products. Use worked examples to practice finding the length of a vector by taking the square root of its inner product with itself, determining the angle between two nonzero vectors by dividing their inner product by the product of their lengths and taking the inverse cosine, and checking whether two vectors are orthogonal by determining whether their inner product is zero.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
An inner product on a real vector space \(V\) is a rule that assigns to each pair of vectors \(u\) and \(v\) a real number \(\langle u, v \rangle\), satisfying three axioms: symmetry, meaning \(\langle u, v \rangle = \langle v, u \rangle\); linearity in the first argument, meaning \(\langle au + bw, v \rangle = a\langle u, v \rangle + b\langle w, v \rangle\) for all scalars \(a, b\) and vectors \(u, w, v\); and positive definiteness, meaning \(\langle v, v \rangle \ge 0\) for every \(v\), with \(\langle v, v \rangle = 0\) only when \(v = 0\). For vectors in \(\mathbb{R}^n\) written as columns, the standard inner product is the dot product

\[
\langle u, v \rangle = u \cdot v = u_1v_1 + u_2v_2 + \dots + u_nv_n
\]

and in general an inner product determines the length of a vector by \(\|v\| = \sqrt{\langle v, v \rangle}\), the angle \(\theta\) between two nonzero vectors by

\[
\cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|}
\]

and orthogonality by the condition \(\langle u, v \rangle = 0\), so perpendicular vectors are exactly those whose inner product vanishes.

**Example 1: Computing an inner product and using it to find lengths and an angle.** Let \(u = (3, 4)\) and \(v = (1, 2)\) in \(\mathbb{R}^2\) with the standard inner product. First, compute the inner product by multiplying corresponding entries and adding:

\[
\langle u, v \rangle = (3)(1) + (4)(2) = 3 + 8 = 11
\]

Second, compute the length of \(u\) from \(\|u\| = \sqrt{\langle u, u \rangle}\):

\[
\langle u, u \rangle = (3)(3) + (4)(4) = 9 + 16 = 25
\]

so

\[
\|u\| = \sqrt{25} = 5
\]

Third, compute the length of \(v\):

\[
\langle v, v \rangle = (1)(1) + (2)(2) = 1 + 4 = 5
\]

so

\[
\|v\| = \sqrt{5}
\]

Fourth, find the cosine of the angle between them:

\[
\cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|} = \frac{11}{5\sqrt{5}}
\]

Fifth, approximate the angle using \(\cos\theta \approx 0.984\), which gives \(\theta \approx 10.3^\circ\), a small angle consistent with the two vectors pointing in similar directions. Sixth, note that the inner product is positive, which is why the angle is acute rather than obtuse.

**Example 2: Checking orthogonality for a pair of vectors.** Let \(u = (2, -3)\) and \(v = (3, 2)\) in \(\mathbb{R}^2\). First, compute the inner product by multiplying corresponding entries and adding:

\[
\langle u, v \rangle = (2)(3) + (-3)(2) = 6 - 6 = 0
\]

Second, since the inner product is zero, the vectors are orthogonal—they meet at a right angle. Third, check this geometrically: the vector \(u = (2, -3)\) has slope \(-3/2\), and the vector \(v = (3, 2)\) has slope \(2/3\). The product of the slopes is

\[
\left(-\frac{3}{2}\right)\left(\frac{2}{3}\right) = -1
\]

which is the condition for perpendicular lines, confirming that the zero inner product matches the geometric right angle. Fourth, check symmetry by computing the inner product in the reverse order:

\[
\langle v, u \rangle = (3)(2) + (2)(-3) = 6 - 6 = 0
\]

which equals \(\langle u, v \rangle\), confirming symmetry. Fifth, check positive definiteness on \(u\):

\[
\langle u, u \rangle = (2)^2 + (-3)^2 = 4 + 9 = 13 > 0
\]

so the length of \(u\) is \(\sqrt{13}\), and \(\langle u, u \rangle\) is positive as the axiom requires. Sixth, note that neither vector is the zero vector, so the zero inner product reflects genuine orthogonality rather than a trivial case.
[/detailed-explanation]











[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
