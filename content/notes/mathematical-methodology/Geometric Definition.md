+++
title = "Geometric Definition"
description = ""
date = 2026-12-26T09:08:47-08:00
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
subjects = ["mathematical-methodology","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what a geometric definition is—a characterization of a mathematical object by the geometric properties and relationships it must satisfy, usually conditions on distances, angles, incidence, or symmetry, so that an object belongs to the defined class exactly when it meets every stated condition—and how such a definition becomes a precise criterion for testing whether a figure is an example of the object and for deriving its other properties, as shown through the geometric definitions of a parabola (points equidistant from a focus and a directrix) and an ellipse (points whose distances to two foci sum to a constant greater than the distance between the foci).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A geometric definition characterizes a mathematical object by stating the geometric properties and relationships that the object must satisfy, rather than by listing points or giving a formula alone. The defining properties are usually conditions on distances, angles, incidence, or symmetry, and an object belongs to the defined class exactly when it meets every stated condition. A geometric definition therefore turns a geometric description into a precise criterion that can be used to test whether a given figure is an example of the object and to derive its other properties from the defining conditions.

**Example 1: the geometric definition of a parabola.** A parabola is defined geometrically as the set of all points in a plane that are equidistant from a fixed point called the focus and a fixed line called the directrix, where the focus does not lie on the directrix. If \(P\) is a point on the parabola, \(F\) is the focus, and \(D\) is the foot of the perpendicular from \(P\) to the directrix, then the defining condition is

\[
|PF| = |PD|
\]

This distance condition characterizes the parabola completely: every point satisfying it lies on the parabola, and every point on the parabola satisfies it. For the parabola \(y = x^2/4\), the focus is at \((0, 1)\) and the directrix is the line \(y = -1\), and the vertex \((0, 0)\) is equidistant from both, since its distance to the focus is 1 and its distance to the directrix is also 1; the point \((4, 4)\) satisfies \(|PF| = \sqrt{16 + 9} = 5\) and \(|PD| = 4 - (-1) = 5\), confirming that the distance condition defines the curve and determines its shape.

**Example 2: the geometric definition of an ellipse.** An ellipse is defined geometrically as the set of all points in a plane such that the sum of the distances from the point to two fixed points, called the foci, is a constant greater than the distance between the foci. If \(P\) is a point on the ellipse and the foci are \(F_1\) and \(F_2\), the defining condition is

\[
|PF_1| + |PF_2| = 2a
\]

where \(2a\) is the constant sum and \(2a > |F_1F_2|\). This condition characterizes the ellipse completely and determines its shape and size from the foci and the constant sum. For the ellipse with foci at \((4, 0)\) and \((-4, 0)\) and constant sum \(2a = 10\), the vertex \((5, 0)\) satisfies \(|PF_1| + |PF_2| = 1 + 9 = 10\), and the point \((0, 3)\) satisfies \(|PF_1| = 5\) and \(|PF_2| = 5\), giving \(5 + 5 = 10\), so both points lie on the ellipse and the distance condition defines the curve and fixes its axes.

In both examples the geometric definitions stated distance conditions that characterized the objects completely: the parabola by the equality of the distances from each point to the focus and the directrix, and the ellipse by the constant sum of the distances from each point to the two foci. These conditions were sufficient to test whether specific points belonged to the objects and to determine their shapes and key features such as the vertex, foci, and axes. A geometric definition therefore works by specifying the geometric properties and relationships that an object must satisfy, and every object in the defined class meets those properties while every object meeting them belongs to the class. When the defining conditions are applied, geometric objects are characterized precisely and their properties are derived from the definitions.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
