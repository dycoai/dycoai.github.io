+++
title = "Slant Asymptotes of Rational Functions"
description = ""
date = 2026-12-12T13:53:29+08:00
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
Understand what a slant asymptote of a rational function is—a nonhorizontal line \( y = mx + b \) with \( m \ne 0 \) that the graph approaches as the input grows very large positive or negative, so the difference between the function and the line tends to zero—and that it occurs when the numerator's degree is exactly one more than the denominator's, found by polynomial long division with the quotient giving the line's equation, as shown through worked examples with zero and nonzero remainders.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A slant asymptote of a rational function is a nonhorizontal straight line that the graph approaches as the input grows very large positive or very large negative, written in the general linear equation form

\[
y = mx + b
\]

where \(m\) and \(b\) are real numbers and \(m \ne 0\), and it occurs when the degree of the numerator is exactly one more than the degree of the denominator. The defining property is that the difference between the rational function and the line approaches zero as \(x\) tends to positive or negative infinity, so

\[
\lim_{x \to \pm\infty} \left( f(x) - (mx + b) \right) = 0
\]

which means the graph hugs the line ever more closely far from the origin, even though it may cross the line for some finite inputs. The line is found by polynomial long division of the numerator by the denominator, with the quotient giving the equation of the slant asymptote and the remainder becoming negligible as the input grows large.

**Worked example 1: identifying a slant asymptote when the remainder is zero.** Identify the slant asymptote of

\[
f(x) = \frac{x^2 - 5x + 6}{x - 2}
\]

Step 1 — Check the degree condition. The numerator has degree 2 and the denominator has degree 1, so the numerator's degree is exactly one more than the denominator's, and a slant asymptote exists.

Step 2 — Perform polynomial long division. Divide \(x^2 - 5x + 6\) by \(x - 2\): the leading term \(x^2\) divided by \(x\) gives \(x\), and multiplying \(x(x - 2) = x^2 - 2x\) and subtracting leaves \(-3x + 6\). The leading term \(-3x\) divided by \(x\) gives \(-3\), and multiplying \(-3(x - 2) = -3x + 6\) and subtracting leaves a remainder of 0.

Step 3 — Write the division result:

\[
f(x) = x - 3 + \frac{0}{x - 2} = x - 3 \qquad \text{for } x \ne 2
\]

Step 4 — Identify the slant asymptote. The quotient is \(x - 3\), so the slant asymptote is the line

\[
y = x - 3
\]

and because the remainder is zero, the graph is exactly this line except for a hole at \(x = 2\), where the original function is undefined. The difference \(f(x) - (x - 3)\) equals 0 for every \(x \ne 2\), so it certainly approaches 0 as \(x \to \pm\infty\).

**Worked example 2: identifying a slant asymptote when the remainder is nonzero.** Identify the slant asymptote of

\[
g(x) = \frac{2x^2 + 3x - 1}{x + 1}
\]

Step 1 — Check the degree condition. The numerator has degree 2 and the denominator has degree 1, so the numerator's degree is exactly one more than the denominator's, and a slant asymptote exists.

Step 2 — Perform polynomial long division. Divide \(2x^2 + 3x - 1\) by \(x + 1\): the leading term \(2x^2\) divided by \(x\) gives \(2x\), and multiplying \(2x(x + 1) = 2x^2 + 2x\) and subtracting leaves \(x - 1\). The leading term \(x\) divided by \(x\) gives \(1\), and multiplying \(1(x + 1) = x + 1\) and subtracting leaves a remainder of \(-2\).

Step 3 — Write the division result in quotient-plus-remainder form:

\[
g(x) = 2x + 1 + \frac{-2}{x + 1}
\]

Step 4 — Identify the slant asymptote. The quotient is \(2x + 1\), so the slant asymptote is the line

\[
y = 2x + 1
\]

Step 5 — Verify that the difference approaches zero. The difference between the function and the line is

\[
g(x) - (2x + 1) = \frac{-2}{x + 1}
\]

and as \(x \to \pm\infty\) the denominator \(x + 1\) grows without bound while the numerator stays fixed at \(-2\), so the fraction approaches 0, confirming that the graph approaches the line \(y = 2x + 1\) ever more closely far from the origin while crossing it where the remainder term changes sign.

In both examples the slant asymptote is identified by first checking that the numerator's degree is exactly one more than the denominator's, then dividing the numerator by the denominator with polynomial long division, and finally taking the quotient as the equation of the line. The remainder term determines how the graph sits relative to the asymptote: when the remainder is zero the graph coincides with the line except at any holes, and when the remainder is nonzero the term remainder over divisor approaches zero as the input grows large, so the difference between the function and the line tends to zero. The graph may cross the slant asymptote at finite values where the remainder term changes sign, since the asymptote describes only the far-away behavior. When the degree difference is not exactly one, there is no slant asymptote, and a horizontal asymptote or no linear asymptote applies instead. When these steps are followed, slant asymptotes are identified accurately and the far-away behavior of the rational function is described correctly.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
