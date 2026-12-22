+++
title = "Solving Rational Equations"
description = ""
date = 2026-12-20T08:59:06-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand how to solve a rational equation by identifying the excluded values that make any denominator zero, multiplying both sides by the least common denominator to clear the fractions, solving the resulting polynomial equation, and checking each candidate solution against the excluded values, and explore this procedure through worked examples that show each step in order.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving a rational equation means finding every value of the variable that makes an equation containing fractions true, where the variable appears in at least one denominator. The procedure is to identify the excluded values that make any denominator zero, multiply both sides by the least common denominator to clear the fractions, solve the resulting polynomial equation, and then check each candidate against the excluded values and the original equation. The purpose is to turn the fraction equation into a simpler polynomial equation that can be solved by familiar methods, while the excluded values and the final check ensure that no extraneous solution is accepted and no valid solution is lost.

**Worked example 1: an equation with two fractions and linear denominators.** Solve

\[
\frac{3}{x - 1} = \frac{2}{x + 2}
\]

Step 1 — Identify the excluded values. The denominators are \( x - 1 \) and \( x + 2 \), so \( x = 1 \) and \( x = -2 \) are excluded from the domain.

Step 2 — Find the least common denominator. The denominators \( x - 1 \) and \( x + 2 \) share no factor, so the least common denominator is \( (x - 1)(x + 2) \).

Step 3 — Multiply both sides by the least common denominator to clear the fractions:

\[
(x - 1)(x + 2) \cdot \frac{3}{x - 1} = (x - 1)(x + 2) \cdot \frac{2}{x + 2}
\]

Step 4 — Simplify each side. Cancelling the matching factors gives

\[
3(x + 2) = 2(x - 1)
\]

Step 5 — Distribute and solve the resulting linear equation:

\[
3x + 6 = 2x - 2
\]

Subtracting \( 2x \) gives \( x + 6 = -2 \), and subtracting 6 gives

\[
x = -8
\]

Step 6 — Check against the excluded values. Since \( x = -8 \) is neither 1 nor \( -2 \), it is not excluded, and substituting into the original equation gives \( \frac{3}{-8 - 1} = \frac{3}{-9} = -\frac{1}{3} \) on the left and \( \frac{2}{-8 + 2} = \frac{2}{-6} = -\frac{1}{3} \) on the right, so \( x = -8 \) is a valid solution.

**Worked example 2: an equation with three fractions leading to a quadratic.** Solve

\[
\frac{1}{x} + \frac{1}{x - 3} = \frac{5}{2}
\]

Step 1 — Identify the excluded values. The denominators are \( x \) and \( x - 3 \), so \( x = 0 \) and \( x = 3 \) are excluded from the domain.

Step 2 — Find the least common denominator. The denominators are \( x \), \( x - 3 \), and 2, so the least common denominator is \( 2x(x - 3) \).

Step 3 — Multiply both sides by the least common denominator to clear the fractions:

\[
2x(x - 3)\left(\frac{1}{x} + \frac{1}{x - 3}\right) = 2x(x - 3) \cdot \frac{5}{2}
\]

Step 4 — Distribute and simplify each term. The first term becomes \( 2(x - 3) \), the second becomes \( 2x \), and the right side becomes \( 5x(x - 3) \), giving

\[
2(x - 3) + 2x = 5x(x - 3)
\]

Step 5 — Simplify and solve the resulting quadratic equation. Expanding both sides gives

\[
2x - 6 + 2x = 5x^2 - 15x
\]

so

\[
4x - 6 = 5x^2 - 15x
\]

Bringing all terms to one side gives

\[
5x^2 - 19x + 6 = 0
\]

Step 6 — Factor the quadratic. Two numbers that multiply to \( 5 \cdot 6 = 30 \) and add to \( -19 \) are \( -15 \) and \( -4 \), so the quadratic factors as

\[
(5x - 1)(x - 6) = 0
\]

which gives the candidates \( x = \frac{1}{5} \) and \( x = 6 \).

Step 7 — Check against the excluded values. Neither \( \frac{1}{5} \) nor 6 equals 0 or 3, so both candidates survive the exclusion check, and substituting each into the original equation confirms that both make the equation true. The solution set is

\[
\left\{\frac{1}{5}, \ 6\right\}
\]

In both examples the procedure is the same: identify the excluded values from every denominator, multiply both sides by the least common denominator, solve the resulting polynomial equation, and check each candidate against the excluded values and the original equation. The excluded values catch extraneous solutions that may appear after clearing fractions, and the final substitution confirms that each kept solution truly satisfies the original equation. A candidate that matches an excluded value is rejected even if it satisfies the cleared equation. When these steps are followed, rational equations are solved accurately and the solution set is complete.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
