+++
title = "Vertical Asymptote"
description = ""
date = 2026-12-25T07:04:09-08:00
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
A vertical asymptote is a vertical line \( x = c \) that the graph of a function approaches as the input gets arbitrarily close to \( c \) from at least one side, so the output values grow without bound or fall without bound near that value—formally when at least one one-sided limit is \( \infty \) or \( -\infty \)—and the function is not defined at \( x = c \), so the graph breaks there into separate branches along the line, as shown through examples of a rational function with a single factor giving the asymptote \( x = 2 \), and a rational function where a cancelled factor produces a hole at \( x = 2 \) while the remaining factor gives the vertical asymptote \( x = 3 \).
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A vertical asymptote is a vertical line \(x = c\) that the graph of a function approaches as the input gets arbitrarily close to \(c\) from at least one side, meaning the output values grow without bound or fall without bound near that value. In symbols, the line \(x = c\) is a vertical asymptote when at least one of the one-sided limits satisfies

\[
\lim_{x \to c^-} f(x) = \infty, \qquad \lim_{x \to c^-} f(x) = -\infty, \qquad \lim_{x \to c^+} f(x) = \infty, \qquad \text{or} \qquad \lim_{x \to c^+} f(x) = -\infty
\]

and the function is not defined at \(x = c\), so the graph breaks there into separate branches that shoot upward or downward along the line. A vertical asymptote describes the behavior near the excluded value rather than a point on the graph, and the graph can have branches on either side that go in the same or opposite directions depending on the function.

**Example 1: identifying a vertical asymptote of a rational function with a single factor.** Find the vertical asymptote of

\[
f(x) = \frac{3x + 1}{x - 2}
\]

Step 1 — Find the value that makes the denominator zero. Setting \(x - 2 = 0\) gives \(x = 2\), so \(x = 2\) is excluded from the domain.

Step 2 — Check that the numerator is nonzero at that value. Substituting \(x = 2\) into the numerator gives \(3(2) + 1 = 7\), which is not zero, so the factor \(x - 2\) does not cancel and the denominator is zero while the numerator is not.

Step 3 — Examine the one-sided behavior. As \(x\) approaches 2 from the right, the denominator \(x - 2\) is a small positive number while the numerator is close to 7, so \(f(x)\) grows without bound and

\[
\lim_{x \to 2^+} \frac{3x + 1}{x - 2} = \infty
\]

As \(x\) approaches 2 from the left, the denominator is a small negative number while the numerator is close to 7, so \(f(x)\) falls without bound and

\[
\lim_{x \to 2^-} \frac{3x + 1}{x - 2} = -\infty
\]

Step 4 — State the asymptote. The line \(x = 2\) is a vertical asymptote, and because the factor \(x - 2\) appears once in the denominator, the two branches go in opposite directions, one rising and one falling along the asymptote.

**Example 2: identifying a vertical asymptote after cancelling a common factor.** Find the vertical asymptote(s) of

\[
g(x) = \frac{x^2 - 4}{x^2 - 5x + 6}
\]

Step 1 — Factor the numerator and denominator. The numerator factors as \(x^2 - 4 = (x - 2)(x + 2)\), and the denominator factors as \(x^2 - 5x + 6 = (x - 2)(x - 3)\), so the original denominator is zero at \(x = 2\) and \(x = 3\).

Step 2 — Cancel the common factor and note the simplified form. Cancelling \(x - 2\) gives

\[
g(x) = \frac{x + 2}{x - 3} \qquad \text{for } x \ne 2
\]

so at \(x = 2\) the factor cancels and the discontinuity is a hole rather than a vertical asymptote, while at \(x = 3\) the factor \(x - 3\) remains in the denominator.

Step 3 — Check the numerator at the remaining excluded value. At \(x = 3\) the simplified numerator is \(3 + 2 = 5\), which is nonzero, so the denominator is zero while the numerator is not, and \(x = 3\) is a vertical asymptote.

Step 4 — Examine the one-sided behavior near \(x = 3\). As \(x\) approaches 3 from the right the denominator \(x - 3\) is a small positive number and the numerator is close to 5, so \(g(x)\) grows without bound; as \(x\) approaches 3 from the left the denominator is a small negative number, so \(g(x)\) falls without bound. The line

\[
x = 3
\]

is the vertical asymptote, and the hole at \(x = 2\) is not an asymptote because the cancelled factor leaves a finite missing point rather than unbounded behavior.

In both examples a vertical asymptote was identified by finding the zeros of the original denominator and then checking whether the corresponding factor cancels with the numerator. A factor that remains in the simplified denominator with a nonzero numerator produces a vertical asymptote, as \(x = 2\) did in the first example and \(x = 3\) did in the second, while a factor that cancels produces a hole instead, as \(x = 2\) did in the second example. The one-sided behavior near the asymptote confirms that the outputs grow or fall without bound, and the multiplicity of the remaining factor determines whether the branches on either side go in opposite directions or the same direction. When these steps are followed, the vertical asymptotes of a rational function are identified accurately.
[/detailed-explanation]

[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
