+++
title = "Multiplying Complex Numbers"
description = ""
date = 2026-12-21T07:17:28-08:00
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
Understand how to multiply complex numbers by distributing every term of one complex number across the other, replacing \( i^2 \) with \( -1 \), and combining the real and imaginary parts into standard form \( a + bi \), as shown through worked examples that handle positive and negative imaginary coefficients and track signs carefully.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Multiplying complex numbers uses the distributive property together with the defining rule \(i^2 = -1\), so the product of two complex numbers is another complex number in standard form. In general, for \(z_1 = a + bi\) and \(z_2 = c + di\), the product is

\[
z_1 \cdot z_2 = (a + bi)(c + di) = ac + adi + bci + bdi^2 = (ac - bd) + (ad + bc)i
\]

where the procedure is to multiply every term of the first complex number by every term of the second, replace \(i^2\) with \(-1\), and then combine the real parts and the imaginary parts separately. The result is written in the standard form \(a + bi\), and the formula is a shortcut for the same four-product expansion, so either method gives the same answer.

**Worked example 1: multiplying two complex numbers with positive parts.** Find \((3 + 2i)(4 + 5i)\).

Step 1 — Distribute each term of the first complex number across the second:

\[
(3 + 2i)(4 + 5i) = 3(4) + 3(5i) + 2i(4) + 2i(5i)
\]

Step 2 — Multiply each pair of terms:

\[
= 12 + 15i + 8i + 10i^2
\]

Step 3 — Replace \(i^2\) with \(-1\):

\[
= 12 + 15i + 8i + 10(-1) = 12 + 15i + 8i - 10
\]

Step 4 — Combine the real parts and the imaginary parts:

\[
= (12 - 10) + (15 + 8)i = 2 + 23i
\]

so the product is

\[
(3 + 2i)(4 + 5i) = 2 + 23i
\]

**Worked example 2: multiplying complex numbers with a negative imaginary part.** Find \((2 - 3i)(5 + 4i)\).

Step 1 — Distribute each term of the first complex number across the second:

\[
(2 - 3i)(5 + 4i) = 2(5) + 2(4i) - 3i(5) - 3i(4i)
\]

Step 2 — Multiply each pair of terms:

\[
= 10 + 8i - 15i - 12i^2
\]

Step 3 — Replace \(i^2\) with \(-1\), watching the negative signs:

\[
= 10 + 8i - 15i - 12(-1) = 10 + 8i - 15i + 12
\]

Step 4 — Combine the real parts and the imaginary parts:

\[
= (10 + 12) + (8 - 15)i = 22 - 7i
\]

so the product is

\[
(2 - 3i)(5 + 4i) = 22 - 7i
\]

In both examples the procedure is the same: distribute every term of the first complex number across every term of the second, replace \(i^2\) with \(-1\), and combine the real parts and the imaginary parts into standard form. Signs must be tracked carefully, especially when a term has a negative imaginary coefficient, since the negative sign applies to both the coefficient and the \(i\). The result is always a complex number in the form \(a + bi\), and the shortcut formula \((ac - bd) + (ad + bc)i\) gives the same answer. When these steps are followed, complex numbers are multiplied accurately and the results are checked.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
