+++
title = "Using the Rational Zero Theorem to Find Rational Zeros"
description = ""
date = 2026-12-10T13:37:11+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "task"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction"]
definition of using the rational zero theorem to find rational zeros with concise explanations in the first paragraph, a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual mathematical variables are placed within the prose, while longer mathematical expressions or calculation steps are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Using the Rational Zero Theorem to find rational zeros means generating a short list of candidate fractions from the polynomial's constant term and leading coefficient, then testing each candidate until the actual zeros are identified. For a polynomial \(f(x) = a_nx^n + \dots + a_1x + a_0\) with integer coefficients, every rational zero written in lowest terms as \(\frac{p}{q}\) must have \(p\) dividing the constant term \(a_0\) and \(q\) dividing the leading coefficient \(a_n\). The theorem supplies the candidates; testing them by substitution or synthetic division confirms which ones are genuine zeros.

For example, let us find all rational zeros of \(f(x) = 2x^3 - 3x^2 - 11x + 6\). Here the constant term is \(a_0 = 6\) and the leading coefficient is \(a_n = 2\). The factors of \(6\) are \(1, 2, 3, 6\), and the factors of \(2\) are \(1, 2\), so the candidate list is every factor of \(6\) over every factor of \(2\), with both signs:

\[
\pm 1, \ \pm 2, \ \pm 3, \ \pm 6, \ \pm \tfrac{1}{2}, \ \pm \tfrac{3}{2}
\]

Now let us test the candidates in order. Start with \(x = 1\), substituting directly:

\[
f(1) = 2 - 3 - 11 + 6 = -6
\]

Since the result is not zero, \(x = 1\) is not a zero. Next test \(x = -1\):

\[
f(-1) = -2 - 3 + 11 + 6 = 12
\]

This is also nonzero, so \(x = -1\) fails. Test \(x = 2\):

\[
f(2) = 16 - 12 - 22 + 6 = -12
\]

Not a zero. Test \(x = -2\):

\[
f(-2) = -16 - 12 + 22 + 6 = 0
\]

Since \(f(-2) = 0\), the value \(x = -2\) is a zero, and by the Factor Theorem \(x + 2\) is a factor. Now divide the polynomial by \(x + 2\) using synthetic division with \(c = -2\):

\[
\begin{array}{r|rrrr}
-2 & 2 & -3 & -11 & 6 \\
 & & -4 & 14 & -6 \\
\hline
 & 2 & -7 & 3 & 0
\end{array}
\]

The remainder \(0\) confirms the zero, and the quotient coefficients \(2\), \(-7\), and \(3\) give the quadratic \(2x^2 - 7x + 3\). Set this quadratic equal to zero and factor it:

\[
2x^2 - 7x + 3 = (2x - 1)(x - 3)
\]

Setting each factor to zero gives \(x = \tfrac{1}{2}\) and \(x = 3\). Both values were already on the candidate list, as the theorem guarantees. The complete set of rational zeros is therefore

\[
x = -2, \quad x = \tfrac{1}{2}, \quad x = 3
\]

Each step built on the last: the theorem produced the candidates, direct substitution found the first zero, synthetic division reduced the cubic to a quadratic, and factoring the quadratic produced the remaining zeros.

The method applies only when the polynomial has integer coefficients; if fractions or decimals appear, multiply through by a common denominator first to clear them, because the theorem is stated for integer coefficients. It finds only rational zeros, so a polynomial may have irrational or complex zeros that never appear on the candidate list, and it is possible for the list to contain no actual zeros at all. The polynomial must be written in standard form with the constant term \(a_0\) and leading coefficient \(a_n\) clearly identified, and missing terms should be filled with \(0\) so the coefficients are unambiguous. Because the theorem generates possibilities rather than answers, it must be paired with testing—direct substitution for a quick check or synthetic division when a zero is confirmed and the polynomial needs reducing—and the process continues on the reduced quotient until only a quadratic remains, which can then be solved by factoring or the quadratic formula.
[/llm-response]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
