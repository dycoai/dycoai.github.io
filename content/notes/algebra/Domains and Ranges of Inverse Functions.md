+++
title = "Domains and Ranges of Inverse Functions"
description = ""
date = 2026-12-14T08:42:46-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how the domain and range of a function interchange in its inverse, explore this relationship through linear, restricted quadratic, rational, square-root, and exponential examples, and learn how one-to-one conditions, domain restrictions, excluded values, and asymptotes affect the domain and range of inverse functions.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The domain and range of an inverse function are the range and domain of the original function, swapped. If a function \(f\) takes inputs from its domain and produces outputs in its range, then its inverse \(f^{-1}\) takes those outputs back as inputs and returns the original inputs, so

\[
\text{domain of } f^{-1} = \text{range of } f
\]

and

\[
\text{range of } f^{-1} = \text{domain of } f
\]

This swap is not a coincidence but the defining bookkeeping of an inverse: every point \((a, b)\) on \(f\) becomes \((b, a)\) on \(f^{-1}\), so the set of first coordinates and the set of second coordinates trade places. Getting the domains and ranges right is what makes an inverse usable, since a formula alone can suggest values the inverse cannot actually accept.

**Example 1: A linear function.** Consider

\[
f(x) = 3x + 1
\]

The domain of \(f\) is all real numbers, and its range is also all real numbers, since the line extends in both directions without bound. Its inverse is

\[
f^{-1}(x) = \frac{x - 1}{3}
\]

whose domain is all real numbers and whose range is all real numbers. The swap is invisible here because both sets are the entire real line, but the correspondence still holds: every output of \(f\) is a valid input to \(f^{-1}\), and every output of \(f^{-1}\) is a valid input to \(f\).

**Example 2: A restricted quadratic.** Consider

\[
f(x) = x^2, \quad x \ge 0
\]

The domain of \(f\) is \(x \ge 0\), and its range is \(y \ge 0\), since squaring nonnegative inputs produces nonnegative outputs. Its inverse is

\[
f^{-1}(x) = \sqrt{x}
\]

The domain of \(f^{-1}\) must be the range of \(f\), so the domain is \(x \ge 0\), and the range of \(f^{-1}\) must be the domain of \(f\), so the range is \(y \ge 0\). This is why the square root is written with a nonnegative domain and returns only nonnegative outputs—the restriction on \(f\) carries directly into the inverse. If the domain of \(f\) had been \(x \le 0\) instead, the inverse would be \(-\sqrt{x}\), with the same domain but a nonpositive range.

**Example 3: A rational function.** Consider

\[
f(x) = \frac{1}{x - 2}
\]

The domain of \(f\) is all real numbers except \(x = 2\), and its range is all real numbers except \(y = 0\), since the fraction can never equal zero. Its inverse is found by solving \(y = \frac{1}{x - 2}\) for \(x\), which gives

\[
f^{-1}(x) = \frac{1}{x} + 2
\]

The domain of \(f^{-1}\) is all real numbers except \(x = 0\), matching the range of \(f\), and the range of \(f^{-1}\) is all real numbers except \(y = 2\), matching the domain of \(f\). The excluded value \(x = 2\) in the original becomes the excluded value \(y = 2\) in the inverse's range, and the excluded value \(y = 0\) in the original's range becomes the excluded value \(x = 0\) in the inverse's domain.

**Example 4: A square-root function.** Consider

\[
g(x) = \sqrt{x - 3}
\]

The domain of \(g\) is \(x \ge 3\), since the expression under the root must be nonnegative, and its range is \(y \ge 0\), since a square root is never negative. Its inverse is found by solving \(y = \sqrt{x - 3}\), which gives

\[
g^{-1}(x) = x^2 + 3
\]

The domain of \(g^{-1}\) is the range of \(g\), so \(x \ge 0\), and the range of \(g^{-1}\) is the domain of \(g\), so \(y \ge 3\). The quadratic formula \(x^2 + 3\) would ordinarily accept all real inputs, but as an inverse it is restricted to \(x \ge 0\) so that it reproduces only the outputs \(g\) actually produces.

**Example 5: An exponential function.** Consider

\[
h(x) = 2^x
\]

The domain of \(h\) is all real numbers, and its range is \(y > 0\), since an exponential with a positive base is always positive. Its inverse is the logarithm

\[
h^{-1}(x) = \log_2 x
\]

The domain of \(h^{-1}\) is the range of \(h\), so \(x > 0\), and the range of \(h^{-1}\) is the domain of \(h\), so all real numbers. This is why a logarithm is defined only for positive inputs—its domain is borrowed directly from the exponential's positive range.

These domain and range relationships hold under clear conditions. The original function must be one-to-one on its domain, since otherwise the inverse would not be a function and the swapped sets would not describe a single-valued relationship. The domain and range swap exactly, including any excluded values and restricted intervals, so a value missing from the original's domain reappears as a value missing from the inverse's range, and vice versa. The formula for the inverse may be defined on a larger set than the inverse actually permits, as with \(x^2 + 3\) in Example 4, so the formula must be restricted to the range of the original function rather than used on its natural domain. Vertical asymptotes of the original become horizontal asymptotes of the inverse, and horizontal asymptotes become vertical ones, since the swap exchanges the roles of \(x\) and \(y\). Finally, checking a composition on the stated domains is the reliable confirmation that the domain and range bookkeeping is correct, because a composition that simplifies to \(x\) everywhere may still be undefined at inputs outside the intended sets.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
