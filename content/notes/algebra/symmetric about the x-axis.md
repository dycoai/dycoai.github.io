+++
title = "Symmetric About the X-Axis"
description = ""
date = 2026-12-08T16:47:50-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "characteristics"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Define symmetry about the x-axis, illustrate with a simple example, and state the conditions for this symmetry.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A graph is symmetric about the x-axis when reflecting it over the horizontal axis leaves it unchanged, meaning every point \( (x, y) \) on the graph has a matching point \( (x, -y) \) also on the graph. Algebraically, this means replacing \( y \) with \( -y \) in the equation produces an equivalent equation, so the equation is unchanged when \( y \) changes sign. Visually, the top half of the graph is a mirror image of the bottom half across the x-axis. A key consequence is that a graph symmetric about the x-axis cannot be the graph of a function unless it is a single point, because a function allows only one output per input, while this symmetry pairs each nonzero output with its opposite.

A simple example is the equation \( x = y^2 \), which is a sideways parabola opening to the right. Checking the rule, replacing \( y \) with \( -y \) gives \( x = (-y)^2 = y^2 \), which is the same equation, so the graph is symmetric about the x-axis. Concretely, the point \( (4, 2) \) is on the graph, and its mirror partner \( (4, -2) \) is also on the graph, since

\[
(-2)^2 = 4
\]

Both points share the same x-value but have opposite y-values, exactly as the definition requires. Note that this graph fails the vertical line test, which is why it is a relation rather than a function.

The symmetry rule holds for any equation in \( x \) and \( y \) in which replacing \( y \) with \( -y \) leaves the equation unchanged; this happens exactly when every appearance of \( y \) is raised to an even power or otherwise paired so that its sign does not matter. The rule does not depend on \( x \), which may appear with any exponents or signs. A graph symmetric about the x-axis is never the graph of a function with nonzero outputs, since the paired points \( (x, y) \) and \( (x, -y) \) violate the one-output rule; the only exception is a graph lying entirely on the x-axis, where \( y = 0 \) and its opposite coincide. Points on the x-axis are fixed by the reflection because negating zero changes nothing. This symmetry is distinct from y-axis symmetry, which pairs \( (x, y) \) with \( (-x, y) \), and from origin symmetry, which pairs \( (x, y) \) with \( (-x, -y) \).
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
