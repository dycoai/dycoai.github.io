+++
title = "Common Vertex"
description = ""
date = 2026-12-27T06:19:56-08:00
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
subjects = ["geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what a common vertex is—a single point \\(V\\) that serves as the vertex of two or more geometric figures or components of the same figure, such as the corner of an angle or the apex of a cone. Recognize that sharing a common vertex requires the figures to share exactly the same vertex point, regardless of whether they have identical shapes, share additional geometric features, or overlap elsewhere. Understand how a common vertex can establish relationships between geometric figures and connect separate components into a single geometric object, as shown through examples of two angles sharing a vertex and a common side, and two conical surfaces sharing an apex to form the two nappes of a double cone.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A common vertex is a single point that serves as the vertex for two or more geometric figures or for parts of the same figure. A vertex is a special point of a figure, such as a corner where two sides meet or the fixed apex of a cone, and saying the vertex is common means the figures share that exact same point rather than merely having vertices that happen to be close together. In symbols, if figure $F_1$ has vertex $V$ and figure $F_2$ also has vertex $V$, then $V$ is a common vertex, and the two figures meet at that point. Sharing a vertex does not require the figures to be otherwise identical or even to overlap along any other point; it only requires that the same point plays the vertex role for both. The idea is useful because shared vertices often create relationships between angles, sides, or surfaces, and they let several figures be built from a single anchor point.

**Example 1: two angles sharing a vertex.** Suppose two angles, $\angle ABC$ and $\angle DBC$, are drawn in a plane. The first angle has its vertex at $B$, with sides $BA$ and $BC$, and the second angle also has its vertex at $B$, with sides $BD$ and $BC$. The point $B$ is the vertex of both angles, so $B$ is their common vertex. The two angles also share the side $BC$, which is a common side radiating from that shared vertex; the point $B$ is where the two angle arms meet, and every angle measurement is taken around that same point. In notation, both angles can be written with $B$ in the middle,

$$
\angle ABC \quad \text{and} \quad \angle DBC
$$

which signals that $B$ is the corner for each. Sharing a common vertex allows the angles to be arranged around the same point. If the ray $\overrightarrow{BC}$ lies in the interior of $\angle ABD$, the angle addition postulate gives

$$
m\angle ABD = m\angle ABC + m\angle CBD
$$

However, angles do not need to share a common vertex for their measures to be compared. The angle addition relationship applies because of the interior-ray condition, not merely because the vertex is shared.

**Example 2: two cones sharing a vertex.** Suppose two cones are placed tip to tip so that the apex of the upper cone and the apex of the lower cone are the same point, say the origin $(0, 0, 0)$. The upper cone might be described by

$$
z^2 = x^2 + y^2 \quad \text{with } z \geq 0
$$

and the lower cone by the same equation with $z \leq 0$. Both surfaces have their apex at $(0, 0, 0)$, so that point is their common vertex, and together they form the two nappes of a single double cone. Each cone's generators pass through that same point, which is exactly what makes the apex common to both. By contrast, two cones placed side by side with apexes at $(0, 0, 0)$ and $(3, 0, 0)$ do not share a vertex, even though they have the same shape, because their apexes are different points. This shows that a common vertex is about identity of the point, not similarity of the figures, and that sharing it can join separate pieces into one connected geometric object.
[/detailed-explanation]




[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
