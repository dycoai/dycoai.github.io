+++
title = "Optimizing Geometric Quantities Modeled by Rational Functions"
description = ""
date = 2026-12-24T08:50:34-08:00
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
variation = "procedure"
subjects = ["calculus","algebra","precalculus","geometry","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to optimize a geometric quantity modeled by a rational function by naming the variables and constraint, eliminating one variable to express the quantity as a ratio of polynomials, determining the feasible domain from the geometry, finding the critical value where the quantity turns, and comparing that value with the endpoints or limits of the domain—recognizing that the domain restrictions and geometric constraints determine whether an optimum is attained, as shown through worked examples of minimizing the surface area of a closed cylinder with fixed volume and maximizing the area of a pen against a barn with fixed fencing.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Optimizing a geometric quantity modeled by a rational function means writing an area, surface area, volume, cost, or similar quantity as a ratio of polynomials in one variable using the geometric constraints, then finding the value of that variable over the feasible domain that makes the quantity as large or as small as possible. The procedure is to identify the variables and the constraint that links them, eliminate one variable to express the quantity as a rational function \(Q(x) = P(x)/R(x)\), determine the feasible domain from the geometry, find the critical value where the graph turns by setting the derivative to zero or by examining the function's behavior, and compare the value at that critical point with the values at the domain's endpoints or limits. The purpose is to choose dimensions that maximize or minimize the quantity within the geometric limits, and the asymptotes and domain boundaries of the rational function usually mark where the geometry breaks down rather than attainable optima.

**Worked example 1: minimizing the surface area of a closed cylindrical can with a fixed volume.** A closed cylindrical can must hold a volume of \(500\pi\) cubic centimeters. Find the radius that minimizes the total surface area, and find the minimum surface area.

Step 1 — Name the variables and write the constraint. Let \(r\) be the radius and \(h\) the height, both in centimeters. The volume constraint is

\[
\pi r^2 h = 500\pi
\]

which simplifies to \(r^2 h = 500\), so \(h = 500/r^2\).

Step 2 — Write the quantity to optimize. A closed cylinder has a top, a bottom, and a lateral surface, so the total surface area is

\[
S = 2\pi r^2 + 2\pi r h
\]

Step 3 — Substitute the constraint to get a rational model. Replacing \(h\) with \(500/r^2\) gives

\[
S(r) = 2\pi r^2 + 2\pi r \cdot \frac{500}{r^2} = 2\pi r^2 + \frac{1000\pi}{r}
\]

which is a rational function of \(r\), and the feasible domain is \(r > 0\) because a radius must be positive.

Step 4 — Find the critical value. Differentiate and set the derivative to zero:

\[
S'(r) = 4\pi r - \frac{1000\pi}{r^2}
\]

Setting \(S'(r) = 0\) gives \(4\pi r = 1000\pi/r^2\), so \(4r^3 = 1000\) and \(r^3 = 250\), giving

\[
r = \sqrt[3]{250} = 5\sqrt[3]{2} \approx 6.30
\]

centimeters.

Step 5 — Find the height and the minimum surface area. The height is \(h = 500/r^2 = 500/(5\sqrt[3]{2})^2 \approx 500/39.69 \approx 12.60\) centimeters, which is twice the radius, and the minimum surface area is

\[
S \approx 2\pi(6.30)^2 + \frac{1000\pi}{6.30} \approx 249.4 + 498.7 \approx 748.1
\]

square centimeters.

Step 6 — Interpret the result and the domain. As \(r\) approaches 0 the term \(1000\pi/r\) grows without bound, so the surface area becomes arbitrarily large, and as \(r\) grows large the term \(2\pi r^2\) grows without bound, so the surface area also becomes arbitrarily large. The function therefore has a single minimum at the critical value, and the optimum is attained inside the feasible domain \(r > 0\), with the height twice the radius, which is the classic most efficient shape for a closed cylinder.

**Worked example 2: maximizing the area of a rectangular pen against a barn with a fixed length of fencing.** A farmer has 100 meters of fencing to build a rectangular pen against the straight wall of a barn, so only three sides need fencing. Find the dimensions that maximize the area of the pen.

Step 1 — Name the variables and write the constraint. Let \(x\) be the length of the two sides perpendicular to the barn and \(y\) the length of the side parallel to the barn. The fencing constraint is

\[
2x + y = 100
\]

so \(y = 100 - 2x\), and the feasible domain requires \(x > 0\) and \(y > 0\), which gives \(0 < x < 50\).

Step 2 — Write the quantity to optimize. The area of the rectangle is

\[
A = xy
\]

Step 3 — Substitute the constraint to get a polynomial model. Replacing \(y\) with \(100 - 2x\) gives

\[
A(x) = x(100 - 2x) = 100x - 2x^2
\]

which is a quadratic rather than a rational function, and the feasible domain is \(0 < x < 50\).

Step 4 — Find the maximizing value. The graph is a downward-opening parabola, so the maximum occurs at the vertex where the derivative \(A'(x) = 100 - 4x\) equals zero, giving \(4x = 100\) and

\[
x = 25
\]

meters.

Step 5 — Find the other dimension and the maximum area. The parallel side is \(y = 100 - 2(25) = 50\) meters, and the maximum area is

\[
A(25) = 25(50) = 1250
\]

square meters.

Step 6 — Check the domain and interpret. At \(x = 0\) and \(x = 50\) the area is 0, both smaller than 1250, so the maximum is attained inside the feasible domain, and the pen is 25 meters by 50 meters with the barn forming the 50-meter side, using all 100 meters of fencing and enclosing the largest possible area.

Geometric constraints and domain restrictions determine whether an optimal value is attained because the feasible domain is usually a restricted interval or a ray on which the model is valid. When the domain is a closed interval, as with \(0 < x < 50\) in the pen problem, the optimum may occur at an interior critical point or at an endpoint, so both must be checked, and in that example the endpoints give zero area while the interior vertex gives the maximum. When the domain is open or unbounded, as with \(r > 0\) in the cylinder problem, the optimum is attained only if the function has a turning point inside the domain and the function grows without bound at the boundaries, as the surface area does at both \(r \to 0^+\) and \(r \to \infty\). If the function instead decreases toward a horizontal asymptote or increases without bound, no minimum or maximum may be attained, and the asymptotes of the rational model usually correspond to degenerate geometry such as a zero radius or infinite height rather than attainable shapes. Physical constraints such as positive lengths, a fixed budget, or a material limit further restrict the domain, and any critical value outside the feasible domain is rejected. When the constraint, the domain, and the behavior at the boundaries are all checked, the optimal dimensions are identified and the optimum is confirmed to be attained within the feasible geometry.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
