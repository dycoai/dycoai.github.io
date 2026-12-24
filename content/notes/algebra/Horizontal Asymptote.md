+++
title = "Horizontal Asymptote"
description = ""
date = 2026-12-24T14:33:50-08:00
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
subjects = ["algebra","precalculus","calculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what a horizontal asymptote is—a horizontal line \( y = k \) that the graph of a function approaches as the input tends to positive or negative infinity, so the outputs get arbitrarily close to \( k \) without necessarily reaching it—and how to identify it for a rational function by comparing the degrees of the numerator and denominator: equal degrees give the ratio of the leading coefficients, a smaller numerator degree gives \( y = 0 \), and a larger numerator degree gives no horizontal asymptote, with the result confirmed by examining the leading terms that dominate for very large inputs, as shown through worked examples.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A horizontal asymptote is a horizontal line \(y = k\) that the graph of a function approaches as the input tends to positive infinity, negative infinity, or both, meaning the output values get arbitrarily close to the constant \(k\) without necessarily ever reaching it. In symbols, the line \(y = k\) is a horizontal asymptote when

\[
\lim_{x \to \infty} f(x) = k \qquad \text{or} \qquad \lim_{x \to -\infty} f(x) = k
\]

and it describes the far-away behavior of the function rather than any point on the graph. A graph can cross a horizontal asymptote for some finite inputs and still approach it as the input grows without bound, and a function can have at most two distinct horizontal asymptotes, one for the right side and one for the left, though rational functions typically have the same one on both sides.

**Example 1: identifying a horizontal asymptote of a rational function by comparing degrees.** Find the horizontal asymptote of

\[
f(x) = \frac{3x^2 - 5x + 2}{2x^2 + 7}
\]

Step 1 — Compare the degrees of the numerator and denominator. The numerator \(3x^2 - 5x + 2\) has degree 2, and the denominator \(2x^2 + 7\) also has degree 2, so the degrees are equal.

Step 2 — Use the rule for equal degrees. When the numerator and denominator have the same degree, the horizontal asymptote is the ratio of the leading coefficients, so the leading coefficient of the numerator is 3 and the leading coefficient of the denominator is 2, giving

\[
y = \frac{3}{2}
\]

Step 3 — Confirm by examining the large-input behavior. For very large values of \(x\), the lower-degree terms \(-5x + 2\) and \(7\) become negligible compared with the squared terms, so the function behaves like

\[
f(x) \approx \frac{3x^2}{2x^2} = \frac{3}{2}
\]

and the outputs approach \(\frac{3}{2}\) as \(x\) tends to positive or negative infinity, confirming the horizontal asymptote \(y = \frac{3}{2}\).

**Example 2: identifying horizontal asymptotes when the degrees differ.** Find the horizontal asymptotes of the two functions

\[
g(x) = \frac{5x + 1}{x^2 - 4} \qquad \text{and} \qquad h(x) = \frac{2x^3 - 1}{x^2 + 3}
\]

Step 1 — Compare the degrees for \(g(x)\). The numerator \(5x + 1\) has degree 1 and the denominator \(x^2 - 4\) has degree 2, so the numerator's degree is less than the denominator's degree.

Step 2 — Apply the rule for a smaller numerator degree. When the numerator's degree is less than the denominator's, the denominator grows faster and the outputs shrink toward zero, so the horizontal asymptote is

\[
y = 0
\]

and indeed for large \(x\) the function behaves like \(5x/x^2 = 5/x\), which approaches 0 as \(x\) tends to positive or negative infinity.

Step 3 — Compare the degrees for \(h(x)\). The numerator \(2x^3 - 1\) has degree 3 and the denominator \(x^2 + 3\) has degree 2, so the numerator's degree is greater than the denominator's degree.

Step 4 — Apply the rule for a larger numerator degree. When the numerator's degree is greater than the denominator's, there is no horizontal asymptote, because the numerator grows faster and the outputs increase or decrease without bound; instead, if the degree is exactly one more, the graph has a slant asymptote, and here the degree difference is exactly one, so \(h(x)\) has a slant asymptote rather than a horizontal one. For large \(x\) the function behaves like \(2x^3/x^2 = 2x\), which grows without bound, confirming that no horizontal asymptote exists.

In both examples the horizontal asymptote was identified by comparing the degrees of the numerator and denominator: equal degrees give the ratio of the leading coefficients, a smaller numerator degree gives the line \(y = 0\), and a larger numerator degree gives no horizontal asymptote, with a slant asymptote when the difference is exactly one. The asymptote describes the output as the input tends to positive or negative infinity, and it is confirmed by examining the leading terms that dominate for very large inputs. A graph may cross a horizontal asymptote at finite values, so the asymptote is not a barrier but a statement about far-away behavior. When these rules are applied, the horizontal asymptotes of a rational function are identified accurately.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]