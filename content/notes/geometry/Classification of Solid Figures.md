+++
title = "Classification of Solid Figures"
description = ""
date = 2026-12-28T09:09:58-08:00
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
subjects = ["geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how solid figures are classified by the kinds of surfaces they have, the shapes of those surfaces, and their numbers of faces, edges, and vertices—recognizing that a polyhedron has a boundary made entirely of flat polygonal faces, while a solid with at least one curved surface (such as a cylinder, cone, or sphere) is not a polyhedron. Distinguish among the main classes of polyhedra: prisms, which have two parallel congruent polygonal bases joined by parallelogram lateral faces; pyramids, which have one polygonal base with triangular sides meeting at a single vertex; and Platonic solids, which are convex polyhedra with congruent regular polygonal faces and the same number of faces meeting at every vertex. Understand Euler's formula \(V - E + F = 2\) for convex polyhedra, where \(V\) is vertices, \(E\) is edges, and \(F\) is faces, and recognize that it applies to convex polyhedra and serves only as a consistency check on a count of parts rather than a classification test. Apply the classification procedure by first deciding whether the boundary is entirely flat (polyhedron) or includes a curved surface, then identifying whether the solid has two parallel congruent polygonal bases joined by parallelogram lateral faces (prism), one base with triangular sides meeting at a vertex (pyramid), or convex congruent regular faces with uniform vertices (Platonic solid), and finally, for convex polyhedra, counting \(V\), \(E\), and \(F\) and verifying \(V - E + F = 2\) as a consistency check.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solid figures are classified by the kinds of surfaces they have, the shapes of those surfaces, and how many faces, edges, and vertices they possess. A polyhedron is a three-dimensional solid whose boundary consists entirely of flat polygonal faces, whereas a solid with at least one curved surface is not a polyhedron: a cylinder has two parallel circular bases joined by a curved surface, a cone has one circular base tapering to a single vertex, and a sphere has a single completely curved surface with no faces, edges, or vertices. Among polyhedra, the main classes are prisms, which have two parallel congruent polygonal bases and flat sides joining corresponding sides of the bases; pyramids, which have one polygonal base and triangular sides meeting at a single vertex; and the Platonic solids, which are convex polyhedra whose faces are congruent regular polygons, with the same number of faces meeting at every vertex. A key tool is Euler's formula for convex polyhedra,

\[
V - E + F = 2,
\]

where \(V\) is the number of vertices, \(E\) the number of edges, and \(F\) the number of faces; it serves as a consistency check on a proposed count of parts, but it does not by itself determine the classification.

**Example 1: Classifying a rectangular box.** Suppose a solid has six flat faces, all rectangles, with opposite faces congruent and parallel. Because its boundary consists entirely of flat polygonal faces, it is a polyhedron; because it has two parallel congruent bases (take the top and bottom rectangles as bases) and rectangular sides joining corresponding sides of the bases, it is a prism, specifically a rectangular prism. Count its parts: it has \(V = 8\) vertices, \(E = 12\) edges, and \(F = 6\) faces. Checking Euler's formula,

\[
V - E + F = 8 - 12 + 6 = 2,
\]

which is consistent with the count. The classification comes from the flat rectangular faces and the two parallel congruent bases; if all six faces were squares, it would be a cube, a special rectangular prism and one of the Platonic solids.

**Example 2: Classifying a square pyramid.** Suppose a solid has one square base and four triangular faces that meet at a single point above the base. Because all faces are flat polygons, it is a polyhedron; because it has one base and triangular sides meeting at one vertex, it is a pyramid, specifically a square pyramid. Count its parts: it has \(V = 5\) vertices (four on the base plus the apex), \(E = 8\) edges (four base edges plus four sloping edges), and \(F = 5\) faces (one square plus four triangles). Checking Euler's formula,

\[
V - E + F = 5 - 8 + 5 = 2,
\]

so the count is consistent. It is not a Platonic solid, because its faces are not all congruent regular polygons and the vertices do not all have the same number of faces meeting at them.

**Example 3: Classifying a cylinder.** Suppose a solid has two congruent parallel circular bases joined by a smoothly curved side. Because it has a curved surface, it is not a polyhedron and Euler's formula does not apply in the same way. Its flat parts are the two circular bases, it has no vertices, and its curved side is not a polygonal face; it is classified as a cylinder. If the circular bases were replaced by congruent parallel polygonal bases and the curved lateral surface were replaced by rectangular faces joining corresponding sides of the bases, the resulting solid would be a right prism.

**Example 4: Classifying a regular tetrahedron.** Suppose a solid has four faces, each an identical equilateral triangle, with exactly three faces meeting at every vertex. Because its boundary consists entirely of flat polygonal faces, it is a polyhedron; because it is convex, its faces are congruent regular polygons, and the same number of faces meets at every vertex, it is one of the Platonic solids, specifically a regular tetrahedron. Count its parts: \(V = 4\), \(E = 6\), and \(F = 4\), and

\[
V - E + F = 4 - 6 + 4 = 2,
\]

consistent with the count. By contrast, a triangular bipyramid can have six congruent equilateral triangular faces but is not a Platonic solid, because different numbers of faces meet at different vertices; similarly, a cube and a regular octahedron both satisfy Euler's formula, with \(8 - 12 + 6 = 2\) and \(6 - 12 + 8 = 2\), yet they are different polyhedra, showing that the formula is only a consistency check and not a classification test.

In all these examples, the classification procedure is the same: first decide whether the solid's boundary consists entirely of flat polygonal faces (a polyhedron) or includes a curved surface; then, for polyhedra, check whether it has two parallel congruent polygonal bases with flat sides joining corresponding sides (a prism) or one polygonal base with triangular sides meeting at a vertex (a pyramid), and whether it is convex with congruent regular polygonal faces and the same number of faces meeting at every vertex (a Platonic solid); finally, count the vertices, edges, and faces and use Euler's formula \(V - E + F = 2\) as a consistency check for convex polyhedra, determining the actual classification from the geometric properties of the solid.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
