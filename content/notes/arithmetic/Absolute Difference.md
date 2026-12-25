+++
title = "Absolute Difference"
description = ""
date = 2026-12-25T08:16:49-08:00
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
variation = "definition"
subjects = ["arithmetic","algebra","statistics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
The absolute difference between two quantities is the absolute value of their difference, written in general mathematical form as \( |a - b| \), where \( a \) and \( b \) are real numbers, and it measures the numerical distance between them on the number line regardless of which quantity is written first—because the absolute value makes the result nonnegative, \( |a - b| \) and \( |b - a| \) are equal, so the order of the two quantities does not change the distance, and the result is zero only when the quantities are equal—as shown through examples computing the absolute difference between two numbers in both orders to get the same result of 5, and verifying that the absolute difference of the distances from a point on a hyperbola to its two foci equals the constant \( 2a = 6 \).
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The absolute difference between two quantities is the absolute value of their difference, written in general mathematical form as

\[
|a - b|
\]

where \(a\) and \(b\) are real numbers, and it measures the numerical distance between them on the number line regardless of which quantity is written first. Because the absolute value makes the result nonnegative, \(|a - b|\) and \(|b - a|\) are equal, so the order of the two quantities does not change the distance, and the result is zero only when the two quantities are equal. The absolute difference is therefore a symmetric measure of separation, and it is the quantity that appears in distance formulas and in the geometric definition of a hyperbola.

**Example 1: the absolute difference between two numbers and its symmetry.** Find the absolute difference between 9 and 4, and compare it with the absolute difference between 4 and 9.

Step 1 — Compute the difference in the first order:

\[
9 - 4 = 5
\]

and take the absolute value to get

\[
|9 - 4| = |5| = 5
\]

Step 2 — Compute the difference in the reversed order:

\[
4 - 9 = -5
\]

and take the absolute value to get

\[
|4 - 9| = |-5| = 5
\]

Step 3 — Interpret the results. Both orders give the same absolute difference of 5, which is the distance between 9 and 4 on the number line, since 9 is 5 units to the right of 4 and 4 is 5 units to the left of 9. The sign of the subtraction records direction, but the absolute value removes the direction and keeps only the distance, so the order of the two quantities does not matter.

**Example 2: the absolute difference as the constant in the definition of a hyperbola.** For the hyperbola

\[
\frac{x^2}{9} - \frac{y^2}{16} = 1
\]

the foci are at \((5, 0)\) and \((-5, 0)\), and every point on the hyperbola satisfies the condition that the absolute difference of its distances to the two foci equals the constant \(2a = 6\). Consider the vertex \((3, 0)\) and verify the condition.

Step 1 — Compute the distance from the vertex \((3, 0)\) to the first focus \((5, 0)\):

\[
|5 - 3| = 2
\]

Step 2 — Compute the distance from the vertex \((3, 0)\) to the second focus \((-5, 0)\):

\[
|3 - (-5)| = |8| = 8
\]

Step 3 — Take the absolute difference of the two distances:

\[
|8 - 2| = 6
\]

which equals the constant \(2a = 6\), confirming that the vertex satisfies the defining condition of the hyperbola. The absolute difference makes the result independent of which focus is considered first, so the condition can be written as

\[
\left| \, |PF_1| - |PF_2| \, \right| = 6
\]

for any point \(P\) on the hyperbola, where \(F_1\) and \(F_2\) are the foci, and the absolute value ensures that the difference is measured as a positive distance regardless of which focus is farther from the point.

In both examples the absolute difference \(|a - b|\) measured the distance between two quantities independently of their order, giving 5 for both \(|9 - 4|\) and \(|4 - 9|\) and giving the constant 6 for the difference of distances from a point on the hyperbola to its two foci regardless of which distance is subtracted from which. The absolute value removes the direction of the subtraction and leaves only the separation, so the result is always nonnegative and symmetric in the two quantities. When this interpretation is applied, the absolute difference correctly measures numerical distance and appears naturally in geometric conditions such as the definition of a hyperbola.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]