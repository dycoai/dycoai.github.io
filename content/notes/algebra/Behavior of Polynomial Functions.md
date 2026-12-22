+++
title = "Behavior of Polynomial Functions"
description = ""
date = 2026-12-19T20:49:14-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what the behavior of a polynomial function means—how its degree, leading coefficient, zeros and their multiplicities, signs between zeros, and y-intercept together determine the shape of its graph—and explore this through worked examples that show how to identify end behavior, find zeros, determine whether the graph crosses or touches the axis, test signs in each interval, and locate the y-intercept.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The behavior of a polynomial function describes how its graph looks and how its outputs change as the input moves across the real line, and it is governed mainly by the degree, the leading coefficient, and the zeros. The degree tells how many zeros and turning points are possible, the leading coefficient together with the degree's parity determines the end behavior—whether both ends rise, both fall, or the two ends head in opposite directions—and the zeros with their multiplicities determine where the graph crosses or touches the horizontal axis. Between zeros the sign of the polynomial can be tested, and the y-intercept gives one more anchor point, so these features together allow the overall shape to be sketched and understood without plotting dozens of individual points.

**Example 1: Analyzing a cubic.** Consider

\[
f(x) = x^3 - 4x
\]

First, identify the degree and leading coefficient. The highest power is \(3\), so the degree is odd, and the leading coefficient is \(1\), which is positive. An odd degree with a positive leading coefficient means the graph falls to the left and rises to the right:

\[
x \to -\infty \ \Rightarrow \ f(x) \to -\infty, \qquad x \to +\infty \ \Rightarrow \ f(x) \to +\infty
\]

Second, factor to find the zeros. Factor out \(x\):

\[
f(x) = x(x^2 - 4) = x(x - 2)(x + 2)
\]

so the zeros are \(x = -2\), \(x = 0\), and \(x = 2\), each with multiplicity \(1\). Third, note that multiplicity \(1\) is odd, so the graph crosses the axis at each zero rather than touching it. Fourth, test the sign in each interval created by the zeros. For \(x < -2\), test \(x = -3\):

\[
f(-3) = (-3)(-5)(-1) = -15
\]

which is negative, so the graph is below the axis there. For \(-2 < x < 0\), test \(x = -1\):

\[
f(-1) = (-1)(-3)(1) = 3
\]

which is positive, so the graph is above the axis. For \(0 < x < 2\), test \(x = 1\):

\[
f(1) = (1)(-1)(3) = -3
\]

which is negative, so the graph dips below the axis. For \(x > 2\), test \(x = 3\):

\[
f(3) = (3)(1)(5) = 15
\]

which is positive, so the graph rises above the axis. Fifth, find the y-intercept by substituting \(x = 0\):

\[
f(0) = 0
\]

so the graph passes through the origin. Combining these facts, the cubic falls from the far left, crosses at \(x = -2\), rises to a local peak between \(-2\) and \(0\), crosses at the origin, dips to a local valley between \(0\) and \(2\), crosses at \(x = 2\), and rises to the far right, with at most \(2\) turning points, matching the degree-\(3\) limit.

**Example 2: Analyzing a quartic with a repeated zero.** Consider

\[
g(x) = -(x + 1)^2(x - 3)
\]

First, identify the degree and leading coefficient. Expanding the factors shows the highest power is \(x^3\) from \((x+1)^2(x-3)\) times the negative sign, so the degree is \(3\) with leading coefficient \(-1\). An odd degree with a negative leading coefficient means the graph rises to the left and falls to the right:

\[
x \to -\infty \ \Rightarrow \ g(x) \to +\infty, \qquad x \to +\infty \ \Rightarrow \ g(x) \to -\infty
\]

Second, read the zeros from the factored form. The factor \((x + 1)^2\) gives the zero \(x = -1\) with multiplicity \(2\), which is even, so the graph touches the axis there and turns back. The factor \((x - 3)\) gives the zero \(x = 3\) with multiplicity \(1\), which is odd, so the graph crosses the axis there. Third, test the sign in each interval. For \(x < -1\), test \(x = -2\):

\[
g(-2) = -(-1)^2(-5) = -1(-5) = 5
\]

which is positive, so the graph is above the axis. For \(-1 < x < 3\), test \(x = 0\):

\[
g(0) = -(1)^2(-3) = 3
\]

which is positive as well, confirming that the graph stays above the axis on both sides of \(x = -1\) and merely touches it there. For \(x > 3\), test \(x = 4\):

\[
g(4) = -(5)^2(1) = -25
\]

which is negative, so the graph drops below the axis after crossing at \(x = 3\). Fourth, find the y-intercept by substituting \(x = 0\):

\[
g(0) = -(1)^2(-3) = 3
\]

so the graph passes through \((0, 3)\). Combining these facts, the quartic rises from the far left, touches the axis at \(x = -1\) without crossing, stays above the axis through the y-intercept at \(3\), crosses at \(x = 3\), and falls to the far right, with the even-multiplicity touch and the odd-multiplicity crossing producing the distinctive shapes at each zero.

These analyses hold under clear conventions. The end behavior is read from the leading term alone, since lower-degree terms become negligible for large inputs, and the parity of the degree together with the sign of the leading coefficient gives the four possible patterns. The zeros must be read from the fully factored form, with each zero's multiplicity taken as the exponent on its factor, since the multiplicity determines whether the graph crosses or touches. The sign in each interval is found by testing one convenient value, and the sign can change only at a zero of odd multiplicity, which is why the test values need to be chosen in each region between zeros. The y-intercept is always the constant term, found by setting \(x = 0\). Finally, the degree sets upper bounds—at most \(n\) zeros and at most \(n - 1\) turning points for a degree-\(n\) polynomial—but the actual count may be smaller, and the graph should be checked for consistency with these limits.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
