+++
title = "Graphs of Rational Functions"
description = ""
date = 2026-12-12T14:06:34+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "graph"
subjects = ["algebra","precalculus","geometry","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the graph of a rational function \( f(x) = P(x)/Q(x) \) is—the set of ordered pairs \( (x, f(x)) \) for \( x \) in the domain, defined wherever the denominator is nonzero and often splitting into separate branches that approach lines called asymptotes—and how its essential features relate to the algebraic structure: x-intercepts come from real zeros of the numerator not cancelled by the denominator, the y-intercept from evaluating at \( x = 0 \) when allowed, vertical asymptotes from zeros of the simplified denominator, horizontal or slant asymptotes from comparing degrees and leading coefficients, and holes from factors that cancel and stay excluded from the domain—as shown through worked examples, along with how common shapes such as opposite-direction or same-direction branches arise from the multiplicity of factors in the denominator.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The graph of a rational function \(f(x) = P(x)/Q(x)\), where \(P\) and \(Q\) are polynomials and \(Q\) is not the zero polynomial, is the set of all ordered pairs \((x, f(x))\) for values of \(x\) in the domain, and its general characteristics are that it is defined wherever the denominator is nonzero, it can have breaks where the denominator equals zero, and it often settles toward straight lines called asymptotes as the input grows very large or very small. Unlike a polynomial graph, which is continuous everywhere and has no asymptotes, a rational graph can split into separate branches and can approach lines without ever touching them, and its domain excludes every value that makes the original denominator zero.

The essential graphical features of a rational function are its intercepts, its vertical asymptotes, its horizontal or slant asymptotes, and any holes, and each feature relates directly to the algebraic structure. The x-intercepts come from the real zeros of the numerator that are not cancelled by the denominator, while the y-intercept comes from evaluating the function at \(x = 0\) when the denominator is nonzero there. A vertical asymptote occurs at each zero of the simplified denominator that does not cancel with the numerator, and the multiplicity of that factor determines whether the branches on either side go in the same or opposite directions. The far-away behavior is a horizontal asymptote when the numerator's degree is less than or equal to the denominator's degree, found by comparing degrees and leading coefficients, or a slant asymptote when the numerator's degree is exactly one more, found by long division. A hole occurs where a factor cancels from both numerator and denominator, and it is excluded from the domain even though the simplified expression is defined there.

**Worked example 1: identifying the features of a rational function with a hole and a vertical asymptote.** Identify the intercepts, asymptotes, and holes of

\[
f(x) = \frac{x^2 - 9}{x^2 - 5x + 6}
\]

Step 1 — Factor the numerator and denominator. The numerator factors as \(x^2 - 9 = (x - 3)(x + 3)\), and the denominator factors as \(x^2 - 5x + 6 = (x - 2)(x - 3)\), so the original denominator is zero at \(x = 2\) and \(x = 3\), and both values are excluded from the domain.

Step 2 — Cancel the common factor and simplify. Cancelling \(x - 3\) gives

\[
f(x) = \frac{x + 3}{x - 2} \qquad \text{for } x \ne 3
\]

so \(x = 3\) is a hole and the simplified denominator is zero at \(x = 2\), which is a vertical asymptote.

Step 3 — Find the intercepts. Setting the simplified numerator \(x + 3\) to zero gives \(x = -3\), and since \(x = -3\) is in the domain, the x-intercept is \((-3, 0)\). Evaluating at \(x = 0\) gives

\[
f(0) = \frac{0 + 3}{0 - 2} = -\frac{3}{2}
\]

so the y-intercept is \((0, -\frac{3}{2})\).

Step 4 — Find the hole's location. Substituting \(x = 3\) into the simplified expression gives \((3 + 3)/(3 - 2) = 6\), so the hole is at the point \((3, 6)\).

Step 5 — Find the horizontal asymptote. The simplified numerator and denominator both have degree 1, so the horizontal asymptote is the ratio of leading coefficients, giving \(y = 1\).

Step 6 — Interpret the features. The graph has a hole at \((3, 6)\), a vertical asymptote at \(x = 2\), a horizontal asymptote at \(y = 1\), x-intercept \((-3, 0)\), and y-intercept \((0, -\frac{3}{2})\), and the domain is all real numbers except \(x = 2\) and \(x = 3\).

**Worked example 2: identifying the features of a rational function with a slant asymptote.** Identify the intercepts, asymptotes, and holes of

\[
g(x) = \frac{x^2 + 1}{x}
\]

Step 1 — Check the domain. The denominator \(x\) is zero at \(x = 0\), so \(x = 0\) is excluded from the domain and is a vertical asymptote because the numerator is \(1 \ne 0\) there.

Step 2 — Find the intercepts. Setting the numerator \(x^2 + 1\) to zero gives \(x^2 = -1\), which has no real solution, so the graph has no x-intercepts. Evaluating at \(x = 0\) is impossible because 0 is excluded from the domain, so the graph has no y-intercept either.

Step 3 — Check for a horizontal or slant asymptote. The numerator has degree 2 and the denominator has degree 1, so the numerator's degree is exactly one more than the denominator's, and a slant asymptote exists rather than a horizontal one.

Step 4 — Find the slant asymptote by long division. Dividing \(x^2 + 1\) by \(x\) gives quotient \(x\) and remainder \(1\), so

\[
g(x) = x + \frac{1}{x}
\]

and the quotient \(x\) gives the slant asymptote \(y = x\).

Step 5 — Interpret the features. The graph has a vertical asymptote at \(x = 0\), a slant asymptote \(y = x\), no intercepts, and no holes, and the difference between the function and the line \(y = x\) is \(1/x\), which approaches 0 as \(x \to \pm\infty\), confirming that the graph approaches the slanted line far from the origin.

Common shapes of rational function graphs arise from different algebraic structures. The basic function \(y = 1/x\) has two branches in opposite corners with the axes as asymptotes, and when the denominator has a repeated factor with even multiplicity the two branches on either side of the vertical asymptote point the same way, giving two arms reaching in the same direction, while odd multiplicity gives the opposite-direction pattern of the basic curve. When a horizontal asymptote exists, the branches flatten toward that level far from the origin, and when a slant asymptote exists, they instead follow a slanted line. A rational graph may have several vertical asymptotes separating several branches, and it can cross a horizontal or slant asymptote for finite inputs even though it approaches it far away. Graphs with a hole look continuous except for a single missing point, and graphs with no real zeros of the denominator are continuous everywhere. Because each zero of the original denominator creates a break or a missing point, a rational graph is never a single unbroken curve when the denominator has real zeros, and its branches and asymptotes are determined by the factored numerator and denominator. When these features are identified from the algebraic structure, the graph of a rational function is sketched and interpreted accurately.
[/detailed-explanation]

[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
