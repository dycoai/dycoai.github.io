+++
title = "Dividing Complex Numbers"
description = ""
date = 2026-12-21T07:21:48-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to divide complex numbers by multiplying the numerator and denominator by the complex conjugate of the denominator, simplifying the denominator to a real number, expanding the numerator using \( i^2 = -1 \), and writing the result in standard form \( a + bi \), as shown through worked examples that handle positive and negative imaginary parts and verify the quotient by multiplying back.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Dividing complex numbers means writing the quotient of two complex numbers in standard form \(a + bi\), which is done by multiplying the numerator and the denominator by the complex conjugate of the denominator. In general, for \(z_1 = a + bi\) and \(z_2 = c + di\) with \(z_2 \ne 0\), the quotient is

\[
\frac{z_1}{z_2} = \frac{a + bi}{c + di} \cdot \frac{c - di}{c - di} = \frac{(a + bi)(c - di)}{c^2 + d^2}
\]

where \(c - di\) is the conjugate of the denominator, the denominator becomes the real number \(c^2 + d^2\) because \((c + di)(c - di) = c^2 - d^2 i^2 = c^2 + d^2\), and the numerator is expanded and then split into real and imaginary parts. The procedure removes the imaginary unit from the denominator and produces a single complex number in standard form, with the conjugate chosen because multiplying a complex number by its conjugate always gives a nonnegative real result.

**Worked example 1: dividing two complex numbers with positive parts.** Find \(\frac{4 + 3i}{2 + i}\).

Step 1 — Identify the conjugate of the denominator. The denominator is \(2 + i\), so its conjugate is \(2 - i\).

Step 2 — Multiply numerator and denominator by the conjugate:

\[
\frac{4 + 3i}{2 + i} \cdot \frac{2 - i}{2 - i} = \frac{(4 + 3i)(2 - i)}{(2 + i)(2 - i)}
\]

Step 3 — Simplify the denominator using the difference of squares:

\[
(2 + i)(2 - i) = 2^2 - i^2 = 4 - (-1) = 5
\]

Step 4 — Expand the numerator:

\[
(4 + 3i)(2 - i) = 8 - 4i + 6i - 3i^2 = 8 + 2i - 3(-1) = 11 + 2i
\]

Step 5 — Write the quotient and separate the parts:

\[
\frac{11 + 2i}{5} = \frac{11}{5} + \frac{2}{5}i
\]

so the quotient is \(\frac{11}{5} + \frac{2}{5}i\), and checking by multiplying \(\left(\frac{11}{5} + \frac{2}{5}i\right)(2 + i)\) gives \(\frac{22}{5} + \frac{11}{5}i + \frac{4}{5}i + \frac{2}{5}i^2 = \frac{22}{5} - \frac{2}{5} + \frac{15}{5}i = 4 + 3i\), confirming the result.

**Worked example 2: dividing complex numbers with a negative imaginary part.** Find \(\frac{5 - 2i}{3 - 4i}\).

Step 1 — Identify the conjugate of the denominator. The denominator is \(3 - 4i\), so its conjugate is \(3 + 4i\).

Step 2 — Multiply numerator and denominator by the conjugate:

\[
\frac{5 - 2i}{3 - 4i} \cdot \frac{3 + 4i}{3 + 4i} = \frac{(5 - 2i)(3 + 4i)}{(3 - 4i)(3 + 4i)}
\]

Step 3 — Simplify the denominator:

\[
(3 - 4i)(3 + 4i) = 3^2 - (4i)^2 = 9 - 16i^2 = 9 + 16 = 25
\]

Step 4 — Expand the numerator:

\[
(5 - 2i)(3 + 4i) = 15 + 20i - 6i - 8i^2 = 15 + 14i + 8 = 23 + 14i
\]

Step 5 — Write the quotient and separate the parts:

\[
\frac{23 + 14i}{25} = \frac{23}{25} + \frac{14}{25}i
\]

so the quotient is \(\frac{23}{25} + \frac{14}{25}i\), and checking by multiplying \(\left(\frac{23}{25} + \frac{14}{25}i\right)(3 - 4i)\) gives \(\frac{69}{25} - \frac{92}{25}i + \frac{42}{25}i - \frac{56}{25}i^2 = \frac{69}{25} + \frac{56}{25} + \left(-\frac{92}{25} + \frac{42}{25}\right)i = \frac{125}{25} - \frac{50}{25}i = 5 - 2i\), confirming the result.

In both examples the procedure is the same: multiply numerator and denominator by the conjugate of the denominator, simplify the denominator to the real number \(c^2 + d^2\), expand the numerator using \(i^2 = -1\), and split the result into real and imaginary parts in standard form. The conjugate removes the imaginary unit from the denominator because a complex number times its conjugate is always a nonnegative real number, and the final answer is checked by multiplying the quotient back by the original denominator. When these steps are followed, complex numbers are divided accurately and the results are verified.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
