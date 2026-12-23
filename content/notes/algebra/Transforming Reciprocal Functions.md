+++
title = "Transforming Reciprocal Functions"
description = ""
date = 2026-12-24T06:35:13-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand how a reciprocal function \( g(x) = a/(x - h) + k \) transforms the parent graph \( f(x) = 1/x \), where \( a \) stretches or reflects the branches vertically, \( h \) shifts the graph horizontally and moves the vertical asymptote to \( x = h \), and \( k \) shifts it vertically and moves the horizontal asymptote to \( y = k \)—and how these transformations determine the resulting function's domain (all real numbers except \( x = h \)) and range (all real numbers except \( y = k \)), as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A reciprocal function is a function of the form \(f(x) = 1/x\), whose graph is a two-branched hyperbola with a vertical asymptote at \(x = 0\) and a horizontal asymptote at \(y = 0\), and its general transformation form is

\[
g(x) = \frac{a}{x - h} + k
\]

where \(a\) is a nonzero vertical stretch factor that also reflects the graph across the horizontal asymptote when negative, \(h\) shifts the graph horizontally by \(h\) units, and \(k\) shifts it vertically by \(k\) units. The horizontal shift moves the vertical asymptote from \(x = 0\) to \(x = h\), the vertical shift moves the horizontal asymptote from \(y = 0\) to \(y = k\), and the stretch factor \(a\) changes how steeply the branches approach the asymptotes without changing their location. The two branches keep their characteristic shape and stay in opposite regions determined by the signs of \(a\), while the parent function's asymptotes and domain are shifted along with the graph.

**Worked example 1: transforming the reciprocal function with a horizontal and vertical shift and a positive stretch.** Transform the parent function \(f(x) = 1/x\) to obtain the graph of

\[
g(x) = \frac{2}{x - 3} + 1
\]

Step 1 — Identify the transformation parameters. Comparing with \(a/(x - h) + k\) gives \(a = 2\), \(h = 3\), and \(k = 1\).

Step 2 — Apply the horizontal shift. The value \(h = 3\) shifts the graph 3 units to the right, moving the vertical asymptote from \(x = 0\) to \(x = 3\).

Step 3 — Apply the vertical shift. The value \(k = 1\) shifts the graph 1 unit up, moving the horizontal asymptote from \(y = 0\) to \(y = 1\).

Step 4 — Apply the vertical stretch. The factor \(a = 2\) stretches the graph vertically, making the branches steeper than those of the parent function while leaving the asymptotes at \(x = 3\) and \(y = 1\).

Step 5 — Check a point. The parent function passes through \((1, 1)\), and the transformed function at \(x = 4\) gives

\[
g(4) = \frac{2}{4 - 3} + 1 = 2 + 1 = 3
\]

which corresponds to the parent point \((1, 1)\) shifted right 3, stretched vertically by 2, and shifted up 1, confirming the transformations.

**Worked example 2: transforming the reciprocal function with a reflection and a negative shift.** Transform the parent function \(f(x) = 1/x\) to obtain the graph of

\[
g(x) = \frac{-3}{x + 2} - 4
\]

Step 1 — Identify the transformation parameters. Comparing with \(a/(x - h) + k\) gives \(a = -3\), \(h = -2\), and \(k = -4\).

Step 2 — Apply the horizontal shift. The value \(h = -2\) shifts the graph 2 units to the left, moving the vertical asymptote from \(x = 0\) to \(x = -2\).

Step 3 — Apply the vertical shift. The value \(k = -4\) shifts the graph 4 units down, moving the horizontal asymptote from \(y = 0\) to \(y = -4\).

Step 4 — Apply the stretch and reflection. The factor \(a = -3\) reflects the graph across the horizontal asymptote and stretches it vertically by a factor of 3, so the branches become steeper and swap their vertical directions relative to the asymptote.

Step 5 — Check a point. The parent function passes through \((1, 1)\), and the transformed function at \(x = -1\) gives

\[
g(-1) = \frac{-3}{-1 + 2} - 4 = -3 - 4 = -7
\]

which corresponds to the parent point \((1, 1)\) shifted left 2 to \((-1, 1)\), reflected and stretched to \((-1, -3)\), and shifted down 4 to \((-1, -7)\), confirming the transformations.

The transformations change the domain, range, and asymptotes in predictable ways: the vertical asymptote moves to \(x = h\), so the domain of \(g(x) = a/(x - h) + k\) is all real numbers except \(x = h\), and the horizontal asymptote moves to \(y = k\), so the range is all real numbers except \(y = k\) when \(a \ne 0\). The value \(h\) is excluded from the domain because it makes the denominator zero, and this restriction remains even though the shift changes the location of the excluded value. The vertical stretch factor \(a\) does not change the location of either asymptote, but its sign determines which regions the branches occupy: when \(a > 0\) the branches lie in the upper-right and lower-left regions relative to the asymptotes, and when \(a < 0\) they lie in the upper-left and lower-right regions. The horizontal asymptote \(y = k\) is never reached, so \(k\) is excluded from the range, while every other real value is attained by one of the two branches. When the asymptotes and the sign of \(a\) are identified, the domain, range, and shape of any transformed reciprocal function are determined accurately.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
