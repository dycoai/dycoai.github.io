+++
title = "Deriving the Quadratic Formula"
description = ""
date = 2026-12-23T09:06:16-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how the quadratic formula is derived from the general quadratic equation \(ax^2 + bx + c = 0\) by completing the square—isolating the variable terms, dividing by the leading coefficient, adding the square of half the \(x\)-coefficient to both sides, rewriting the left side as a perfect square, and applying the square root property—and how the sign of the discriminant \(b^2 - 4ac\) determines whether the two roots are distinct real numbers, a repeated real root, or complex conjugates, as shown through the general derivation and two worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Deriving the quadratic formula from the general quadratic equation means starting with \(ax^2 + bx + c = 0\), where \(a\), \(b\), and \(c\) are real constants with \(a \ne 0\), and using completing the square to solve for \(x\) in terms of the coefficients. The purpose is to obtain a single formula that gives the solutions of every quadratic equation, so no factoring or separate completing-the-square work is needed for each problem. The derivation assumes \(a \ne 0\), since otherwise the equation is linear rather than quadratic, and it assumes the coefficients are real numbers, though the resulting formula is interpreted in the complex number system when the discriminant is negative so that the square root of a negative number is handled with the imaginary unit \(i\).

**General derivation.**

Step 1 — Start with the general quadratic equation:

\[
ax^2 + bx + c = 0
\]

Step 2 — Isolate the variable terms on one side by subtracting \(c\) from both sides:

\[
ax^2 + bx = -c
\]

Step 3 — Divide both sides by the nonzero leading coefficient \(a\) so the coefficient of \(x^2\) becomes 1:

\[
x^2 + \frac{b}{a}x = -\frac{c}{a}
\]

Step 4 — Complete the square on the left side. Take half of the \(x\)-coefficient \(b/a\), which is \(b/(2a)\), and square it to get \(b^2/(4a^2)\), then add that value to both sides:

\[
x^2 + \frac{b}{a}x + \frac{b^2}{4a^2} = -\frac{c}{a} + \frac{b^2}{4a^2}
\]

Step 5 — Rewrite the left side as a perfect square:

\[
\left(x + \frac{b}{2a}\right)^2 = -\frac{c}{a} + \frac{b^2}{4a^2}
\]

Step 6 — Combine the right side over the common denominator \(4a^2\). Write \(-c/a\) as \(-4ac/(4a^2)\):

\[
\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}
\]

Step 7 — Apply the square root property to both sides. The quantity on the right may be positive, zero, or negative, so the solutions are interpreted in the real or complex number system depending on the sign of the discriminant \(b^2 - 4ac\), and the symbol \(\pm\) accounts for both square roots:

\[
x + \frac{b}{2a} = \pm \frac{\sqrt{b^2 - 4ac}}{2a}
\]

Step 8 — Isolate \(x\) by subtracting \(b/(2a)\) from both sides:

\[
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
\]

Step 9 — Combine the fractions over the common denominator \(2a\) to obtain the quadratic formula:

\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

The discriminant \(b^2 - 4ac\) determines how the roots arise: if it is positive, the square root is a positive real number and the two roots are distinct real numbers; if it is zero, the square root is zero and the two roots coincide into one repeated real root; and if it is negative, the square root is imaginary and the two roots are complex conjugates involving \(i\). Thus the formula produces two roots in the complex number system when counting multiplicity, with real roots when the discriminant is nonnegative.

**Worked example 1: deriving the roots of a specific quadratic by completing the square and comparing with the formula.** Use the derivation procedure on

\[
2x^2 - 8x + 3 = 0
\]

Step 1 — Subtract 3 from both sides:

\[
2x^2 - 8x = -3
\]

Step 2 — Divide by the leading coefficient 2:

\[
x^2 - 4x = -\frac{3}{2}
\]

Step 3 — Complete the square. Half of \( -4 \) is \( -2 \), whose square is 4, so add 4 to both sides:

\[
x^2 - 4x + 4 = -\frac{3}{2} + 4
\]

Step 4 — Rewrite the left side as a perfect square and simplify the right side:

\[
(x - 2)^2 = -\frac{3}{2} + \frac{8}{2} = \frac{5}{2}
\]

Step 5 — Apply the square root property:

\[
x - 2 = \pm \sqrt{\frac{5}{2}}
\]

Step 6 — Isolate \(x\):

\[
x = 2 \pm \sqrt{\frac{5}{2}} = 2 \pm \frac{\sqrt{10}}{2}
\]

Step 7 — Compare with the quadratic formula. Here \(a = 2\), \(b = -8\), and \(c = 3\), so the discriminant is \((-8)^2 - 4(2)(3) = 64 - 24 = 40\), which is positive, giving two distinct real roots:

\[
x = \frac{8 \pm \sqrt{40}}{4} = \frac{8 \pm 2\sqrt{10}}{4} = 2 \pm \frac{\sqrt{10}}{2}
\]

which matches the result from completing the square, confirming the derivation.

**Worked example 2: deriving the roots of a quadratic with a negative discriminant and interpreting them in the complex number system.** Use the derivation procedure on

\[
x^2 + 4x + 13 = 0
\]

Step 1 — Subtract 13 from both sides:

\[
x^2 + 4x = -13
\]

Step 2 — The leading coefficient is 1, so no division is needed.

Step 3 — Complete the square. Half of 4 is 2, whose square is 4, so add 4 to both sides:

\[
x^2 + 4x + 4 = -13 + 4
\]

Step 4 — Rewrite the left side as a perfect square and simplify the right side:

\[
(x + 2)^2 = -9
\]

Step 5 — Apply the square root property in the complex number system. Since the right side is negative, write \(-9 = 9i^2\) and take both square roots:

\[
x + 2 = \pm 3i
\]

Step 6 — Isolate \(x\):

\[
x = -2 \pm 3i
\]

Step 7 — Compare with the quadratic formula. Here \(a = 1\), \(b = 4\), and \(c = 13\), so the discriminant is \(4^2 - 4(1)(13) = 16 - 52 = -36\), which is negative, giving two complex conjugate roots:

\[
x = \frac{-4 \pm \sqrt{-36}}{2} = \frac{-4 \pm 6i}{2} = -2 \pm 3i
\]

which matches the result from completing the square and confirms that a negative discriminant produces complex roots interpreted with the imaginary unit \(i\).

In both examples the derivation procedure follows the same steps as the general derivation: isolate the variable terms, divide by the leading coefficient, complete the square by adding the square of half the \(x\)-coefficient to both sides, rewrite the left side as a perfect square, and apply the square root property. The sign of the discriminant determines whether the roots are distinct real numbers, a repeated real root, or complex conjugates, and the quadratic formula reproduces exactly the same roots as completing the square for each specific equation. When these steps are followed, the quadratic formula is derived correctly and applied consistently to specific equations.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
