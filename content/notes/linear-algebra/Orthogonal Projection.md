+++
title = "Orthogonal Projection"
description = ""
date = 2027-01-02T05:33:54-08:00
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
variation = "operation"
subjects = ["linear-algebra","geometry","mathematical-analysis"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++








[learning-task title="Learning Task"]
Understand orthogonal projection as the process of finding the component of an original vector that lies along a nonzero target vector or within a target subspace. Learn how to project the original vector onto a target vector by dividing the inner product of the two vectors by the inner product of the target vector with itself, then multiplying the resulting scalar by the target vector. Learn how to project the original vector onto a subspace with an orthonormal basis by calculating and adding the projections onto each basis vector of the subspace. Use worked examples to practice calculating orthogonal projections and verifying that the difference between the original vector and its projection is orthogonal to the target vector or every basis vector of the target subspace. Recognize that orthogonal projection separates the original vector into two perpendicular components and identifies the closest vector within the target subspace.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Orthogonal projection is the process of projecting a vector onto another vector or onto a subspace so that the difference between the original vector and its projection is perpendicular to the vector or subspace being projected onto. For projecting a vector \(\mathbf{u}\) onto a nonzero vector \(\mathbf{v}\), the projection is

\[
\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\langle \mathbf{v}, \mathbf{v} \rangle}\,\mathbf{v}
\]

which gives the part of \(\mathbf{u}\) pointing along \(\mathbf{v}\), and the remainder \(\mathbf{u} - \operatorname{proj}_{\mathbf{v}}(\mathbf{u})\) is orthogonal to \(\mathbf{v}\). For projecting onto a subspace \(W\) with an orthonormal basis \(\{ \mathbf{w}_1, \dots, \mathbf{w}_k \}\), the projection is the sum of the projections onto each basis vector:

\[
\operatorname{proj}_W(\mathbf{u}) = \sum_{i=1}^{k} \langle \mathbf{u}, \mathbf{w}_i \rangle \mathbf{w}_i
\]

and in both cases the defining property is that the error is perpendicular to the target.

**Example 1: Projecting a vector onto another vector.** Let \(\mathbf{u} = (3, 4)\) and \(\mathbf{v} = (1, 0)\) in \(\mathbb{R}^2\) with the standard dot product. First, compute the inner product of \(\mathbf{u}\) and \(\mathbf{v}\):

\[
\langle \mathbf{u}, \mathbf{v} \rangle = (3)(1) + (4)(0) = 3
\]

Second, compute the inner product of \(\mathbf{v}\) with itself:

\[
\langle \mathbf{v}, \mathbf{v} \rangle = (1)(1) + (0)(0) = 1
\]

Third, apply the projection formula:

\[
\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{3}{1}(1, 0) = (3, 0)
\]

Fourth, check the defining property by computing the remainder:

\[
\mathbf{u} - \operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = (3, 4) - (3, 0) = (0, 4)
\]

and verifying that it is orthogonal to \(\mathbf{v}\):

\[
\langle (0, 4), (1, 0) \rangle = (0)(1) + (4)(0) = 0
\]

so the projection is correct. Fifth, note that the projection \((3, 0)\) is the horizontal component of \(\mathbf{u}\) and the remainder \((0, 4)\) is the vertical component, perpendicular to the target vector.

**Example 2: Projecting a vector onto a subspace.** Let \(\mathbf{u} = (1, 2, 3)\) in \(\mathbb{R}^3\), and let \(W\) be the \(xy\)-plane, which has the orthonormal basis \(\mathbf{w}_1 = (1, 0, 0)\) and \(\mathbf{w}_2 = (0, 1, 0)\). First, compute the inner product of \(\mathbf{u}\) with \(\mathbf{w}_1\):

\[
\langle \mathbf{u}, \mathbf{w}_1 \rangle = (1)(1) + (2)(0) + (3)(0) = 1
\]

Second, compute the inner product of \(\mathbf{u}\) with \(\mathbf{w}_2\):

\[
\langle \mathbf{u}, \mathbf{w}_2 \rangle = (1)(0) + (2)(1) + (3)(0) = 2
\]

Third, form the sum of the projections onto the orthonormal basis vectors:

\[
\operatorname{proj}_W(\mathbf{u}) = 1(1, 0, 0) + 2(0, 1, 0) = (1, 0, 0) + (0, 2, 0) = (1, 2, 0)
\]

Fourth, check the defining property by computing the remainder:

\[
\mathbf{u} - \operatorname{proj}_W(\mathbf{u}) = (1, 2, 3) - (1, 2, 0) = (0, 0, 3)
\]

and verifying that it is orthogonal to both basis vectors of \(W\):

\[
\langle (0, 0, 3), (1, 0, 0) \rangle = 0, \qquad \langle (0, 0, 3), (0, 1, 0) \rangle = 0
\]

so the projection is correct. Fifth, note that \((1, 2, 0)\) is the shadow of \(\mathbf{u}\) on the \(xy\)-plane and \((0, 0, 3)\) is the perpendicular component pointing straight up.
[/detailed-explanation]










[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
