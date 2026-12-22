+++
title = "Solving Equations with Rational Exponents"
description = ""
date = 2026-12-21T07:31:35-08:00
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
Understand how to solve equations with rational exponents by isolating the fractional power, raising both sides to the reciprocal power to clear the exponent, respecting the original real domain—where an even denominator requires a nonnegative radicand and an odd denominator allows any real radicand—and verifying every candidate in the original equation, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Solving an equation with rational exponents means finding every real value of the variable that makes an equation involving a fractional exponent true, such as \(x^{m/n}\) where the denominator of the exponent is the root index and the numerator is the power. The procedure is to isolate the rational power, raise both sides to the reciprocal power to clear the exponent, account for the original real domain by noting that an even denominator requires a nonnegative radicand while an odd denominator allows any real radicand, and then verify every candidate in the original equation. The purpose is to turn the fractional-power equation into a simpler equation for the variable while respecting the root's domain and catching any extraneous solutions that can appear when both sides are raised to an even power.

**Worked example 1: an equation with an even-denominator exponent.** Solve

\[
(x + 2)^{2/3} = 4
\]

Step 1 — Determine the original real domain. The exponent has denominator 3, which is odd, so the base \(x + 2\) may be any real number and the domain is all real numbers.

Step 2 — Raise both sides to the reciprocal power \(3/2\) to clear the exponent:

\[
\left((x + 2)^{2/3}\right)^{3/2} = 4^{3/2}
\]

Step 3 — Simplify the left side using the power rule. Multiplying the exponents gives \((2/3)(3/2) = 1\), so the left side becomes \(x + 2\):

\[
x + 2 = 4^{3/2}
\]

Step 4 — Evaluate the right side. The exponent \(3/2\) means the square root of 4 raised to the third power, so \(\sqrt{4} = 2\) and \(2^3 = 8\), giving

\[
x + 2 = 8
\]

Step 5 — Solve for \(x\). Subtracting 2 from both sides gives

\[
x = 6
\]

Step 6 — Verify the candidate in the original equation. Substituting \(x = 6\) gives \((6 + 2)^{2/3} = 8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4\), which matches the right side, so \(x = 6\) is a valid solution and the solution set is \(\{6\}\).

**Worked example 2: an equation with an even-denominator exponent and two candidates.** Solve

\[
x^{2/4} = 3
\]

Step 1 — Reduce the exponent first. The fraction \(2/4\) simplifies to \(1/2\), so the equation becomes

\[
x^{1/2} = 3
\]

Step 2 — Determine the original real domain. The reduced exponent \(1/2\) has an even denominator, so the radicand \(x\) must satisfy \(x \ge 0\) for a real result, and every candidate must meet this condition.

Step 3 — Raise both sides to the reciprocal power 2 to clear the exponent:

\[
\left(x^{1/2}\right)^2 = 3^2
\]

which gives

\[
x = 9
\]

Step 4 — Check whether a second candidate is possible. Raising both sides to an even power can suggest a negative candidate, but here the original exponent \(1/2\) requires \(x \ge 0\), so the negative value \(x = -9\) is outside the real domain and cannot be a solution. The only candidate is \(x = 9\).

Step 5 — Verify the candidate in the original equation. Substituting \(x = 9\) into the reduced form gives \(9^{1/2} = \sqrt{9} = 3\), and substituting into the original form gives \(9^{2/4} = 9^{1/2} = 3\), so \(x = 9\) is valid and the solution set is \(\{9\}\).

In both examples the rational exponent is cleared by raising both sides to its reciprocal, the resulting equation is solved for the variable, and every candidate is checked against the original real domain and the original equation. When the exponent has an even denominator the radicand must be nonnegative, so negative candidates are rejected even if they satisfy the cleared equation, and when the exponent has an odd denominator any real radicand is allowed. Reducing the exponent first often simplifies the equation and makes the domain condition clearer. When these steps are followed, equations with rational exponents are solved accurately and extraneous candidates are eliminated.
[/detailed-explanation]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
