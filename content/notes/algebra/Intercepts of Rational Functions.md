+++
title = "Intercepts of Rational Functions"
description = ""
date = 2026-12-12T13:58:53+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what the intercepts of a rational function \( f(x) = P(x)/Q(x) \) are—the x-intercepts are ordered pairs \( (x, 0) \) where the numerator is zero and the denominator is nonzero, and the y-intercept is the ordered pair \( (0, y) \) found by evaluating \( f(0) \) when zero is in the original domain—and how a value making both numerator and denominator zero is a hole rather than an intercept, as shown through worked examples that account for the original domain.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The intercepts of a rational function \(f(x) = P(x)/Q(x)\) are the points where its graph intersects the coordinate axes, written as ordered pairs \((x, 0)\) for the x-intercepts and \((0, y)\) for the y-intercept. An x-intercept occurs where the graph meets the horizontal axis, so its y-coordinate is 0, which happens exactly when the numerator \(P(x) = 0\) while the denominator \(Q(x) \ne 0\), because a fraction equals zero only when its top is zero and its bottom is defined. A y-intercept occurs where the graph meets the vertical axis, so its x-coordinate is 0, which is found by evaluating \(f(0)\) provided \(0\) is in the domain of the original function, meaning \(Q(0) \ne 0\). A value that makes both the numerator and denominator zero is a hole rather than an intercept, and every intercept must respect the original domain of the function.

**Worked example 1: determining both intercepts of a rational function whose denominator is nonzero at the origin.** Find the intercepts of

\[
f(x) = \frac{x - 3}{x + 2}
\]

Step 1 — Find the excluded value from the original denominator. The denominator \(x + 2\) is zero at \(x = -2\), so \(x = -2\) is excluded from the domain.

Step 2 — Find the x-intercept by setting the numerator equal to zero. Solve \(x - 3 = 0\), giving \(x = 3\), and check that the denominator is nonzero there: at \(x = 3\) the denominator is \(3 + 2 = 5 \ne 0\), so \(x = 3\) is in the domain and the point \((3, 0)\) is a genuine x-intercept.

Step 3 — Find the y-intercept by evaluating at \(x = 0\). Substituting \(x = 0\) gives

\[
f(0) = \frac{0 - 3}{0 + 2} = \frac{-3}{2} = -\frac{3}{2}
\]

and since \(0 \ne -2\), the value \(x = 0\) is in the domain, so the point \((0, -\frac{3}{2})\) is the y-intercept.

Step 4 — State the intercepts and domain. The x-intercept is \((3, 0)\), the y-intercept is \((0, -\frac{3}{2})\), and the domain is all real numbers except \(x = -2\), which corresponds to a vertical asymptote at \(x = -2\) and does not affect either intercept.

**Worked example 2: a rational function with a cancelled factor and an excluded value at the origin.** Find the intercepts of

\[
g(x) = \frac{x^2 - 4}{x^2 - 2x}
\]

Step 1 — Factor the numerator and denominator and find the excluded values. The numerator factors as \(x^2 - 4 = (x - 2)(x + 2)\), and the denominator factors as \(x^2 - 2x = x(x - 2)\), so the original denominator is zero at \(x = 0\) and \(x = 2\), and both values are excluded from the domain.

Step 2 — Cancel the common factor and note the hole. Cancelling \(x - 2\) gives

\[
g(x) = \frac{x + 2}{x} \qquad \text{for } x \ne 2
\]

so \(x = 2\) is a hole, and the simplified expression still excludes \(x = 0\) because it remains in the denominator.

Step 3 — Find the x-intercepts by setting the numerator of the original function equal to zero. Solving \((x - 2)(x + 2) = 0\) gives \(x = 2\) and \(x = -2\). Check each against the domain: \(x = 2\) is excluded, so it is a hole rather than an intercept, while \(x = -2\) is in the domain because the denominator at \(x = -2\) is \((-2)(-2 - 2) = (-2)(-4) = 8 \ne 0\), so the only x-intercept is \((-2, 0)\).

Step 4 — Find the y-intercept by evaluating at \(x = 0\). The original denominator \(x^2 - 2x\) equals \(0^2 - 2(0) = 0\), so \(x = 0\) is excluded from the domain and the function is undefined there. Therefore the graph has no y-intercept, and the line \(x = 0\), the y-axis, is a vertical asymptote of the simplified function.

Step 5 — State the intercepts and domain. The function has the single x-intercept \((-2, 0)\), no y-intercept, a hole at \(x = 2\), and a vertical asymptote at \(x = 0\), with domain all real numbers except \(x = 0\) and \(x = 2\).

In both examples the x-intercepts are found by setting the numerator equal to zero and keeping only the solutions that lie in the original domain, while the y-intercept is found by substituting \(x = 0\) and exists only when the original denominator is nonzero there. A value that makes both numerator and denominator zero is a hole and is not an intercept, and a value that makes the denominator zero is excluded from the domain and may produce a vertical asymptote instead of a y-intercept. Factoring the numerator and denominator first makes both the zeros and the excluded values easy to identify. When these steps are followed, the intercepts of a rational function are determined accurately and the original domain is respected.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
