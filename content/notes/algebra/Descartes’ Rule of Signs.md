+++
title = "Descartes' Rule of Signs"
description = ""
date = 2026-12-24T06:27:46-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what Descartes' rule of signs states—that the number of positive real zeros of a polynomial with real coefficients is either equal to the number of sign changes in \( f(x) \) or less by an even number, and the number of negative real zeros is determined the same way from \( f(-x) \), with zeros counted with multiplicity—and explore how the rule is applied through worked examples that count sign changes in simplified descending-order polynomials, and how its results should be interpreted as candidate counts whose even differences are accounted for by complex conjugate pairs, requiring further tools to determine the actual zeros.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Descartes' rule of signs applies to a polynomial \(f(x) = a_n x^n + \cdots + a_1 x + a_0\) with real coefficients written in descending order with all like terms combined and any zero coefficients omitted, and it says that the number of positive real zeros is either equal to the number of sign changes between consecutive nonzero coefficients of \(f(x)\) or less than that by an even number, while the number of negative real zeros is either equal to the number of sign changes between consecutive nonzero coefficients of \(f(-x)\) or less than that by an even number. In symbols, if \(f(x)\) has \(s\) sign changes, then the number of positive real zeros is one of

\[
s, \ s - 2, \ s - 4, \ \ldots
\]

down to the smallest nonnegative value of the same parity, and the same count applied to \(f(-x)\) gives the possible numbers of negative real zeros. Zeros are counted with multiplicity, so a repeated zero is counted as many times as its multiplicity, and the rule applies to any polynomial with real coefficients and degree at least 1, requiring only that the polynomial be simplified and written in descending order.

**Worked example 1: a quadratic with two positive zeros and no negative zeros.** Consider

\[
f(x) = x^2 - 5x + 6
\]

Step 1 — Write the coefficients in descending order and list their signs. The coefficients are \(1, -5, 6\) with signs \(+,-,+\).

Step 2 — Count the sign changes in \(f(x)\). From \(+\) to \(-\) is one change, and from \(-\) to \(+\) is a second change, so there are 2 sign changes.

Step 3 — List the possible numbers of positive real zeros. The number of positive real zeros is 2 or 0, since these differ from 2 by an even number.

Step 4 — Form \(f(-x)\) and count its sign changes. Replacing \(x\) with \(-x\) gives \(f(-x) = x^2 + 5x + 6\), whose signs are \(+,+,+\), so there are 0 sign changes and therefore 0 negative real zeros.

Step 5 — Confirm with the actual factorization. Since \(x^2 - 5x + 6 = (x - 2)(x - 3)\), the zeros are \(x = 2\) and \(x = 3\), both positive, so the count of 2 positive zeros and 0 negative zeros matches the rule.

**Worked example 2: a cubic with three positive zeros and no negative zeros.** Consider

\[
f(x) = x^3 - 6x^2 + 11x - 6
\]

Step 1 — List the signs of the coefficients. The signs are \(+,-,+,-\) for the coefficients \(1, -6, 11, -6\).

Step 2 — Count the sign changes in \(f(x)\). The signs alternate at every step, giving 3 sign changes.

Step 3 — List the possible numbers of positive real zeros. The number of positive real zeros is 3 or 1.

Step 4 — Form \(f(-x)\) and count its sign changes. Substituting \(-x\) gives \(-x^3 - 6x^2 - 11x - 6\), whose signs are \(-,-,-,-\), so there are 0 sign changes and therefore 0 negative real zeros.

Step 5 — Confirm with the actual factorization. Since \(f(x) = (x - 1)(x - 2)(x - 3)\), the zeros are \(x = 1\), \(x = 2\), and \(x = 3\), all positive, so the count of 3 positive zeros and 0 negative zeros matches the rule.

**Worked example 3: a cubic with one positive zero and no negative zeros.** Consider

\[
f(x) = x^3 + 1
\]

