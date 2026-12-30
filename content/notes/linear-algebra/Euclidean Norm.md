+++
title = "Euclidean Norm"
description = ""
date = 2026-12-30T08:50:34+08:00
draft = false
author = ""
author_url = ""
authors = []
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["linear-algebra","geometry","optimization","machine-learning","neural-network"]
math = true
related_topics = []
+++




[learning-task title="Learning Task"]
Understand that the Euclidean norm of a real vector \(v = (v_1, v_2, \ldots, v_n)\) is a measure of its length, given by \(\|v\| = \sqrt{v_1^2 + v_2^2 + \cdots + v_n^2} = \sqrt{\sum_{i=1}^{n} v_i^2}\)—you square each component, add all the squares, and take the square root of the total, which geometrically gives the straight-line distance from the origin to the point whose coordinates are the components of the vector. Apply the procedure by squaring each component, adding all the squares, and taking the square root of the total to obtain the length of the vector.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The Euclidean norm of a real vector is a measure of its length, computed by taking the square root of the sum of the squares of its components. In general mathematical form, if \(v = (v_1, v_2, \ldots, v_n)\) is a vector with \(n\) real components, then its Euclidean norm, written \(\|v\|\), is

\[
\|v\| = \sqrt{v_1^2 + v_2^2 + \cdots + v_n^2} = \sqrt{\sum_{i=1}^{n} v_i^2}.
\]

In words, you square each component, add all the squares, and take the square root of the total; geometrically, this gives the straight-line distance from the origin to the point whose coordinates are the components of the vector, which is why it is interpreted as the length of the vector.

**Example 1: Euclidean norm of a two-dimensional vector.** Suppose

\[
v = (3, 4).
\]

First square each component:

\[
3^2 = 9, \qquad 4^2 = 16.
\]

Add the squares:

\[
9 + 16 = 25.
\]

Take the square root of the sum:

\[
\|v\| = \sqrt{25} = 5.
\]

So the Euclidean norm is \(5\), meaning the vector has length \(5\), which matches the familiar \(3\)-\(4\)-\(5\) right triangle.

**Example 2: Euclidean norm of a three-dimensional vector.** Suppose

\[
v = (2, -6, 3).
\]

First square each component:

\[
2^2 = 4, \qquad (-6)^2 = 36, \qquad 3^2 = 9.
\]

Add the squares:

\[
4 + 36 + 9 = 49.
\]

Take the square root of the sum:

\[
\|v\| = \sqrt{49} = 7.
\]

So the Euclidean norm is \(7\), meaning the vector has length \(7\) in three-dimensional space. In both examples, the key steps are to square each component, add all the squares, and take the square root of the total to obtain the length of the vector.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]

