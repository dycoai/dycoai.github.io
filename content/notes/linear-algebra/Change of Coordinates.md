+++
title = "Change of Coordinates"
description = ""
date = 2026-12-26T09:48:59-08:00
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
variation = "procedure"
subjects = ["linear-algebra","geometry","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand how to perform a change of coordinates by rewriting the same point or vector with respect to a different basis or coordinate system—writing the new basis directions in terms of the old ones, setting the old representation equal to the new representation with unknown coefficients, solving for those coefficients, and checking that substituting them back reproduces the original vector—so the object itself does not change while its numerical description does, as shown through a worked example converting standard coordinates \((5, 7)\) to \((6, -1)\) in the basis \((1, 1), (1, -1)\) and one converting coordinates \((4, -2)\) in the basis \((2, 1), (1, 3)\) back to standard coordinates \((6, -2)\).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A change of coordinates is the process of rewriting the same point or vector in terms of a different coordinate system or basis, so the object itself does not move but its numerical description changes. The procedure is to express the new coordinate directions as combinations of the old ones, set the old representation equal to the new representation with unknown coefficients, solve for those coefficients, and check that substituting them back reproduces the original vector. The purpose is to choose coordinates in which a problem is simpler, such as aligning axes with a geometric figure or using a basis adapted to a set of vectors, and the same point or vector is represented with respect to different bases while its geometric meaning stays the same.

**Worked example 1: changing the coordinates of a point from the standard basis to a new basis in the plane.** 

In the standard basis \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\), a point has coordinates \((5, 7)\). Use the new basis \(v_1 = (1, 1)\) and \(v_2 = (1, -1)\) and find the coordinates of the same point in this new basis.

Step 1 — Write the new basis in terms of the standard basis. The vectors are \(v_1 = (1, 1)\) and \(v_2 = (1, -1)\), and a point with new coordinates \((c_1, c_2)\) has standard representation

\[
(c_1, c_2)_{\text{new}} \longleftrightarrow c_1 v_1 + c_2 v_2 = c_1(1, 1) + c_2(1, -1)
\]

Step 2 — Set the new representation equal to the given standard coordinates. The point \((5, 7)\) must satisfy

\[
c_1(1, 1) + c_2(1, -1) = (5, 7)
\]

which gives the two equations \(c_1 + c_2 = 5\) for the first component and \(c_1 - c_2 = 7\) for the second component.

Step 3 — Solve the system for the new coordinates. Adding the two equations gives \(2c_1 = 12\), so \(c_1 = 6\), and subtracting the second from the first gives \(2c_2 = -2\), so \(c_2 = -1\).

Step 4 — Check the result. Substituting back gives \(6(1, 1) + (-1)(1, -1) = (6, 6) + (-1, 1) = (5, 7)\), which matches the original point, so the same point has coordinates

\[
(6, -1)_{\text{new}}
\]

in the new basis, showing that the point is unchanged while its numerical description changed from \((5, 7)\) to \((6, -1)\).

**Worked example 2: changing coordinates of a vector from a nonstandard basis back to the standard basis.** 

In a basis \(w_1 = (2, 1)\) and \(w_2 = (1, 3)\), a vector has coordinates \((4, -2)\). Find its coordinates in the standard basis \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\).

Step 1 — Write the vector as a combination of the basis vectors. The vector with coordinates \((4, -2)\) in the \(w\)-basis is

\[
4w_1 + (-2)w_2 = 4(2, 1) - 2(1, 3)
\]

Step 2 — Compute each term:

\[
4(2, 1) = (8, 4) \qquad \text{and} \qquad -2(1, 3) = (-2, -6)
\]

Step 3 — Add the terms to obtain the standard coordinates:

\[
(8, 4) + (-2, -6) = (6, -2)
\]

so the vector has standard coordinates \((6, -2)\).

Step 4 — Check the result by recovering the original coordinates. Solving \(c_1(2, 1) + c_2(1, 3) = (6, -2)\) gives the equations \(2c_1 + c_2 = 6\) and \(c_1 + 3c_2 = -2\); multiplying the second by 2 gives \(2c_1 + 6c_2 = -4\), and subtracting the first gives \(5c_2 = -10\), so \(c_2 = -2\) and then \(c_1 = 4\), which matches the original coordinates \((4, -2)\) in the \(w\)-basis. The vector itself is the same geometric arrow, represented as \((4, -2)\) in the \(w\)-basis and as \((6, -2)\) in the standard basis.

In both examples the same point or vector was represented in two different coordinate systems, and the change of coordinates was carried out by writing the new basis in terms of the old one, setting the two representations equal, and solving for the unknown coordinates. The point \((5, 7)\) became \((6, -1)\) in the basis \((1, 1), (1, -1)\), and the vector \((4, -2)\) in the basis \((2, 1), (1, 3)\) became \((6, -2)\) in the standard basis, with a check confirming that the original representation was recovered. The object itself did not change; only its numerical description with respect to the chosen basis changed, and the choice of basis can make a problem easier by aligning coordinates with the geometry. When the basis vectors and the system of equations are handled carefully, a change of coordinates is performed accurately and the same vector or point is represented correctly in the new coordinate system.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
