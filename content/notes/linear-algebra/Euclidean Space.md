+++
title = "Euclidean Space"
description = ""
date = 2026-12-31T14:36:13-08:00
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
subjects = ["linear-algebra","geometry","mathematical-analysis","machine-learning"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand Euclidean space as a finite-dimensional real vector space equipped with an inner product that allows vector lengths, distances, and angles to be measured. Learn how to calculate the standard inner product of two vectors by multiplying their corresponding components and adding the products. Use worked examples to practice finding the length of a vector by taking the square root of its inner product with itself, measuring the distance between two vectors by calculating the length of their difference, and determining the angle between two nonzero vectors using their inner product and lengths. Recognize the fundamental properties of an inner product and understand how a zero inner product indicates orthogonality between vectors. Learn how these geometric concepts extend from two-dimensional and three-dimensional spaces to real vector spaces of any finite dimension.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A Euclidean space is a finite-dimensional real vector space equipped with an inner product, which allows lengths, distances, and angles to be measured. The general representation is a pair \((V, \langle \cdot, \cdot \rangle)\), where \(V\) is a finite-dimensional real vector space and \(\langle \cdot, \cdot \rangle\) is an inner product assigning a real number to each pair of vectors. In the familiar case \(V = \mathbb{R}^n\) with the standard inner product, the inner product of \(u = (u_1, \dots, u_n)\) and \(v = (v_1, \dots, v_n)\) is

\[
\langle u, v \rangle = u_1v_1 + u_2v_2 + \cdots + u_nv_n
\]

and from it the length of a vector is \(\|u\| = \sqrt{\langle u, u \rangle}\), the distance between two vectors is \(\|u - v\|\), and the angle \(\theta\) between two nonzero vectors is determined by

\[
\cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|}
\]

so the inner product simultaneously encodes all three geometric measurements.

**Example 1: Length and distance in \(\mathbb{R}^2\).** Consider the vectors \(u = (3, 4)\) and \(v = (1, 2)\) in the Euclidean plane with the standard inner product. First, compute the length of \(u\):

\[
\|u\| = \sqrt{\langle u, u \rangle} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
\]

Second, compute the length of \(v\):

\[
\|v\| = \sqrt{1^2 + 2^2} = \sqrt{1 + 4} = \sqrt{5} \approx 2.24
\]

Third, compute the difference \(u - v = (3 - 1, 4 - 2) = (2, 2)\). Fourth, find the distance between \(u\) and \(v\) as the length of that difference:

\[
\|u - v\| = \sqrt{2^2 + 2^2} = \sqrt{4 + 4} = \sqrt{8} = 2\sqrt{2} \approx 2.83
\]

Fifth, verify the result with the distance formula directly, which gives the same square root \(\sqrt{(3 - 1)^2 + (4 - 2)^2} = \sqrt{8}\), confirming that the inner product formulation and the ordinary distance formula agree.

**Example 2: Angle between two vectors in \(\mathbb{R}^2\).** Consider \(u = (1, 0)\) and \(v = (1, 1)\) in the Euclidean plane. First, compute the inner product:

\[
\langle u, v \rangle = (1)(1) + (0)(1) = 1
\]

Second, compute the lengths:

\[
\|u\| = \sqrt{1^2 + 0^2} = 1
\]

\[
\|v\| = \sqrt{1^2 + 1^2} = \sqrt{2}
\]

Third, substitute into the cosine formula:

\[
\cos\theta = \frac{\langle u, v \rangle}{\|u\|\,\|v\|} = \frac{1}{1 \cdot \sqrt{2}} = \frac{1}{\sqrt{2}} \approx 0.707
\]

Fourth, solve for the angle:

\[
\theta = \arccos\left(\frac{1}{\sqrt{2}}\right) = 45^\circ
\]

which matches the geometric fact that \(v = (1, 1)\) points diagonally and makes a \(45^\circ\) angle with the positive horizontal axis along \(u = (1, 0)\). Fifth, note the orthogonality test: if the inner product had been zero, the angle would have been \(90^\circ\), so perpendicularity is detected by \(\langle u, v \rangle = 0\), a fact that follows directly from the cosine formula.

These examples show how the standard inner product determines Euclidean geometry. Length comes from pairing a vector with itself and taking the square root, distance comes from applying the same length calculation to the difference of two vectors, and angle comes from dividing the inner product by the product of the lengths and taking the inverse cosine. The inner product is linear in each argument and symmetric, with \(\langle u, u \rangle \ge 0\) and equal to zero only for the zero vector, which is what guarantees that lengths are nonnegative and that distinct vectors have positive distance. Orthogonality is the special case \(\langle u, v \rangle = 0\), and the Cauchy–Schwarz inequality ensures that the cosine ratio lies between \(-1\) and \(1\) for any two nonzero vectors, so the angle between them is always defined. Finally, the same formulas work in \(\mathbb{R}^n\) for any \(n\), which is why Euclidean space generalizes the familiar geometry of the plane and three-dimensional space to any finite number of dimensions.
[/detailed-explanation]















[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
