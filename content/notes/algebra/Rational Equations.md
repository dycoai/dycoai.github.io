+++
title = "Rational Equations"
description = ""
date = 2026-12-20T08:50:22-08:00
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
Understand what a rational equation is—an equation containing at least one fraction whose numerator and denominator are polynomials—and why its domain excludes values that make a denominator zero, and explore how to solve such equations by identifying excluded values, multiplying both sides by the least common denominator to clear fractions, solving the resulting equation, and checking each candidate solution against the excluded values.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A rational equation is an equation that contains at least one fraction whose numerator and denominator are polynomials in the variable. Its general form is

\[
\frac{P(x)}{Q(x)} = \frac{R(x)}{S(x)}
\]

where \(P\), \(Q\), \(R\), and \(S\) are polynomials and the denominators \(Q(x)\) and \(S(x)\) are not zero, since division by zero is undefined. The structure is a balance between two rational expressions, or between a rational expression and a polynomial, and the key feature is that the variable may appear in a denominator, which means certain values are excluded from the domain before any solving begins. To solve a rational equation, the usual strategy is to clear the denominators by multiplying both sides by their least common denominator, solve the resulting polynomial equation, and then check the solutions against the excluded values to discard any that make a denominator zero.

**Example 1: A rational equation with one fraction.** Solve

\[
\frac{2}{x} + \frac{1}{3} = \frac{5}{6}
\]

First, identify the excluded value. The denominator \(x\) cannot be zero, so \(x \neq 0\):

\[
x \neq 0
\]

Second, find the least common denominator of the fractions \(\frac{2}{x}\), \(\frac{1}{3}\), and \(\frac{5}{6}\). The denominators are \(x\), \(3\), and \(6\), so the least common denominator is \(6x\):

\[
\text{LCD} = 6x
\]

Third, multiply both sides by \(6x\) to clear the denominators:

\[
6x\left(\frac{2}{x} + \frac{1}{3}\right) = 6x\left(\frac{5}{6}\right)
\]

Fourth, distribute the \(6x\) through the left side:

\[
6x \cdot \frac{2}{x} + 6x \cdot \frac{1}{3} = 6x \cdot \frac{5}{6}
\]

Fifth, simplify each term by canceling:

\[
12 + 2x = 5x
\]

Sixth, solve for \(x\) by subtracting \(2x\) from both sides:

\[
12 = 3x
\]

Seventh, divide both sides by \(3\):

\[
x = 4
\]

Eighth, check against the excluded value \(x \neq 0\). Since \(4 \neq 0\), the solution is valid, and substituting it back into the original equation confirms:

\[
\frac{2}{4} + \frac{1}{3} = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}
\]

**Example 2: A rational equation with the variable on both sides.** Solve

\[
\frac{x}{x - 1} = \frac{3}{x - 1} + 2
\]

First, identify the excluded value. The denominator \(x - 1\) cannot be zero, so \(x \neq 1\):

\[
x \neq 1
\]

Second, find the least common denominator. Both fractions have denominator \(x - 1\), and the polynomial term \(2\) can be written with denominator \(1\), so the least common denominator is \(x - 1\):

\[
\text{LCD} = x - 1
\]

Third, multiply both sides by \(x - 1\) to clear the denominators:

\[
(x - 1)\left(\frac{x}{x - 1}\right) = (x - 1)\left(\frac{3}{x - 1} + 2\right)
\]

Fourth, distribute on the right side:

\[
x = 3 + 2(x - 1)
\]

Fifth, expand and simplify the right side:

\[
x = 3 + 2x - 2
\]

\[
x = 2x + 1
\]

Sixth, solve for \(x\) by subtracting \(2x\) from both sides:

\[
-x = 1
\]

Seventh, multiply both sides by \(-1\):

\[
x = -1
\]

Eighth, check against the excluded value \(x \neq 1\). Since \(-1 \neq 1\), the solution is valid, and substituting it back confirms:

\[
\frac{-1}{-1 - 1} = \frac{-1}{-2} = \frac{1}{2}
\]

while the right side gives

\[
\frac{3}{-1 - 1} + 2 = \frac{3}{-2} + 2 = -\frac{3}{2} + 2 = \frac{1}{2}
\]

so both sides agree and \(x = -1\) is the solution.

These equations hold under clear conditions. Every denominator must be nonzero for the equation to be defined, so the excluded values are identified first and any candidate solution equal to an excluded value must be discarded even if it satisfies the cleared equation. The least common denominator must include every factor from every denominator, since multiplying by anything less leaves fractions behind. Multiplying both sides by the least common denominator is valid because it is the same nonzero factor applied to both sides, preserving the equality. Clearing denominators can introduce extraneous solutions—values that satisfy the cleared equation but make an original denominator zero—which is why the check against the excluded values is a required step rather than an optional one. Finally, the same strategy applies whether the equation has one fraction or several, and if the cleared equation is quadratic or higher-degree, its solutions must also be filtered through the excluded values before being accepted.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
