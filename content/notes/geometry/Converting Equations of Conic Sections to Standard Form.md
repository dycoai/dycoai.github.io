+++
title = "Converting Equations of Conic Sections to Standard Form"
description = ""
date = 2026-12-23T09:32:20-08:00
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
subjects = ["geometry","algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to convert the equation of a conic section to standard form by grouping the \(x\)-terms and \(y\)-terms, factoring out each leading coefficient, completing the square inside each group while balancing the equation, and dividing to obtain the standard form—revealing the center or vertex, orientation, and key dimensions—as shown through worked examples that convert a circle and an ellipse equation and identify their geometric features via translation of axes.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Converting the equation of a conic section to standard form means rewriting a general second-degree equation so that its center or vertex, its axes, and its key dimensions can be read directly, using completing the square to gather the \(x\)-terms and \(y\)-terms and, when both variables are squared, translation of axes to place the center at the origin. The relevant standard forms are the circle \( (x - h)^2 + (y - k)^2 = r^2 \), the ellipse \( (x - h)^2/a^2 + (y - k)^2/b^2 = 1 \) or the swapped version when the major axis is vertical, the hyperbola \( (x - h)^2/a^2 - (y - k)^2/b^2 = 1 \) or its vertical counterpart, and the parabola \( (y - k)^2 = 4p(x - h) \) or \( (x - h)^2 = 4p(y - k) \). The procedure is to group the \(x\)-terms and \(y\)-terms, factor each group by the coefficient of its squared term, complete the square inside each group, balance the equation by adding the matching amount to the other side, divide by the constant to make the right side 1 for circles, ellipses, and hyperbolas, and read off the center or vertex and the lengths of the axes. The purpose is to reveal the geometric features of the conic, including its center or vertex, orientation, and dimensions, and to prepare the equation for graphing or further analysis.

**Worked example 1: converting a circle equation to standard form with both squared terms present.** Convert

\[
x^2 + y^2 - 6x + 8y + 9 = 0
\]

to standard form.

Step 1 — Group the \(x\)-terms and \(y\)-terms and move the constant to the other side:

\[
(x^2 - 6x) + (y^2 + 8y) = -9
\]

Step 2 — Complete the square in the \(x\)-group. Take half of \( -6 \), which is \( -3 \), and square it to get 9, then add 9 inside the group:

\[
(x^2 - 6x + 9) + (y^2 + 8y) = -9 + 9
\]

Step 3 — Complete the square in the \(y\)-group. Take half of 8, which is 4, and square it to get 16, then add 16 inside the group:

\[
(x^2 - 6x + 9) + (y^2 + 8y + 16) = -9 + 9 + 16
\]

Step 4 — Rewrite each group as a perfect square and simplify the right side:

\[
(x - 3)^2 + (y + 4)^2 = 16
\]

Step 5 — Read the standard form and identify the circle. The equation is in the standard form \( (x - h)^2 + (y - k)^2 = r^2 \) with \(h = 3\), \(k = -4\), and \(r^2 = 16\), so \(r = 4\). The conic is a circle with center \((3, -4)\) and radius 4, obtained by translating the axes so the new origin is at the center.

**Worked example 2: converting an ellipse equation to standard form with a leading coefficient and a translation.** Convert

\[
4x^2 + y^2 + 24x - 4y + 24 = 0
\]

to standard form.

Step 1 — Group the \(x\)-terms and \(y\)-terms and move the constant to the other side:

\[
(4x^2 + 24x) + (y^2 - 4y) = -24
\]

Step 2 — Factor the leading coefficient out of each group. Factor 4 from the \(x\)-group and 1 from the \(y\)-group:

\[
4(x^2 + 6x) + (y^2 - 4y) = -24
\]

Step 3 — Complete the square inside the \(x\)-group. Take half of 6, which is 3, and square it to get 9, then add 9 inside the group. Because the group is multiplied by 4, this adds \(4 \cdot 9 = 36\) to the left side, so add 36 to the right side as well:

\[
4(x^2 + 6x + 9) + (y^2 - 4y) = -24 + 36
\]

Step 4 — Complete the square inside the \(y\)-group. Take half of \( -4 \), which is \( -2 \), and square it to get 4, then add 4 inside the group and add 4 to the right side:

\[
4(x^2 + 6x + 9) + (y^2 - 4y + 4) = -24 + 36 + 4
\]

Step 5 — Rewrite each group as a perfect square and simplify the right side:

\[
4(x + 3)^2 + (y - 2)^2 = 16
\]

Step 6 — Divide both sides by 16 to make the right side 1:

\[
\frac{(x + 3)^2}{4} + \frac{(y - 2)^2}{16} = 1
\]

Step 7 — Read the standard form and identify the ellipse. The equation is in the standard form \( (x - h)^2/a^2 + (y - k)^2/b^2 = 1 \) with \(h = -3\), \(k = 2\), \(a^2 = 4\) so \(a = 2\), and \(b^2 = 16\) so \(b = 4\). Because the larger denominator is under the \(y\)-term, the major axis is vertical, and the ellipse has center \((-3, 2)\), a vertical semi-major axis of length 4, and a horizontal semi-minor axis of length 2. The translation of axes places the new origin at the center \((-3, 2)\).

In both examples the procedure is the same: group the \(x\)-terms and \(y\)-terms, factor out each leading coefficient, complete the square inside each group while balancing the equation by adding the matching amount to the other side, rewrite each group as a perfect square, and divide by the constant to obtain the standard form. When a leading coefficient greater than 1 is factored out, the amount added inside the group must be multiplied by that coefficient before being added to the other side, as in the second example. The completed-square form reveals the center or vertex through the translation of axes and gives the radius, semi-axes, or focal parameter directly from the denominators and constants. When these steps are followed, the equation of any conic section is converted to standard form accurately and its geometric features are identified.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
