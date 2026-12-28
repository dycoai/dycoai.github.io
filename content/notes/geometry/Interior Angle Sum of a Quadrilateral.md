+++
title = "Interior Angle Sum of a Quadrilateral"
description = ""
date = 2026-12-28T07:14:52-08:00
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
variation = "theorem"
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that the interior angles of any simple quadrilateral always add up to 360° because a diagonal splits it into two triangles of 180° each, and learn to use this rule by setting the sum of the four interior angle measures equal to 360° and solving for the unknown—for example, if three angles are 85°, 95°, and 110°, the fourth is 360° − 290° = 70°, and if the angles are x, 2x, 3x, and 4x, then 10x = 360°, so x = 36° and the largest angle is 144°.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The interior angle sum theorem for quadrilaterals states that the sum of the four interior angles of any simple quadrilateral in Euclidean geometry is always \(360^\circ\). In general mathematical form, if the four interior angles are \(A\), \(B\), \(C\), and \(D\), then

\[
A + B + C + D = 360^\circ.
\]

The reason the sum is constant is that any simple quadrilateral can be split into two triangles by drawing a single diagonal between two opposite vertices. Each triangle has interior angles summing to \(180^\circ\), and the two triangles together use exactly the four interior angles of the quadrilateral, so the total is \(180^\circ + 180^\circ = 360^\circ\).

**Example 1: Finding a missing angle when three are known.** Suppose a quadrilateral has three interior angles of \(85^\circ\), \(95^\circ\), and \(110^\circ\), and we want the fourth angle \(D\). Start with the theorem:

\[
A + B + C + D = 360^\circ.
\]

Substitute the three known angles:

\[
85^\circ + 95^\circ + 110^\circ + D = 360^\circ.
\]

Add the known angles:

\[
290^\circ + D = 360^\circ.
\]

Subtract \(290^\circ\) from both sides:

\[
D = 360^\circ - 290^\circ = 70^\circ.
\]

So the fourth angle is \(70^\circ\).

**Example 2: Finding a missing angle expressed in terms of \(x\).** Suppose a quadrilateral has interior angles \(x\), \(2x\), \(3x\), and \(4x\), and we want the value of \(x\) and the largest angle. Apply the theorem:

\[
x + 2x + 3x + 4x = 360^\circ.
\]

Combine like terms on the left:

\[
10x = 360^\circ.
\]

Divide both sides by \(10\):

\[
x = 36^\circ.
\]

The largest angle is \(4x\), so we compute

\[
4x = 4(36^\circ) = 144^\circ.
\]

Thus \(x = 36^\circ\), and the four angles are \(36^\circ\), \(72^\circ\), \(108^\circ\), and \(144^\circ\), which indeed add to \(360^\circ\). In both examples, the key step is to set the sum of the four angles equal to \(360^\circ\) and then solve for the unknown.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
