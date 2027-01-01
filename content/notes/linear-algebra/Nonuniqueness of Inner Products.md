+++
title = "Nonuniqueness of Inner Products"
description = ""
date = 2027-01-01T15:37:54-08:00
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
variation = "property"
subjects = ["linear-algebra","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand that an inner product on a real vector space is not necessarily unique and that different inner products can define different geometric relationships between the same vectors. Recognize that any rule satisfying symmetry, linearity, and positive definiteness is a valid inner product. Learn how to define an alternative inner product using a symmetric positive definite matrix instead of the standard dot product. Use worked examples to practice calculating and comparing vector lengths, angles, and orthogonality under standard and weighted inner products. Recognize that two vectors may be orthogonal under one inner product but not under another, and understand how choosing a different inner product changes the geometry of a vector space without changing the vectors or the underlying vector space itself.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A vector space can carry more than one valid inner product, so the choice of inner product is not unique and different choices can produce different lengths, angles, and orthogonality relations for the same vectors. An inner product on a real vector space \(V\) is any rule \(\langle \cdot, \cdot \rangle\) satisfying symmetry, linearity in the first argument, and positive definiteness, and the standard dot product is only one such rule; another rule satisfying the same axioms is equally valid and defines its own geometry. On \(\mathbb{R}^n\), an inner product can be written as

\[
\langle u, v \rangle' = u^{T} M v
\]

where \(M\) is a symmetric positive definite matrix, and changing \(M\) changes the inner product while keeping the vector space itself the same.

**Example 1: Two inner products on \(\mathbb{R}^2\) giving different lengths.** Let \(u = (3, 4)\) in \(\mathbb{R}^2\). First, use the standard dot product:

\[
\langle u, u \rangle = (3)(3) + (4)(4) = 9 + 16 = 25
\]

so the length is

\[
\|u\| = \sqrt{25} = 5
\]

Second, define a weighted inner product by

\[
\langle u, v \rangle' = 2u_1v_1 + u_2v_2
\]

Third, compute the length of the same vector \(u = (3, 4)\) under this new inner product:

\[
\langle u, u \rangle' = 2(3)(3) + (4)(4) = 18 + 16 = 34
\]

so the new length is

\[
\|u\|' = \sqrt{34} \approx 5.83
\]

Fourth, note that the vector \(u\) is unchanged and the space is still \(\mathbb{R}^2\), but the length differs because the two inner products weight the coordinates differently.

**Example 2: Two inner products giving different orthogonality.** Let \(u = (1, 2)\) and \(v = (2, -1)\) in \(\mathbb{R}^2\). First, use the standard dot product:

\[
\langle u, v \rangle = (1)(2) + (2)(-1) = 2 - 2 = 0
\]

so \(u\) and \(v\) are orthogonal under the standard inner product. Second, use the weighted inner product from Example 1:

\[
\langle u, v \rangle' = 2(1)(2) + (2)(-1) = 4 - 2 = 2
\]

Third, since \(\langle u, v \rangle' = 2 \neq 0\), the same two vectors are not orthogonal under the weighted inner product. Fourth, compute the cosine of the angle between them under the weighted inner product using the weighted lengths:

\[
\|u\|' = \sqrt{2(1)^2 + (2)^2} = \sqrt{6}
\]

\[
\|v\|' = \sqrt{2(2)^2 + (-1)^2} = \sqrt{9} = 3
\]

so

\[
\cos\theta' = \frac{\langle u, v \rangle'}{\|u\|'\,\|v\|'} = \frac{2}{3\sqrt{6}} \approx 0.272
\]

which gives \(\theta' \approx 74.2^\circ\), an acute angle rather than the right angle the standard inner product produced. These two examples show that the same vectors can be orthogonal under one inner product and not under another, so inner products are not unique and the geometry of a vector space depends on which inner product is chosen.
[/detailed-explanation]











[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
