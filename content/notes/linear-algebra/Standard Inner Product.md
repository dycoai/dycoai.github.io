+++
title = "Standard Inner Product"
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
subjects = ["linear-algebra","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand the standard inner product, also known as the Euclidean inner product or dot product, as an operation that produces a single scalar from two real vectors of the same dimension. Learn how to calculate the dot product by multiplying the corresponding components of the two vectors and adding all the resulting products. Use worked examples involving two-dimensional and three-dimensional vectors to practice calculating dot products and interpreting their signs. Recognize that for two nonzero vectors, a positive dot product indicates an angle less than \\(90^\circ\\), a zero dot product indicates perpendicularity, and a negative dot product indicates an angle greater than \\(90^\circ\\). Understand the symmetry property of the standard inner product, meaning that exchanging the order of the two vectors does not change the resulting scalar.
[/learning-task]




[detailed-explanation title="Detailed Explanation"]
The standard inner product, also called the Euclidean inner product or the dot product, is an operation that takes two real vectors of the same size, multiplies their corresponding components, and adds the results to produce a single scalar. For two nonzero vectors, the sign of the dot product indicates their directional relationship: a positive result means the angle between them is less than \(90^\circ\), zero means they are perpendicular, and a negative result means the angle between them is greater than \(90^\circ\).

Its general form for two vectors \(\mathbf{u} = (u_1, u_2, \dots, u_n)\) and \(\mathbf{v} = (v_1, v_2, \dots, v_n)\) in \(\mathbb{R}^n\) is

\[
\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u} \cdot \mathbf{v} = u_1v_1 + u_2v_2 + \dots + u_nv_n = \sum_{i=1}^{n} u_iv_i
\]

where each component of \(\mathbf{u}\) is paired with the component of \(\mathbf{v}\) in the same position, the products are formed, and the results are summed into one number.

**Example 1: The dot product of two-dimensional vectors.** Let \(\mathbf{u} = (3, 4)\) and \(\mathbf{v} = (1, 2)\) in \(\mathbb{R}^2\). First, multiply the first components:

\[
(3)(1) = 3
\]

Second, multiply the second components:

\[
(4)(2) = 8
\]

Third, add the two products:

\[
\langle \mathbf{u}, \mathbf{v} \rangle = 3 + 8 = 11
\]

The result is \(11\), a positive scalar, which tells us that the angle between the two vectors is less than \(90^\circ\). Fourth, note that the inner product is symmetric, so using the reverse order gives the same value:

\[
\langle \mathbf{v}, \mathbf{u} \rangle = (1)(3) + (2)(4) = 3 + 8 = 11
\]

Fifth, for comparison, take \(\mathbf{w} = (-4, 3)\) and compute \(\langle \mathbf{u}, \mathbf{w} \rangle\):

\[
\langle \mathbf{u}, \mathbf{w} \rangle = (3)(-4) + (4)(3) = -12 + 12 = 0
\]

which shows \(\mathbf{u}\) and \(\mathbf{w}\) are perpendicular.

**Example 2: The dot product of three-dimensional vectors.** Let \(\mathbf{u} = (2, -1, 3)\) and \(\mathbf{v} = (4, 0, -2)\) in \(\mathbb{R}^3\). First, multiply the corresponding components:

\[
(2)(4) = 8, \qquad (-1)(0) = 0, \qquad (3)(-2) = -6
\]

Second, add the three products:

\[
\langle \mathbf{u}, \mathbf{v} \rangle = 8 + 0 + (-6) = 2
\]

The result is \(2\), a positive scalar, so the two vectors are not perpendicular. Third, check what happens with a vector that makes the result zero, say \(\mathbf{w} = (1, 2, 0)\):

\[
\langle \mathbf{u}, \mathbf{w} \rangle = (2)(1) + (-1)(2) + (3)(0) = 2 - 2 + 0 = 0
\]

so \(\mathbf{u}\) and \(\mathbf{w}\) are perpendicular. These two examples show the same pattern in both dimensions: multiply matching components, add the products, and read the sign of the scalar to judge the direction relationship between the vectors.
[/detailed-explanation]







[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
