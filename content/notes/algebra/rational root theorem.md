+++
title = "Rational Root Theorem"
description = ""
date = 2026-12-06T07:06:54+08:00
draft = false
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




[task-instruction title="Task Instruction - DeepSeek"]
definition of rational roots with detailed explanations in the first paragraph, conditions for which to apply in the second paragraph, concrete examples with concise explanations in the following paragraphs of varying lengths, with variables in the prose, and longer mathematical expressions displayed in the middle of individual lines.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The Rational Root Theorem states that if a polynomial equation with integer coefficients, written in the form \(a_n x^n + a_{n-1} x^{n-1} + \cdots + a_1 x + a_0 = 0\) where \(a_n \neq 0\) and all \(a_i\) are integers, has a rational root expressed as a fraction \(p/q\) in lowest terms (meaning \(p\) and \(q\) share no common factor other than 1, and \(q > 0\)), then the numerator \(p\) must divide the constant term \(a_0\) and the denominator \(q\) must divide the leading coefficient \(a_n\). In other words, any rational root of such a polynomial must be of the form \(\pm \frac{\text{a factor of } a_0}{\text{a factor of } a_n}\). This theorem gives a finite list of candidate rational roots, which can then be tested by substitution or synthetic division; it does not guarantee that any of these candidates actually is a root, only that any rational root must appear among them.

To apply the Rational Root Theorem, three conditions must hold: the polynomial must have integer coefficients (not fractions or decimals), the polynomial must be written in standard descending-power form with a nonzero leading coefficient, and you must be seeking rational roots specifically—the theorem says nothing about irrational or complex roots. Additionally, the constant term \(a_0\) must be nonzero for the numerator list to be meaningful; if \(a_0 = 0\), then \(x = 0\) is a root and you should factor out powers of \(x\) first, then apply the theorem to the remaining polynomial. The theorem is most useful when the constant term and leading coefficient have few divisors, keeping the candidate list short; if either has many divisors, the list can become large and other methods may be more efficient.

**Example 1 (short).** For \(2x^3 - 3x^2 - 8x + 12 = 0\), the constant term is \(12\) and the leading coefficient is \(2\). Candidates for \(p\) are \(\pm 1, \pm 2, \pm 3, \pm 4, \pm 6, \pm 12\), and candidates for \(q\) are \(1, 2\). Testing the candidate \(x = 2\) gives \(16 - 12 - 16 + 12 = 0\), so \(x = 2\) is a rational root; dividing out \((x-2)\) leaves \(2x^2 + x - 6\), whose roots are \(x = 3/2\) and \(x = -2\), both also on the candidate list.

**Example 2 (medium).** Consider \(x^3 - 6x^2 + 11x - 6 = 0\). Here \(a_0 = -6\) and \(a_n = 1\), so any rational root must be an integer dividing \(6\): candidates are \(\pm 1, \pm 2, \pm 3, \pm 6\). Substituting \(x = 1\) yields \(1 - 6 + 11 - 6 = 0\), so \(1\) is a root. Factoring gives

\[
x^3 - 6x^2 + 11x - 6 = (x-1)(x-2)(x-3),
\]

so the rational roots are \(1, 2,\) and \(3\)—all present on the candidate list, as the theorem requires.

**Example 3 (longer).** Take \(6x^4 + 5x^3 - 13x^2 - 5x + 7 = 0\). The constant term is \(7\) (divisors \(\pm 1, \pm 7\)) and the leading coefficient is \(6\) (divisors \(1, 2, 3, 6\)), so the candidate rational roots are

\[
\pm 1,\ \pm 7,\ \pm \tfrac{1}{2},\ \pm \tfrac{7}{2},\ \pm \tfrac{1}{3},\ \pm \tfrac{7}{3},\ \pm \tfrac{1}{6},\ \pm \tfrac{7}{6}.
\]

Testing \(x = 1\): \(6 + 5 - 13 - 5 + 7 = 0\), so \(1\) is a root. Testing \(x = -1\): \(6 - 5 - 13 + 5 + 7 = 0\), so \(-1\) is also a root. Dividing by \((x-1)(x+1) = x^2 - 1\) leaves \(6x^2 + 5x - 7\), whose roots by the quadratic formula are

\[
x = \frac{-5 \pm \sqrt{25 + 168}}{12} = \frac{-5 \pm \sqrt{193}}{12},
\]

which are irrational, confirming that the only rational roots were \(1\) and \(-1\). This illustrates that the theorem narrows the search but does not ensure every candidate works or that all roots are rational.
[/llm-response]


[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
