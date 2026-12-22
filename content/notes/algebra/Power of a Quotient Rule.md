+++
title = "Power of a Quotient Rule"
description = ""
date = 2026-12-18T08:36:49-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what the power of a quotient rule is and when it applies, and explore this rule through examples showing how an exponent outside parentheses applies separately to the numerator and denominator—whether these are numbers, variables, products, fractions, or negative values—while noting that the denominator must never be zero and that the rule does not distribute term by term over sums or differences.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The power of a quotient rule states that when a quotient is raised to a power, the exponent applies to the numerator and the denominator separately. Its general mathematical form is

\[
\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}
\]

where \( a \) is the numerator, \( b \) is the denominator, and \( n \) is the exponent outside the parentheses. The rule works because raising the fraction to the power \( n \) means multiplying the fraction by itself \( n \) times, which produces \( n \) copies of \( a \) in the numerator and \( n \) copies of \( b \) in the denominator. The denominator must be nonzero, since division by zero is undefined, and the rule extends to numerators and denominators that are themselves products or expressions grouped in parentheses.

**Example 1: whole-number numerator and denominator.** Raising \( \frac{2}{3} \) to the power 2 gives

\[
\left(\frac{2}{3}\right)^2 = \frac{2^2}{3^2} = \frac{4}{9}
\]

so the exponent applies to both the top and the bottom of the fraction.

**Example 2: a variable in the numerator.** Raising \( \frac{x}{4} \) to the power 3 gives

\[
\left(\frac{x}{4}\right)^3 = \frac{x^3}{4^3} = \frac{x^3}{64}
\]

showing that the variable receives the exponent along with the number in the denominator.

**Example 3: variables in both parts.** Raising \( \frac{x}{y} \) to the power 5 gives

\[
\left(\frac{x}{y}\right)^5 = \frac{x^5}{y^5}
\]

so the exponent applies to the numerator and the denominator separately, with the base \( y \) required to be nonzero.

**Example 4: a coefficient and a variable.** Raising \( \frac{2x}{3} \) to the power 2 gives

\[
\left(\frac{2x}{3}\right)^2 = \frac{(2x)^2}{3^2} = \frac{4x^2}{9}
\]

which combines the power of a quotient rule with the power of a product rule, since the numerator \( 2x \) is itself a product.

**Example 5: a negative exponent.** Raising \( \frac{2}{3} \) to the power \( -2 \) gives

\[
\left(\frac{2}{3}\right)^{-2} = \frac{2^{-2}}{3^{-2}} = \frac{\frac{1}{4}}{\frac{1}{9}} = \frac{9}{4}
\]

which matches the alternative method of flipping the fraction first, \( \left(\frac{3}{2}\right)^2 = \frac{9}{4} \), showing that the rule works with negative exponents.

**Example 6: a negative sign inside.** Raising \( \frac{-4}{5} \) to the power 3 gives

\[
\left(\frac{-4}{5}\right)^3 = \frac{(-4)^3}{5^3} = \frac{-64}{125}
\]

so the sign of the numerator is raised to the power along with the number, and an odd power keeps the result negative.

**Example 7: a denominator that could be zero.** The expression \( \left(\frac{x}{x - 1}\right)^2 \) equals

\[
\left(\frac{x}{x - 1}\right)^2 = \frac{x^2}{(x - 1)^2}
\]

provided \( x \neq 1 \), since the denominator would be zero at \( x = 1 \). This shows that the rule applies to algebraic denominators but the excluded values must be noted.

In every example the exponent outside the parentheses applies to the numerator and the denominator separately, whether the parts are numbers, variables, products, or negative values. When the numerator or denominator is itself a product, the power of a product rule is applied inside each part. Negative exponents follow the rule and give the same result as flipping the fraction first, and a negative sign inside follows the usual power rules. The denominator must never be zero, so excluded values must be identified when the denominator contains a variable. The rule fails for sums or differences inside the parentheses in the sense that the exponent does not distribute term by term, which is why the numerator and denominator must be grouped as single expressions. When these examples are compared, the pattern is clear: an exponent outside a quotient distributes to the numerator and the denominator separately.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
