+++
title = "Transformed Function"
description = ""
date = 2026-12-26T06:30:29-08:00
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
subjects = ["algebra","precalculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what a transformed function is—a function obtained from an original or parent function by applying transformations to its inputs or outputs, written in the general form \( g(x) = a \cdot f(b(x - h)) + k \), where \( a \) scales the output vertically and reflects the graph across the horizontal axis when negative, \( b \) scales the input horizontally and reflects across the vertical axis when negative, \( h \) shifts the graph horizontally, and \( k \) shifts it vertically—and explore how these parameters move, stretch, compress, or flip the graph while preserving the original function's shape and family, as shown through examples transforming a quadratic function and a square root function from their parent graphs.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A transformed function is a function obtained from an original or parent function by applying transformations to its inputs or outputs, written in general form as

\[
g(x) = a \cdot f(b(x - h)) + k
\]

where \(a\) scales the output vertically and reflects the graph across the horizontal axis when negative, \(b\) scales the input horizontally and reflects the graph across the vertical axis when negative, \(h\) shifts the graph horizontally by \(h\) units, and \(k\) shifts the graph vertically by \(k\) units. Transformations applied to the output change the graph vertically, while transformations applied to the input change the graph horizontally and in the reverse direction of the sign inside the parentheses, so the graph of \(g\) is the graph of \(f\) moved, stretched, compressed, or flipped according to these parameters. The shape and family of the original function are preserved, and the transformed graph is described by how it differs from the original.

**Example 1: a transformed quadratic function obtained from the parent \(f(x) = x^2\).** Consider the original function

\[
f(x) = x^2
\]

and the transformed function

\[
g(x) = -2(x - 3)^2 + 5
\]

Step 1 — Identify the transformation parameters. Comparing with \(a \cdot f(b(x - h)) + k\) with \(f(x) = x^2\) gives \(a = -2\), \(b = 1\), \(h = 3\), and \(k = 5\).

Step 2 — Apply the horizontal shift. The value \(h = 3\) shifts the graph 3 units to the right, moving the vertex from \((0, 0)\) to \((3, 0)\) before the other transformations.

Step 3 — Apply the vertical stretch and reflection. The factor \(a = -2\) stretches the graph vertically by a factor of 2 and reflects it downward across the horizontal axis, so the parabola opens downward and is narrower than the parent.

Step 4 — Apply the vertical shift. The value \(k = 5\) shifts the graph 5 units up, moving the vertex to \((3, 5)\).

Step 5 — Verify with a point. The parent function passes through \((1, 1)\), and the transformed function at \(x = 4\), which is 1 unit right of the new vertex, gives

\[
g(4) = -2(4 - 3)^2 + 5 = -2(1) + 5 = 3
\]

so the point \((4, 3)\) on the transformed graph corresponds to the parent point \((1, 1)\) shifted right 3, stretched and reflected to height \( -2 \), and shifted up 5, confirming the transformations.

**Example 2: a transformed square root function obtained from the parent \(f(x) = \sqrt{x}\).** Consider the original function

\[
f(x) = \sqrt{x}
\]

and the transformed function

\[
g(x) = 2\sqrt{x - 4} + 1
\]

Step 1 — Identify the transformation parameters. Comparing with \(a \cdot f(b(x - h)) + k\) with \(f(x) = \sqrt{x}\) gives \(a = 2\), \(b = 1\), \(h = 4\), and \(k = 1\).

Step 2 — Apply the horizontal shift. The value \(h = 4\) shifts the graph 4 units to the right, moving the starting point from \((0, 0)\) to \((4, 0)\).

Step 3 — Apply the vertical stretch. The factor \(a = 2\) stretches the graph vertically by a factor of 2, making the curve rise more steeply than the parent.

Step 4 — Apply the vertical shift. The value \(k = 1\) shifts the graph 1 unit up, moving the starting point to \((4, 1)\), so the domain is \(x \ge 4\) and the range is \(y \ge 1\).

Step 5 — Verify with a point. The parent function passes through \((4, 2)\), and the transformed function at \(x = 8\), which is 4 units right of the new starting point, gives

\[
g(8) = 2\sqrt{8 - 4} + 1 = 2\sqrt{4} + 1 = 2(2) + 1 = 5
\]

so the point \((8, 5)\) on the transformed graph corresponds to the parent point \((4, 2)\) shifted right 4, stretched vertically to height \(4\), and shifted up 1, confirming the transformations.

In both examples the transformed function was obtained from the original by applying the parameters \(a\), \(b\), \(h\), and \(k\), and the graph was moved, stretched, reflected, or shifted accordingly. The quadratic parent \(f(x) = x^2\) became \(g(x) = -2(x - 3)^2 + 5\), with its vertex moved to \((3, 5)\) and its opening flipped downward, while the square root parent \(f(x) = \sqrt{x}\) became \(g(x) = 2\sqrt{x - 4} + 1\), with its starting point moved to \((4, 1)\) and its curve stretched vertically. The shape and family of the original function were preserved, and each transformation changed a specific feature of the graph, such as position, orientation, width, or domain and range. When the parameters and their effects are identified, the relationship between an original function and its transformed version is understood accurately and the transformed graph is sketched with confidence.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
