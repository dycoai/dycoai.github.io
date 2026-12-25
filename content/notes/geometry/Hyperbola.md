+++
title = "Hyperbola"
description = ""
date = 2026-12-25T06:02:14-08:00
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
subjects = ["geometry","algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what a hyperbola is—the set of all points in a plane such that the absolute difference between the distances from the point to two fixed foci is a positive constant smaller than the distance between the foci—and how its standard equation forms, \( \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \) for a horizontal transverse axis and \( \frac{(y - k)^2}{a^2} - \frac{(x - h)^2}{b^2} = 1 \) for a vertical one, reveal the center \( (h, k) \), the direction of opening from which squared term is positive, the vertices at distance \( a \) from the center, the foci at distance \( c = \sqrt{a^2 + b^2} \), and the asymptotes that the two branches approach, as shown through examples of a hyperbola centered at the origin opening left and right and a shifted hyperbola opening up and down.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A hyperbola is a conic section defined geometrically as the set of all points in a plane such that the absolute difference between the distances from the point to two fixed points, called foci, is a positive constant that is smaller than the distance between the foci, and its standard equation forms are

\[
\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1
\]

for a hyperbola opening left and right with center \((h, k)\) and transverse axis horizontal, and

\[
\frac{(y - k)^2}{a^2} - \frac{(x - h)^2}{b^2} = 1
\]

for a hyperbola opening up and down with center \((h, k)\) and transverse axis vertical, where \(a\) and \(b\) are positive constants and the distance from the center to each focus is \(c\) with

\[
c^2 = a^2 + b^2
\]

The hyperbola has two disconnected branches, one on each side of the center, and two asymptotes that the branches approach as they extend without bound.

**Example 1: a hyperbola opening left and right centered at the origin.** Consider

\[
\frac{x^2}{9} - \frac{y^2}{16} = 1
\]

The equation is in the standard form with center \((0, 0)\), \(a^2 = 9\) so \(a = 3\), and \(b^2 = 16\) so \(b = 4\). Because the positive term is the \(x\)-term, the hyperbola opens left and right, with vertices at \((a, 0) = (3, 0)\) and \((-a, 0) = (-3, 0)\), and the distance from the center to each focus is

\[
c = \sqrt{a^2 + b^2} = \sqrt{9 + 16} = \sqrt{25} = 5
\]

so the foci are at \((5, 0)\) and \((-5, 0)\). The asymptotes are the lines

\[
y = \pm \frac{b}{a}x = \pm \frac{4}{3}x
\]

which the two branches approach as \(x\) grows large in either direction. For any point on the hyperbola, the absolute difference of its distances to the foci \((5, 0)\) and \((-5, 0)\) is the constant \(2a = 6\), which is smaller than the distance \(2c = 10\) between the foci, matching the geometric definition.

**Example 2: a hyperbola opening up and down with a shifted center.** Consider

\[
\frac{(y - 2)^2}{4} - \frac{(x + 1)^2}{9} = 1
\]

The equation is in the standard form with center \((h, k) = (-1, 2)\), \(a^2 = 4\) so \(a = 2\), and \(b^2 = 9\) so \(b = 3\). Because the positive term is the \(y\)-term, the hyperbola opens up and down, with vertices at \((h, k + a) = (-1, 4)\) and \((h, k - a) = (-1, 0)\), and the distance from the center to each focus is

\[
c = \sqrt{a^2 + b^2} = \sqrt{4 + 9} = \sqrt{13}
\]

so the foci are at \((-1, 2 + \sqrt{13})\) and \((-1, 2 - \sqrt{13})\). The asymptotes are the lines

\[
y - 2 = \pm \frac{a}{b}(x + 1) = \pm \frac{2}{3}(x + 1)
\]

which pass through the center and are approached by the two branches as they extend upward and downward. For any point on this hyperbola, the absolute difference of its distances to the two foci is the constant \(2a = 4\), which is smaller than the distance \(2c = 2\sqrt{13}\) between the foci, again matching the geometric definition.

In both examples the standard equation reveals the center, the direction of opening from which squared term is positive, the vertices at distance \(a\) from the center along the transverse axis, and the foci at distance \(c = \sqrt{a^2 + b^2}\) from the center along the same axis. The asymptotes pass through the center with slopes determined by \(b/a\) or \(a/b\) depending on the orientation, and the branches approach them without touching as the graph extends without bound. The geometric definition is satisfied because the absolute difference of the distances from any point on the curve to the two foci is the constant \(2a\), which is always smaller than the distance \(2c\) between the foci since \(c > a\). When these features are read from the standard form, the center, orientation, vertices, foci, and asymptotes of a hyperbola are identified accurately.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
