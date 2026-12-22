+++
title = "Pythagorean Theorem"
description = ""
date = 2026-12-21T09:07:16-08:00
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
variation = "theorem"
subjects = ["geometry","algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the Pythagorean theorem states—that in a right triangle, the square of the hypotenuse equals the sum of the squares of the two legs, written \( a^2 + b^2 = c^2 \)—and how to identify the hypotenuse as the longest side opposite the right angle, and explore its application through worked examples that solve for an unknown hypotenuse by adding the squares of the legs and solve for a missing leg by subtracting from the square of the hypotenuse, keeping only the positive square root since lengths are positive.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The Pythagorean theorem states that in a right triangle, the square of the length of the hypotenuse equals the sum of the squares of the lengths of the two legs. Its general mathematical form is

\[
a^2 + b^2 = c^2
\]

where \(a\) and \(b\) are the lengths of the two legs, the sides that form the right angle, and \(c\) is the length of the hypotenuse, the longest side opposite the right angle. The theorem applies only to right triangles, and it is used to find a missing side length when the other two are known, or to check whether a triangle is a right triangle. The hypotenuse is always the side across from the right angle and is always longer than either leg, so its length is found by taking the positive square root of the sum of the squares of the legs.

**Worked example 1: finding the hypotenuse from the two legs.** A right triangle has legs of length 6 centimeters and 8 centimeters. Find the length of the hypotenuse.

Step 1 — Identify the known and unknown sides. The legs are \(a = 6\) and \(b = 8\), and the hypotenuse \(c\) is unknown.

Step 2 — Substitute the known lengths into the Pythagorean theorem:

\[
6^2 + 8^2 = c^2
\]

Step 3 — Square each leg and add:

\[
36 + 64 = c^2
\]

which simplifies to

\[
100 = c^2
\]

Step 4 — Take the positive square root to find the hypotenuse, since a length must be positive:

\[
c = \sqrt{100} = 10
\]

So the hypotenuse is 10 centimeters, and checking gives \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\), confirming the result.

**Worked example 2: finding a missing leg from the hypotenuse and the other leg.** A right triangle has a hypotenuse of length 13 inches and one leg of length 5 inches. Find the length of the other leg.

Step 1 — Identify the known and unknown sides. The hypotenuse is \(c = 13\), one leg is \(a = 5\), and the other leg \(b\) is unknown.

Step 2 — Substitute the known lengths into the Pythagorean theorem:

\[
5^2 + b^2 = 13^2
\]

Step 3 — Square the known sides:

\[
25 + b^2 = 169
\]

Step 4 — Isolate \(b^2\) by subtracting 25 from both sides:

\[
b^2 = 169 - 25 = 144
\]

Step 5 — Take the positive square root, since a length must be positive:

\[
b = \sqrt{144} = 12
\]

So the missing leg is 12 inches, and checking gives \(5^2 + 12^2 = 25 + 144 = 169 = 13^2\), confirming the result.

In both examples the Pythagorean theorem is applied by identifying the hypotenuse as the side opposite the right angle and the two legs as the sides forming the right angle, substituting the known lengths into \(a^2 + b^2 = c^2\), and solving for the missing side. When the hypotenuse is unknown, the squares of the legs are added and the positive square root is taken; when a leg is unknown, the square of the other leg is subtracted from the square of the hypotenuse before taking the positive square root. Lengths are always positive, so only the positive square root is kept. When these steps are followed, missing side lengths of right triangles are found accurately and the results are verified.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
