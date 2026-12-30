+++
title = "Linear Transformations"
description = ""
date = 2026-12-30T07:29:54-08:00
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
subjects = ["linear-algebra","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a linear transformation is a function \(T\) mapping vectors from one vector space to another that satisfies two defining conditions: it preserves vector addition, meaning \(T(u + v) = T(u) + T(v)\) for all vectors \(u\) and \(v\), and it preserves scalar multiplication, meaning \(T(cu) = cT(u)\) for every vector \(u\) and every scalar \(c\)—so applying \(T\) to a sum gives the same result as applying \(T\) to each vector and then adding, and applying \(T\) to a scaled vector gives the same result as scaling the transformed vector, meaning \(T\) respects the basic structure of vector arithmetic. Apply the procedure by testing the two defining conditions—\(T(u + v) = T(u) + T(v)\) and \(T(cu) = cT(u)\)—substituting the rule for the transformation, simplifying both sides, and comparing the results; if both conditions hold for all vectors and scalars, the transformation is linear, and if either fails, it is not.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A linear transformation is a function \(T\) that maps vectors from one vector space to vectors in another vector space and satisfies two defining conditions: it preserves vector addition, meaning \(T(u + v) = T(u) + T(v)\) for all vectors \(u\) and \(v\), and it preserves scalar multiplication, meaning \(T(cu) = cT(u)\) for every vector \(u\) and every scalar \(c\). In words, applying \(T\) to a sum gives the same result as applying \(T\) to each vector and then adding, and applying \(T\) to a scaled vector gives the same result as scaling the transformed vector; these two properties together mean that \(T\) respects the basic structure of vector arithmetic.

**Example 1: A linear transformation from two-dimensional vectors to two-dimensional vectors.** Suppose \(T\) is defined by

\[
T(x, y) = (2x + y, \, x - 3y).
\]

First check that \(T\) preserves addition. Let \(u = (x_1, y_1)\) and \(v = (x_2, y_2)\). Compute \(T(u + v)\) by first adding the vectors:

\[
u + v = (x_1 + x_2, \, y_1 + y_2).
\]

Apply \(T\):

\[
T(u + v) = (2(x_1 + x_2) + (y_1 + y_2), \, (x_1 + x_2) - 3(y_1 + y_2)).
\]

Rearrange the terms:

\[
T(u + v) = (2x_1 + y_1 + 2x_2 + y_2, \, x_1 - 3y_1 + x_2 - 3y_2).
\]

Now compute \(T(u) + T(v)\):

\[
T(u) = (2x_1 + y_1, \, x_1 - 3y_1), \qquad T(v) = (2x_2 + y_2, \, x_2 - 3y_2),
\]

\[
T(u) + T(v) = (2x_1 + y_1 + 2x_2 + y_2, \, x_1 - 3y_1 + x_2 - 3y_2).
\]

The two results match, so \(T(u + v) = T(u) + T(v)\). Next check scalar multiplication for a scalar \(c\):

\[
T(cu) = T(cx_1, cy_1) = (2cx_1 + cy_1, \, cx_1 - 3cy_1) = c(2x_1 + y_1, \, x_1 - 3y_1) = cT(u).
\]

Both conditions hold, so \(T\) is a linear transformation.

**Example 2: Testing whether a transformation is linear.** Suppose \(S\) is defined by

\[
S(x, y) = (x + 1, \, 2y).
\]

First check scalar multiplication with \(c = 2\) and \(u = (3, 4)\). Compute \(S(cu)\):

\[
cu = 2(3, 4) = (6, 8),
\]

\[
S(cu) = S(6, 8) = (6 + 1, \, 2 \cdot 8) = (7, 16).
\]

Now compute \(cS(u)\):

\[
S(u) = S(3, 4) = (3 + 1, \, 2 \cdot 4) = (4, 8),
\]

\[
cS(u) = 2(4, 8) = (8, 16).
\]

Since \(S(cu) = (7, 16)\) and \(cS(u) = (8, 16)\) are not equal, \(S\) does not preserve scalar multiplication, so \(S\) is not a linear transformation. The failure comes from the added constant \(1\) in the first component, which shifts every vector and breaks the linearity conditions. In both examples, the key steps are to test the two defining conditions—\(T(u + v) = T(u) + T(v)\) and \(T(cu) = cT(u)\)—by substituting the rule for the transformation, simplifying both sides, and comparing the results; if both conditions hold for all vectors and scalars, the transformation is linear, and if either fails, it is not.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
