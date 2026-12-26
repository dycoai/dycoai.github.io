+++
title = "Coordinate Vectors"
description = ""
date = 2026-12-26T09:51:05-08:00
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
Understand what a coordinate vector is—for a vector \( v \) relative to an ordered basis \( B = \{b_1, b_2, \ldots, b_n\} \), the coordinate vector \( [v]_B \) is the list of coefficients \( (c_1, c_2, \ldots, c_n) \) in the expression \( v = c_1 b_1 + c_2 b_2 + \cdots + c_n b_n \), listed in the order of the basis vectors—and how the coordinate vector depends on the chosen ordered basis, so the same vector has different coordinate vectors in different bases while the vector itself remains unchanged, as shown through examples of the vector \( v = (5, 7) \) having coordinate vector \( (6, -1) \) in the basis \( \{(1, 1), (1, -1)\} \) and \( (5, 7) \) in the standard basis.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A coordinate vector of a vector \(v\) relative to an ordered basis \(B = \{b_1, b_2, \ldots, b_n\}\) is the list of coefficients that express \(v\) as a linear combination of the basis vectors, written in general mathematical representation as

\[
[v]_B = \begin{pmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{pmatrix} \qquad \text{where} \qquad v = c_1 b_1 + c_2 b_2 + \cdots + c_n b_n
\]

The coordinates are the coefficients \(c_1, c_2, \ldots, c_n\) in that linear combination, listed in the order of the basis vectors, and the coordinate vector depends on the chosen ordered basis, so the same vector has different coordinate vectors in different bases. The vector \(v\) itself is the geometric object, while \([v]_B\) is its numerical description relative to \(B\), and the order of the basis vectors matters because permuting the basis permutes the coordinates.

**Example 1: the coordinate vector of a vector in a nonstandard basis of the plane.** Consider the ordered basis \(B = \{b_1, b_2\}\) with \(b_1 = (1, 1)\) and \(b_2 = (1, -1)\), and the vector \(v = (5, 7)\). Find the coordinate vector \([v]_B\).

Step 1 — Write the linear combination with unknown coefficients. The coordinate vector has the form

\[
[v]_B = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}
\]

where \(c_1 b_1 + c_2 b_2 = v\), so

\[
c_1(1, 1) + c_2(1, -1) = (5, 7)
\]

Step 2 — Write the system of equations from the components. The first components give \(c_1 + c_2 = 5\), and the second components give \(c_1 - c_2 = 7\).

Step 3 — Solve the system. Adding the equations gives \(2c_1 = 12\), so \(c_1 = 6\), and substituting back gives \(6 + c_2 = 5\), so \(c_2 = -1\).

Step 4 — Write and check the coordinate vector. The coordinate vector is

\[
[v]_B = \begin{pmatrix} 6 \\ -1 \end{pmatrix}
\]

and checking gives \(6(1, 1) + (-1)(1, -1) = (6, 6) + (-1, 1) = (5, 7) = v\), confirming that the coordinates are the coefficients in the linear combination of the basis vectors.

**Example 2: the same vector in the standard basis and the effect of changing the basis.** Using the same vector \(v = (5, 7)\), find its coordinate vector in the standard basis \(E = \{e_1, e_2\}\) with \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\), and compare it with the result from Example 1.

Step 1 — Write the linear combination in the standard basis. The coordinate vector is

\[
[v]_E = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}
\]

where \(c_1(1, 0) + c_2(0, 1) = (5, 7)\).

Step 2 — Read the coefficients directly from the components. The first component gives \(c_1 = 5\) and the second gives \(c_2 = 7\), so

\[
[v]_E = \begin{pmatrix} 5 \\ 7 \end{pmatrix}
\]

Step 3 — Compare the two coordinate vectors. The same vector \(v = (5, 7)\) has coordinate vector \((5, 7)\) in the standard basis \(E\) and coordinate vector \((6, -1)\) in the basis \(B = \{(1, 1), (1, -1)\}\), so the coordinate vector is not an intrinsic property of \(v\) alone but depends on the ordered basis chosen. In the standard basis the coordinates coincide with the components of the vector, while in a nonstandard basis the coordinates are the coefficients that must be used with that basis to produce the same vector, and the order of the basis vectors determines the order of the entries in the coordinate vector.

In both examples the coordinate vector listed the coefficients in the expression of the vector as a linear combination of the ordered basis vectors. For the basis \(B = \{(1, 1), (1, -1)\}\) the coordinate vector of \(v = (5, 7)\) was \((6, -1)\), because \(6(1, 1) + (-1)(1, -1) = (5, 7)\), while for the standard basis \(E = \{(1, 0), (0, 1)\}\) the coordinate vector was \((5, 7)\), because \(5(1, 0) + 7(0, 1) = (5, 7)\). The vector itself was unchanged, and only its numerical description relative to the chosen ordered basis differed, showing that coordinate vectors are basis-dependent and that the order of the basis vectors fixes the order of the coordinates. When the basis and the linear combination are set up correctly, the coordinate vector of any vector is found accurately and its relationship to the vector and basis is clear.
[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
