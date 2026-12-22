+++
title = "Powers of the Imaginary Unit"
description = ""
date = 2026-12-21T07:26:26-08:00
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
Understand how to simplify powers of the imaginary unit \( i \) by using the repeating cycle of four—\( i^1 = i \), \( i^2 = -1 \), \( i^3 = -i \), \( i^4 = 1 \)—and by dividing the exponent by 4 so the remainder determines the result, as shown through worked examples that remove multiples of 4 and evaluate the remaining power from the cycle.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The powers of the imaginary unit repeat in a fixed cycle of four because \(i^2 = -1\), giving \(i^1 = i\), \(i^2 = -1\), \(i^3 = -i\), and \(i^4 = 1\), after which the pattern starts over. To simplify a power of \(i\), divide the exponent by 4 and use the remainder: a remainder of 0 gives 1, a remainder of 1 gives \(i\), a remainder of 2 gives \(-1\), and a remainder of 3 gives \(-i\). The procedure works because \(i^4 = 1\), so any multiple of 4 in the exponent contributes a factor of 1 and can be removed, leaving only the remainder to determine the result.

**Worked example 1: simplifying a power with a remainder of 2.** Simplify \(i^{18}\).

Step 1 — Divide the exponent by 4 and find the remainder. Dividing 18 by 4 gives 4 with a remainder of 2, since

\[
18 = 4 \cdot 4 + 2
\]

Step 2 — Rewrite the power using the multiple of 4:

\[
i^{18} = i^{16 + 2} = i^{16} \cdot i^2
\]

Step 3 — Replace \(i^{16}\) with 1, since 16 is a multiple of 4 and \(i^{16} = (i^4)^4 = 1^4 = 1\):

\[
i^{18} = 1 \cdot i^2 = i^2
\]

Step 4 — Replace \(i^2\) with \(-1\):

\[
i^{18} = -1
\]

so the power simplifies to \(-1\), matching the remainder-2 case of the cycle.

**Worked example 2: simplifying a power with a remainder of 3.** Simplify \(i^{27}\).

Step 1 — Divide the exponent by 4 and find the remainder. Dividing 27 by 4 gives 6 with a remainder of 3, since

\[
27 = 4 \cdot 6 + 3
\]

Step 2 — Rewrite the power using the multiple of 4:

\[
i^{27} = i^{24 + 3} = i^{24} \cdot i^3
\]

Step 3 — Replace \(i^{24}\) with 1, since 24 is a multiple of 4 and \(i^{24} = (i^4)^6 = 1^6 = 1\):

\[
i^{27} = 1 \cdot i^3 = i^3
\]

Step 4 — Replace \(i^3\) with \(-i\), since \(i^3 = i^2 \cdot i = (-1)i = -i\):

\[
i^{27} = -i
\]

so the power simplifies to \(-i\), matching the remainder-3 case of the cycle.

In both examples the exponent is divided by 4, the multiple of 4 is removed using \(i^4 = 1\), and the remaining power is evaluated from the cycle \(i, -1, -i, 1\) according to the remainder. A remainder of 0 gives 1, 1 gives \(i\), 2 gives \(-1\), and 3 gives \(-i\), so the whole calculation reduces to finding the remainder. Negative exponents can be handled by first rewriting \(i^{-n} = 1/i^n\) and then applying the same cycle. When these steps are followed, any power of the imaginary unit is simplified accurately and quickly.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
