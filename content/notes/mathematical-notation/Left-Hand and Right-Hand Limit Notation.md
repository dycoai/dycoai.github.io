+++
title = "Left-Hand and Right-Hand Limit Notation"
description = ""
date = 2026-12-24T06:26:30-08:00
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
variation = "notation"
subjects = ["mathematical-notation","algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand what left-hand and right-hand limit notation means—\(\lim_{x \to c^-} f(x) = L\) describes the output as the input approaches \(c\) through smaller values, and \(\lim_{x \to c^+} f(x) = L\) describes it through larger values, without claiming anything about the value at \(x = c\) itself—and explore this notation through examples of matching one-sided limits at a continuous point, differing one-sided limits at a jump, opposite infinite one-sided limits at a vertical asymptote, and a one-sided approach at a domain endpoint, while recognizing that the function's domain determines which one-sided approaches are possible.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Left-hand and right-hand limit notation describes how a function's output behaves as the input approaches a particular value from one side only. The left-hand limit is written as

\[
\lim_{x \to c^-} f(x) = L
\]

and means that as \(x\) approaches \(c\) through values smaller than \(c\), the outputs \(f(x)\) approach \(L\), while the right-hand limit is written as

\[
\lim_{x \to c^+} f(x) = L
\]

and means that as \(x\) approaches \(c\) through values larger than \(c\), the outputs approach \(L\). The superscript minus signals approach from the left along the number line and the superscript plus signals approach from the right, and neither notation claims anything about what happens exactly at \(x = c\), where the function may be undefined or may take a different value.

**Example 1: a polynomial with matching one-sided limits.** Consider \(f(x) = x^2\) and the point \(c = 2\). As \(x\) approaches 2 from the left, using values such as 1.9 and 1.99, the outputs approach 4, written as

\[
\lim_{x \to 2^-} x^2 = 4
\]

and as \(x\) approaches 2 from the right, using values such as 2.1 and 2.01, the outputs also approach 4, written as

\[
\lim_{x \to 2^+} x^2 = 4
\]

The two one-sided limits agree because the polynomial is continuous at 2, and the common value equals \(f(2) = 4\).

**Example 2: a function with different one-sided limits at a jump.** Consider the piecewise function defined by \(f(x) = 1\) for \(x < 0\) and \(f(x) = 3\) for \(x \ge 0\). Approaching 0 from the left uses only inputs below 0, where the function equals 1, so

\[
\lim_{x \to 0^-} f(x) = 1
\]

while approaching 0 from the right uses inputs at or above 0, where the function equals 3, so

\[
\lim_{x \to 0^+} f(x) = 3
\]

The two one-sided limits differ, which signals a jump at \(x = 0\), and the two-sided limit does not exist because the left and right approaches disagree.

**Example 3: a rational function with opposite infinite one-sided limits.** Consider \(f(x) = \frac{1}{x}\) and the point \(c = 0\). Approaching 0 from the right uses small positive inputs, so the outputs grow without bound and

\[
\lim_{x \to 0^+} \frac{1}{x} = \infty
\]

while approaching 0 from the left uses small negative inputs, so the outputs fall without bound and

\[
\lim_{x \to 0^-} \frac{1}{x} = -\infty
\]

The one-sided notation captures the different behavior on the two sides of the vertical asymptote, where the function is undefined at \(x = 0\) but the one-sided behavior is still describable.

**Example 4: one-sided behavior at an endpoint of a domain.** Consider \(f(x) = \sqrt{x}\) at \(c = 0\). The domain is \(x \ge 0\), so there are no inputs smaller than 0 that produce real outputs, and the left-hand limit

\[
\lim_{x \to 0^-} \sqrt{x}
\]

does not exist as a real limit because the function is not defined on the left side of 0. The right-hand limit does exist, since inputs greater than 0 are in the domain, and

\[
\lim_{x \to 0^+} \sqrt{x} = 0
\]

so only the right-hand approach is meaningful at this endpoint.

The domain of a function determines which one-sided approaches are possible, because a one-sided limit requires the function to be defined on the side from which the input approaches. At an interior point of the domain, such as \(x = 2\) for a polynomial, both the left-hand and right-hand approaches are available, so both one-sided limits can be considered and compared. At a left endpoint of the domain, such as \(x = 0\) for \(\sqrt{x}\), inputs smaller than the endpoint are not in the domain, so only the right-hand limit is meaningful, and at a right endpoint only the left-hand limit is meaningful. At a point excluded from the domain, such as \(x = 0\) for \(1/x\), the function need not be defined there, but one-sided approaches from values inside the domain can still describe behavior near the excluded point, including vertical asymptotes where one side goes to infinity and the other to negative infinity. When the domain is checked first, the possible one-sided limits are identified correctly and the notation describes the function's behavior accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
