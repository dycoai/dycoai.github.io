+++
title = "Adding and Subtracting Complex Numbers"
description = ""
date = 2026-12-21T07:13:00-08:00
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
Understand how to add and subtract complex numbers by combining the real parts with the real parts and the imaginary parts with the imaginary parts separately, keeping the result in the standard form \(a + bi\), as shown through worked examples that identify each part, perform the corresponding addition or subtraction, and check the result.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Adding and subtracting complex numbers means combining the real parts with the real parts and the imaginary parts with the imaginary parts separately, so the result stays in the standard form \(a + bi\). In general, if \(z_1 = a + bi\) and \(z_2 = c + di\), then addition is

\[
z_1 + z_2 = (a + c) + (b + d)i
\]

and subtraction is

\[
z_1 - z_2 = (a - c) + (b - d)i
\]

where the real parts \(a\) and \(c\) are combined into a new real part and the imaginary coefficients \(b\) and \(d\) are combined into a new imaginary part. The procedure works because the imaginary unit \(i\) behaves like a variable under addition and subtraction, so like parts can be collected and the \(i\) factor is kept in the final result.

**Worked example 1: adding two complex numbers.** Given \(z_1 = 3 + 5i\) and \(z_2 = -2 + 4i\), find \(z_1 + z_2\).

Step 1 — Identify the real parts. The real parts are \(3\) and \(-2\), so \(a = 3\) and \(c = -2\).

Step 2 — Identify the imaginary parts. The imaginary coefficients are \(5\) and \(4\), so \(b = 5\) and \(d = 4\).

Step 3 — Add the real parts:

\[
3 + (-2) = 1
\]

Step 4 — Add the imaginary parts:

\[
5 + 4 = 9
\]

so the imaginary part is \(9i\).

Step 5 — Write the result in standard form:

\[
z_1 + z_2 = 1 + 9i
\]

and checking by collecting terms directly gives \((3 - 2) + (5 + 4)i = 1 + 9i\), confirming the sum.

**Worked example 2: subtracting two complex numbers.** Given \(z_1 = 4 - 2i\) and \(z_2 = 6 + 3i\), find \(z_1 - z_2\).

Step 1 — Identify the real parts. The real parts are \(4\) and \(6\), so \(a = 4\) and \(c = 6\).

Step 2 — Identify the imaginary parts. The imaginary coefficients are \(-2\) and \(3\), so \(b = -2\) and \(d = 3\).

Step 3 — Subtract the real parts:

\[
4 - 6 = -2
\]

Step 4 — Subtract the imaginary parts:

\[
-2 - 3 = -5
\]

so the imaginary part is \(-5i\).

Step 5 — Write the result in standard form:

\[
z_1 - z_2 = -2 - 5i
\]

and checking by distributing the subtraction gives \((4 - 6) + (-2 - 3)i = -2 - 5i\), confirming the difference.

In both examples the real parts are combined with real parts and the imaginary parts with imaginary parts, and the result is written as a real part plus an imaginary coefficient times \(i\). Addition adds the corresponding parts, while subtraction subtracts the corresponding parts, with signs carried carefully, especially when a negative imaginary coefficient or a negative real part is involved. The imaginary unit \(i\) stays in the final answer and is never changed during addition or subtraction. When these steps are followed, complex numbers are added and subtracted accurately and the results are checked.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
