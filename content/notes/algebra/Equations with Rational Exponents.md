+++
title = "Equations with Rational Exponents"
description = ""
date = 2026-12-21T05:45:10-08:00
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
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand what an equation with rational exponents is—an equation in which the variable appears in a fractional power—and how to solve it by clearing the fractional exponent through raising both sides to the reciprocal power, then checking candidates and respecting the domain conditions of the exponent, as shown through worked examples.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An equation with rational exponents is an equation in which the variable appears in a power written as a fraction, such as \(x^{1/2}\) or \(x^{2/3}\), rather than a whole-number power. Its mathematical structure follows the rule \(x^{m/n} = \sqrt[n]{x^m}\), so the denominator of the exponent is the root index and the numerator is the power, and the defining characteristic is that solving the equation usually requires raising both sides to a power that clears the fractional exponent. Because raising both sides to an even power can introduce extraneous solutions, every candidate must be checked in the original equation, and the variable must satisfy the domain conditions, with an even denominator requiring a nonnegative radicand for a real result and an odd denominator allowing any real radicand.

**Example 1: an equation with a square-root exponent.** Solve

\[
x^{1/2} = 5
\]

Step 1 — Rewrite the fractional exponent in radical form. Since \(x^{1/2} = \sqrt{x}\), the equation becomes \(\sqrt{x} = 5\).

Step 2 — Square both sides to clear the square root. Squaring gives

\[
x = 25
\]

Step 3 — Check the candidate. Substituting \(x = 25\) into the original equation gives \(25^{1/2} = \sqrt{25} = 5\), which matches the right side, so \(x = 25\) is a valid solution and the solution set is \(\{25\}\).

**Example 2: an equation with a fractional exponent greater than one.** Solve

\[
x^{2/3} = 4
\]

Step 1 — Raise both sides to the reciprocal power. The reciprocal of \(2/3\) is \(3/2\), so raise both sides to the \(3/2\) power:

\[
\left(x^{2/3}\right)^{3/2} = 4^{3/2}
\]

Step 2 — Simplify the left side using the power rule. Multiplying the exponents gives \((2/3)(3/2) = 1\), so the left side becomes \(x\), and the equation is

\[
x = 4^{3/2}
\]

Step 3 — Evaluate the right side. The exponent \(3/2\) means the square root of 4 raised to the third power, so \(\sqrt{4} = 2\) and \(2^3 = 8\), giving

\[
x = 8
\]

Step 4 — Check the candidate. Substituting \(x = 8\) into the original equation gives \(8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4\), which matches the right side, so \(x = 8\) is a valid solution and the solution set is \(\{8\}\).

In both examples the fractional exponent is cleared by raising both sides to the reciprocal power, which turns the left side into the variable itself, and the right side is then evaluated using the meaning of the fractional exponent as a root combined with a power. Checking each candidate in the original equation is essential because raising both sides to an even power can produce extraneous solutions, and the domain conditions of the fractional exponent must be respected. When the exponent has an even denominator, the radicand must be nonnegative for a real result, while an odd denominator allows any real radicand. When these steps are followed, equations with rational exponents are solved accurately and all solutions are verified.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
