+++
title = "Reconstructing a Polynomial Function"
description = ""
date = 2026-12-24T06:12:29-08:00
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
variation = "task"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to reconstruct a polynomial function from its graph's features or from prescribed zeros and a point by writing a factor \( (x - r) \) for each zero, raising a factor to the multiplicity shown when the graph touches the axis, including an unknown leading coefficient, and substituting the extra point to solve for that coefficient—and how the information is sufficient for a unique polynomial only when the zeros with multiplicities account for the degree and an additional point fixes the leading coefficient.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Reconstructing a polynomial function from features of its graph or from prescribed zeros and a point means building the polynomial's equation from information about where the graph crosses the horizontal axis and one other known point. The procedure is to write a factor \( (x - r) \) for each prescribed zero \( r \), raise a factor to the multiplicity \( m \) when the graph touches the axis at that zero instead of crossing, include an unknown leading coefficient \( a \), and then substitute the extra point to solve for \( a \). Graph features such as the degree, the end behavior, and the multiplicity at each intercept help choose the correct factors and signs, while the extra point fixes the vertical scale. The purpose is to recover the exact polynomial that matches the given features so its equation can be used to predict values, sketch the graph, or solve related problems.

**Worked example 1: reconstructing a cubic polynomial from three zeros and a point.** Find the cubic polynomial with zeros at \(x = -1\), \(x = 2\), and \(x = 4\) that passes through the point \((0, 16)\).

Step 1 — Write the factors from the zeros. Each simple zero contributes a linear factor, so the polynomial has the form

\[
f(x) = a(x + 1)(x - 2)(x - 4)
\]

where the factor \(x + 1\) comes from the zero \(x = -1\) and the other two factors come from \(x = 2\) and \(x = 4\).

Step 2 — Substitute the known point to find \(a\). The point \((0, 16)\) means \(f(0) = 16\), so substituting \(x = 0\) gives

\[
16 = a(0 + 1)(0 - 2)(0 - 4)
\]

Step 3 — Simplify the product on the right:

\[
16 = a(1)(-2)(-4) = 8a
\]

Step 4 — Solve for \(a\). Dividing both sides by 8 gives

\[
a = 2
\]

Step 5 — Write the polynomial and check the degree. The reconstructed polynomial is

\[
f(x) = 2(x + 1)(x - 2)(x - 4)
\]

which has degree 3, matching the three prescribed zeros, and substituting \(x = 0\) returns \(2(1)(-2)(-4) = 16\), confirming the given point. Expanding is optional and gives \(2(x^3 - 5x^2 + 2x + 8) = 2x^3 - 10x^2 + 4x + 16\).

**Worked example 2: reconstructing a quartic polynomial from zeros with a touch and a point.** Find the quartic polynomial whose graph crosses the axis at \(x = -2\), touches the axis at \(x = 1\), and passes through the point \((0, -6)\).

Step 1 — Interpret the zeros and their multiplicities. Crossing at \(x = -2\) means an odd multiplicity, and the simplest choice is multiplicity 1, giving the factor \(x + 2\). Touching at \(x = 1\) without crossing means an even multiplicity, and the simplest choice is multiplicity 2, giving the factor \((x - 1)^2\). The factors account for degree \(1 + 2 = 3\), but the problem specifies a quartic, so one more degree is needed, and the simplest additional factor with no new real zero is the irreducible quadratic \(x^2 + 1\). The polynomial has the form

\[
f(x) = a(x + 2)(x - 1)^2(x^2 + 1)
\]

Step 2 — Substitute the known point to find \(a\). The point \((0, -6)\) means \(f(0) = -6\), so substituting \(x = 0\) gives

\[
-6 = a(0 + 2)(0 - 1)^2(0^2 + 1)
\]

Step 3 — Simplify the product on the right:

\[
-6 = a(2)(1)(1) = 2a
\]

Step 4 — Solve for \(a\). Dividing both sides by 2 gives

\[
a = -3
\]

Step 5 — Write the polynomial and check the features. The reconstructed polynomial is

\[
f(x) = -3(x + 2)(x - 1)^2(x^2 + 1)
\]

which has degree 4, crosses the axis at \(x = -2\), touches at \(x = 1\), and satisfies \(f(0) = -3(2)(1)(1) = -6\), confirming the given point. Because \(a = -3\) is negative and the degree is even, both ends of the graph fall, which is consistent with a quartic having a touch at \(x = 1\).

The given information is sufficient to determine a unique polynomial function when the full list of zeros with their multiplicities accounts for the degree and at least one additional point not on the axis is provided to fix the leading coefficient \(a\). If the degree is stated but the zeros account for fewer degrees than the degree, an additional factor must be chosen, and without further information that choice is not unique; in the second example the factor \(x^2 + 1\) was the simplest choice with no real zeros, but other irreducible quadratic factors would also match the stated features, so the polynomial is unique only after that factor is specified or an additional point is given. If only the zeros and no extra point are given, the leading coefficient remains undetermined and infinitely many polynomials share those zeros, so one more nonzero point is needed to fix \(a\). Repeated zeros must be stated or read from the graph's touching behavior, since a missing multiplicity changes the degree and the factor. When the zeros with multiplicities, the degree, and one additional point are all known, the polynomial is uniquely determined, and checking the reconstructed function against every given feature confirms the result.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
