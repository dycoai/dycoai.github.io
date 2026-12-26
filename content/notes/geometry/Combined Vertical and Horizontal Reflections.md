+++
title = "Combined Vertical and Horizontal Reflections"
description = ""
date = 2026-12-26T11:49:01-08:00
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
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how combined vertical and horizontal reflections of a function graph are produced—replacing the output by its negative for a vertical reflection \( y = -f(x) \) across the horizontal axis, replacing the input by its negative for a horizontal reflection \( y = f(-x) \) across the vertical axis, and applying both for the combined reflection \( y = -f(-x) \) that moves each point \( (x, y) \) to \( (-x, -y) \), a \( 180^\circ \) rotation about the origin—and how the symmetry of the original function determines how the reflections combine, as shown through worked examples of an even parabola, where the horizontal reflection leaves the graph unchanged, and an odd cubic, where the vertical and horizontal reflections coincide and the combined reflection returns the original graph.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Combined vertical and horizontal reflections of a function graph are obtained by reflecting the graph across the horizontal axis and across the vertical axis, either one after the other or both at once, and they are written in general mathematical forms as

\[
y = -f(x), \qquad y = f(-x), \qquad \text{and} \qquad y = -f(-x)
\]

where \(y = -f(x)\) is a vertical reflection that replaces each output \(y\) by \(-y\) and flips the graph across the horizontal axis, \(y = f(-x)\) is a horizontal reflection that replaces each input \(x\) by \(-x\) and flips the graph across the vertical axis, and \(y = -f(-x)\) applies both reflections so that each point \((x, y)\) moves to \((-x, -y)\), a rotation of the graph by \(180^\circ\) about the origin. A vertical reflection changes the sign of the outputs and turns peaks into valleys and rising portions into falling portions, a horizontal reflection mirrors the graph left to right so that the domain is reflected across \(x = 0\), and the combined reflection does both at once while preserving the shape of the graph.

**Worked example 1: combined reflections of the parabola \(f(x) = x^2 - 3\).** Begin with the graph of

\[
f(x) = x^2 - 3
\]

which is a parabola opening upward with vertex at \((0, -3)\) and passing through \((\pm 2, 1)\). Apply the vertical reflection \(y = -f(x)\), the horizontal reflection \(y = f(-x)\), and the combined reflection \(y = -f(-x)\), and label the graphs.

Step 1 — Apply the vertical reflection. Replacing \(f(x)\) by its negative gives

\[
y = -f(x) = -(x^2 - 3) = -x^2 + 3
\]

which flips the parabola across the horizontal axis so that it opens downward with vertex at \((0, 3)\), and the point \((2, 1)\) moves to \((2, -1)\). Label this graph \(y = -f(x)\) and note that peaks and valleys have been exchanged.

Step 2 — Apply the horizontal reflection to the original function. Replacing \(x\) by \(-x\) gives

\[
y = f(-x) = (-x)^2 - 3 = x^2 - 3 = f(x)
\]

so the original parabola is unchanged because it is symmetric about the vertical axis; every point \((x, y)\) on the graph is matched by \((-x, y)\) already on the graph, and the vertical-axis reflection leaves the graph coincident with itself.

Step 3 — Apply the combined reflection. Replacing both the input and the output gives

\[
y = -f(-x) = -((-x)^2 - 3) = -x^2 + 3
\]

which coincides with the vertical reflection because the horizontal reflection left the graph unchanged. The vertex moves from \((0, -3)\) to \((0, 3)\) and the opening flips downward, and the point \((2, 1)\) moves to \((-2, -1)\), a \(180^\circ\) rotation that happens to land on the same downward parabola. Label the graph \(y = -f(-x)\) and note that the original and combined graphs are mirror images across the horizontal axis.

**Worked example 2: combined reflections of the cubic \(f(x) = x^3 - 2x\).** Begin with the graph of

\[
f(x) = x^3 - 2x
\]

which passes through the origin and the points \((2, 4)\), \((-2, -4)\), and has the odd symmetry \(f(-x) = -f(x)\). Apply the vertical reflection, the horizontal reflection, and the combined reflection, and label the graphs.

Step 1 — Apply the vertical reflection:

\[
y = -f(x) = -(x^3 - 2x) = -x^3 + 2x
\]

which flips the graph across the horizontal axis, moving the point \((2, 4)\) to \((2, -4)\) and the point \((-2, -4)\) to \((-2, 4)\). Label this graph \(y = -f(x)\).

Step 2 — Apply the horizontal reflection:

\[
y = f(-x) = (-x)^3 - 2(-x) = -x^3 + 2x
\]

which flips the graph across the vertical axis, moving \((2, 4)\) to \((-2, 4)\) and \((-2, -4)\) to \((2, -4)\). Because the cubic is an odd function, the horizontal reflection produces exactly the same graph as the vertical reflection, so \(f(-x) = -f(x)\) and the two labels refer to the same curve.

Step 3 — Apply the combined reflection:

\[
y = -f(-x) = -((-x)^3 - 2(-x)) = -(-x^3 + 2x) = x^3 - 2x = f(x)
\]

which returns the original graph, because reflecting an odd-symmetric graph across both axes produces the graph itself. The point \((2, 4)\) moves to \((-2, -4)\), which is already a point on the original graph, and \((-2, -4)\) moves to \((2, 4)\), confirming that the \(180^\circ\) rotation about the origin leaves the graph unchanged. Label the combined graph \(y = -f(-x)\) and note that it coincides with the original graph \(y = f(x)\).

In both examples the vertical reflection replaced each output by its negative and flipped the graph across the horizontal axis, the horizontal reflection replaced each input by its negative and flipped the graph across the vertical axis, and the combined reflection moved each point \((x, y)\) to \((-x, -y)\). For the even parabola \(f(x) = x^2 - 3\) the horizontal reflection left the graph unchanged, so the combined reflection coincided with the vertical reflection and produced the downward parabola \(y = -x^2 + 3\). For the odd cubic \(f(x) = x^3 - 2x\) the vertical and horizontal reflections produced the same curve, and the combined reflection returned the original graph because rotating an odd-symmetric graph by \(180^\circ\) about the origin reproduces it. The symmetry of the original function therefore determines how the reflections combine, and the labels on the graphs show which reflected version each equation represents. When the vertical and horizontal reflections are applied and compared, the combined reflections of a function graph are determined accurately and the symmetry of the function is revealed.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
