+++
title = "Foci"
description = ""
date = 2026-12-25T09:24:34-08:00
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
In the study of conic sections, the foci are the fixed points—usually two per conic—that anchor the geometric definition of the curve: an ellipse is the set of points whose distances to the two foci sum to a constant, a hyperbola is the set of points whose distances to the two foci have a constant absolute difference, and a parabola has a single focus whose distance from each point equals the distance to a fixed line called the directrix—so the foci serve as reference points from which the shape and size of the conic are determined, as shown through examples of an ellipse with foci at \((-4, 0)\) and \((4, 0)\) whose distances sum to the constant \(2a = 10\), and a hyperbola with foci at \((-5, 0)\) and \((5, 0)\) whose distances differ by the constant \(2a = 6\), with the foci located by \(c^2 = a^2 - b^2\) for the ellipse and \(c^2 = a^2 + b^2\) for the hyperbola.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
In the study of conic sections, the foci are the fixed points—usually two per conic—that anchor the geometric definition of the curve: a conic section is the set of all points whose distances to the foci satisfy a single stated relationship. For an ellipse, the sum of the distances from any point on the curve to the two foci is constant; for a hyperbola, the absolute difference of those distances is constant; and for a parabola, which has a single focus, the distance to the focus equals the distance to a fixed line called the directrix. The foci therefore play the role of reference points: the shape and size of the conic are determined by where the foci sit and by the constant that governs the distance condition.

**Example 1: An ellipse and its two foci.** Consider the ellipse

\[
\frac{x^2}{25} + \frac{y^2}{9} = 1
\]

First, read off the denominators to identify \(a^2 = 25\) and \(b^2 = 9\), so \(a = 5\) and \(b = 3\), with the major axis along the \(x\)-axis. Second, find the distance \(c\) from the center to each focus using the ellipse relationship \(c^2 = a^2 - b^2\):

\[
c^2 = 25 - 9 = 16 \ \Rightarrow \ c = 4
\]

so the foci are at \((-4, 0)\) and \((4, 0)\). Third, check the defining property at a point on the ellipse, say the right vertex \((5, 0)\). Its distances to the two foci are

\[
|PF_1| = 5 - (-4) = 9, \qquad |PF_2| = 5 - 4 = 1
\]

so the sum is \(9 + 1 = 10\). Fourth, check another point, the top vertex \((0, 3)\). Its distance to each focus is

\[
\sqrt{4^2 + 3^2} = \sqrt{25} = 5
\]

so the sum is \(5 + 5 = 10\), the same value. The constant sum is \(2a = 10\), which is exactly the distance between the two vertices, and it is the same for every point on the ellipse—confirming that the ellipse is the set of points whose distances to the foci add to \(10\).

**Example 2: A hyperbola and its two foci.** Consider the hyperbola

\[
\frac{x^2}{9} - \frac{y^2}{16} = 1
\]

First, read off \(a^2 = 9\) and \(b^2 = 16\), so \(a = 3\) and \(b = 4\), with the branches opening left and right. Second, find the foci using the hyperbola relationship \(c^2 = a^2 + b^2\):

\[
c^2 = 9 + 16 = 25 \ \Rightarrow \ c = 5
\]

so the foci are at \((-5, 0)\) and \((5, 0)\). Third, check the defining property at the right vertex \((3, 0)\). Its distances to the foci are

\[
|PF_1| = 3 - (-5) = 8, \qquad |PF_2| = |3 - 5| = 2
\]

so the absolute difference is \(|8 - 2| = 6\). Fourth, check a point on the right branch, say the point with \(x = 6\), where solving \(\frac{36}{9} - \frac{y^2}{16} = 1\) gives \(y = \pm 4\sqrt{3}\). Taking the point \((6, 4\sqrt{3})\), its distances to the two foci are

\[
|PF_1| = \sqrt{11^2 + (4\sqrt{3})^2} = \sqrt{121 + 48} = \sqrt{169} = 13
\]

\[
|PF_2| = \sqrt{1^2 + (4\sqrt{3})^2} = \sqrt{1 + 48} = \sqrt{49} = 7
\]

and the absolute difference is \(|13 - 7| = 6\), the same constant as at the vertex. The constant difference is \(2a = 6\), and it holds for every point on the hyperbola—confirming that the hyperbola is the set of points whose distances to the foci differ by \(6\).

These examples show how the foci govern the conic sections. In both the ellipse and the hyperbola, the two foci are fixed points, and the curve is defined as the set of all points for which a specific combination of distances to those foci is constant—a sum for the ellipse, an absolute difference for the hyperbola. The constant is tied to the parameter \(a\): it equals \(2a\) in both cases, which is why \(a\) is called the semi-major axis for the ellipse and the semi-transverse axis for the hyperbola. The foci are located using the relationship \(c^2 = a^2 - b^2\) for the ellipse, where \(c < a\), and \(c^2 = a^2 + b^2\) for the hyperbola, where \(c > a\); the sign difference is what distinguishes the two curves geometrically, since an ellipse's foci lie inside the curve while a hyperbola's foci lie inside the branches' opening. For a parabola, only one focus is needed, and the defining property compares the distance to that focus with the distance to a fixed line, the directrix, rather than to a second focus. Finally, the foci determine the shape and orientation of the conic: changing their separation changes the eccentricity and hence whether the curve is nearly circular, elongated, or sharply branched, and the constant distance condition is the single geometric statement from which the standard equations are derived.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