Step 1 — List the signs of the coefficients, including the missing terms. The polynomial is \(x^3 + 0x^2 + 0x + 1\), and omitting zero coefficients the signs are \(+,+\).

Step 2 — Count the sign changes in \(f(x)\). Both nonzero coefficients are positive, so there are 0 sign changes, meaning there are 0 positive real zeros.

Step 3 — List the possible numbers of negative real zeros after forming \(f(-x)\). Substituting \(-x\) gives \(-x^3 + 1\), whose signs are \(-,+\), giving 1 sign change, so there is exactly 1 negative real zero.

Step 4 — Confirm with the actual factorization. Since \(x^3 + 1 = (x + 1)(x^2 - x + 1)\), the only real zero is \(x = -1\), negative, and the quadratic factor has no real zeros, so the count of 0 positive zeros and 1 negative zero matches the rule.

**Worked example 4: a quartic with two positive and two negative zeros.** Consider

\[
f(x) = x^4 - 5x^2 + 4
\]

Step 1 — Write all terms including zero coefficients and list the signs. The polynomial is \(x^4 + 0x^3 - 5x^2 + 0x + 4\), and omitting zero coefficients the signs are \(+, -, +\).

Step 2 — Count the sign changes in \(f(x)\). From \(+\) to \(-\) is one change and from \(-\) to \(+\) is a second change, so there are 2 sign changes, and the number of positive real zeros is 2 or 0.

Step 3 — Form \(f(-x)\) and count its sign changes. Substituting \(-x\) gives \(x^4 - 5x^2 + 4\), the same polynomial, so there are also 2 sign changes and the number of negative real zeros is 2 or 0.

Step 4 — Confirm with the actual factorization. Since \(x^4 - 5x^2 + 4 = (x - 1)(x + 1)(x - 2)(x + 2)\), the zeros are \(x = 1\), \(x = -1\), \(x = 2\), and \(x = -2\), which is 2 positive and 2 negative, matching the rule.

**Worked example 5: a cubic with repeated zeros and a change in multiplicity counting.** Consider

\[
f(x) = (x - 2)^2(x + 3)
\]

Step 1 — Expand or read the sign pattern from the expanded polynomial. Expanding gives \(f(x) = x^3 - x^2 - 8x + 12\), whose signs are \(+,-,-,+\).

Step 2 — Count the sign changes in \(f(x)\). From \(+\) to \(-\) is one change, from \(-\) to \(-\) is none, and from \(-\) to \(+\) is a second change, so there are 2 sign changes, and the number of positive real zeros counted with multiplicity is 2 or 0.

Step 3 — Form \(f(-x)\) and count its sign changes. Substituting \(-x\) gives \(-x^3 - x^2 + 8x + 12\), whose signs are \(-,-,+,+\), giving 1 sign change, so there is exactly 1 negative real zero counted with multiplicity.

Step 4 — Confirm with the factorization. The zero \(x = 2\) has multiplicity 2, so it counts as 2 positive real zeros, and the zero \(x = -3\) has multiplicity 1, so it counts as 1 negative real zero, matching the rule exactly.

In each example the rule gave a set of possible counts for positive and negative real zeros by counting sign changes in \(f(x)\) and \(f(-x)\), and the actual factorization confirmed which possibility occurred. The possible numbers obtained from the rule must be interpreted as a list of candidates that differ by even numbers, not as a guarantee of a particular count, so the rule narrows the possibilities but does not identify the exact number of real zeros or their values. The missing count between the real zeros and the degree is accounted for by complex zeros, which come in conjugate pairs for polynomials with real coefficients, and the even difference between successive candidates reflects those pairs. To determine which candidate is correct, the polynomial must be factored, tested with the rational zero theorem and synthetic division, or examined with other tools, and the rule cannot locate the zeros or describe their multiplicities beyond the count it permits. The rule is most useful as a quick check that limits the search for real zeros and confirms whether a proposed factorization is consistent with the sign pattern. When the possible counts are treated as candidates rather than conclusions, Descartes' rule of signs is applied and interpreted correctly.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
