+++
title = "Rational Zero Theorem"
description = ""
date = 2026-12-10T13:30:50+08:00
draft = false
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




[task-instruction title="Task Instruction"]
definition of rational zero theorem with concise explanations in the first paragraph, 5 examples with concise variable explanations in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual variables are placed within the prose, while longer mathematical expressions are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
The Rational Zero Theorem (also called the Rational Root Theorem) gives a finite list of candidate rational solutions to a polynomial equation with integer coefficients. It states that if a polynomial \(f(x) = a_nx^n + \dots + a_1x + a_0\) with integer coefficients has a rational zero written in lowest terms as \(\frac{p}{q}\), then \(p\) must divide the constant term \(a_0\) and \(q\) must divide the leading coefficient \(a_n\). In other words, every rational zero is a fraction built from a factor of the constant term over a factor of the leading coefficient, so the theorem narrows an infinite search down to a short list of possibilities that can be tested one by one.

**Example 1: A cubic with leading coefficient 1.** Find the possible rational zeros of \(f(x) = x^3 - 6x^2 + 11x - 6\). Here the constant term is \(a_0 = -6\) and the leading coefficient is \(a_n = 1\). Factors of \(-6\) are \(\pm 1, \pm 2, \pm 3, \pm 6\), and factors of \(1\) are \(\pm 1\), so the candidates are

\[
\pm 1, \ \pm 2, \ \pm 3, \ \pm 6
\]

Testing these shows that \(x = 1\), \(x = 2\), and \(x = 3\) are the actual zeros, while the rest fail.

**Example 2: A cubic with leading coefficient 2.** Find the possible rational zeros of \(f(x) = 2x^3 - 3x^2 - 11x + 6\). The constant term is \(a_0 = 6\) and the leading coefficient is \(a_n = 2\). Factors of \(6\) are \(\pm 1, \pm 2, \pm 3, \pm 6\), and factors of \(2\) are \(\pm 1, \pm 2\), so the candidates are

\[
\pm 1, \ \pm 2, \ \pm 3, \ \pm 6, \ \pm \tfrac{1}{2}, \ \pm \tfrac{3}{2}
\]

Testing reveals that \(x = 3\), \(x = \tfrac{1}{2}\), and \(x = -2\) are the true zeros, all of which appear on this list.

**Example 3: A polynomial with a negative constant.** Find the possible rational zeros of \(f(x) = x^3 + 2x^2 - 5x - 6\). The constant term is \(a_0 = -6\) and the leading coefficient is \(a_n = 1\), so the candidates are the factors of \(-6\) over the factors of \(1\):

\[
\pm 1, \ \pm 2, \ \pm 3, \ \pm 6
\]

Testing gives \(x = -3\), \(x = -1\), and \(x = 2\) as the zeros; note that the sign of the constant term does not restrict the list, since both positive and negative factors are included.

**Example 4: A quartic with several candidates.** Find the possible rational zeros of \(f(x) = 2x^4 - 3x^3 - 8x^2 + 3x + 6\). The constant term is \(a_0 = 6\) and the leading coefficient is \(a_n = 2\). Factors of \(6\) are \(\pm 1, \pm 2, \pm 3, \pm 6\), and factors of \(2\) are \(\pm 1, \pm 2\), so the candidates are

\[
\pm 1, \ \pm 2, \ \pm 3, \ \pm 6, \ \pm \tfrac{1}{2}, \ \pm \tfrac{3}{2}
\]

Testing shows \(x = 1\), \(x = -1\), \(x = 2\), and \(x = -\tfrac{3}{2}\) are zeros, so the theorem's list contained all four solutions.

**Example 5: A polynomial with no rational zeros.** Find the possible rational zeros of \(f(x) = x^3 - 2\). The constant term is \(a_0 = -2\) and the leading coefficient is \(a_n = 1\), so the only candidates are

\[
\pm 1, \ \pm 2
\]

Testing each gives \(f(1) = -1\), \(f(-1) = -3\), \(f(2) = 6\), and \(f(-2) = -10\), none of which is zero. The theorem has done its job by exhausting the rational possibilities: the real zero of this polynomial is the irrational number \(\sqrt[3]{2}\), which no fraction can equal.

The Rational Zero Theorem applies only when the polynomial has integer coefficients; if the coefficients are fractions or decimals, multiply through by a common denominator first to clear them, since the theorem is stated for integer coefficients. It lists only rational candidates, so it cannot find irrational or complex zeros, and a polynomial may have no rational zeros at all even though it always has real or complex ones. The theorem also requires the polynomial to be written in standard form with the constant term \(a_0\) and leading coefficient \(a_n\) clearly identified, and any missing terms filled with \(0\) so the degree and coefficients are unambiguous. Because it produces only a list of possibilities, it must be paired with testing—usually by direct substitution or synthetic division—to determine which candidates are actual zeros.
[/llm-response]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
