+++
title = "Normed Vector Space"
description = ""
date = 2027-01-02T10:10:00-08:00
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
subjects = ["mathematical-analysis","linear-algebra","topology"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand a normed vector space as a vector space equipped with a norm, which is a function that assigns a nonnegative length or magnitude to each vector. Recognize the three essential properties of a norm: positive definiteness, meaning that only the zero vector has zero length; absolute homogeneity, meaning that multiplying a vector by a scalar changes its length by a factor equal to the absolute value of that scalar; and the triangle inequality, meaning that the length of the sum of two vectors cannot exceed the sum of their individual lengths. Use worked examples to practice calculating the Euclidean norm by taking the square root of the sum of squared vector components and the Manhattan norm by adding the absolute values of vector components. Understand how both norms satisfy the required properties and how different norms can assign different lengths to the same vector without changing the underlying vector space.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
A normed vector space is a vector space equipped with a norm, which is a function that measures the length or magnitude of each vector. A norm must satisfy three properties: **positive definiteness**, meaning the length of every vector is nonnegative and only the zero vector has length zero; **absolute homogeneity**, meaning scaling a vector by a number scales its length by the absolute value of that number; and the **triangle inequality**, meaning the length of a sum is never more than the sum of the lengths. These three rules make the norm behave like ordinary length or distance.

In general, a normed vector space is a pair \((V,\|\cdot\|)\), where \(V\) is a vector space and \(\|\cdot\|\) is a norm on \(V\). For all vectors \(u,v\in V\) and all scalars \(c\), the norm satisfies

\[
\|u\|\ge 0, \qquad \|u\|=0 \text{ if and only if } u=0,
\]

\[
\|c\,u\|=|c|\,\|u\|,
\]

\[
\|u+v\|\le \|u\|+\|v\|.
\]

Here \(\|u\|\) denotes the norm (length) of the vector \(u\). The three lines above are, in order, positive definiteness, absolute homogeneity, and the triangle inequality.

**Example 1: A vector space with the Euclidean norm.** Take the space \(\mathbb{R}^2\) of ordered pairs of real numbers, such as \(u=(3,4)\). The Euclidean norm measures the ordinary straight-line length of the vector:

\[
\|u\|=\sqrt{x^2+y^2} \quad \text{for } u=(x,y).
\]

For \(u=(3,4)\),

\[
\|u\|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.
\]

This norm satisfies the three properties. Positive definiteness holds because a square root of a sum of squares is never negative and is zero only when both components are zero. Absolute homogeneity holds because

\[
\|c\,u\|=\sqrt{(cx)^2+(cy)^2}=|c|\sqrt{x^2+y^2}=|c|\,\|u\|.
\]

The triangle inequality holds because the straight-line length of a sum of two vectors is never longer than going along one vector and then the other—this is the ordinary geometric triangle inequality.

**Example 2: A vector space with the Manhattan norm.** Again take \(\mathbb{R}^2\), but now measure length by adding the absolute values of the components. This is called the Manhattan norm (or taxicab norm):

\[
\|u\|_1=|x|+|y| \quad \text{for } u=(x,y).
\]

For \(u=(3,4)\),

\[
\|u\|_1=|3|+|4|=3+4=7.
\]

This norm also satisfies the three properties. Positive definiteness holds because a sum of absolute values is never negative and is zero only when both components are zero. Absolute homogeneity holds because

\[
\|c\,u\|_1=|cx|+|cy|=|c|(|x|+|y|)=|c|\,\|u\|_1.
\]

The triangle inequality holds because for any real numbers \(x_1,x_2,y_1,y_2\),

\[
|x_1+x_2|+|y_1+y_2|\le |x_1|+|x_2|+|y_1|+|y_2|,
\]

which is the ordinary absolute-value triangle inequality applied to each component. Geometrically, this norm measures distance as if you could only travel along horizontal and vertical streets, like a taxicab in a city grid.
[/detailed-explanation]







[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
