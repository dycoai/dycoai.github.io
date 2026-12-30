+++
title = "General Term of a Binomial Expansion"
description = ""
date = 2026-12-30T12:59:19-08:00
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
variation = "formula"
subjects = ["algebra","combinatorics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand that the binomial expansion of \((a + b)^n\), where \(n\) is a nonnegative integer, has a general term given by \(T_{k+1} = \binom{n}{k} a^{n-k} b^{k}\), where \(k\) is the term index running from \(0\) to \(n\) and \(\binom{n}{k} = \frac{n!}{k!(n-k)!}\) is the binomial coefficient—so the term with index \(k\) (counting the first term as \(k = 0\), making it the \((k+1)\)-th term) has coefficient "\(n\) choose \(k\)," the first variable \(a\) raised to the power \(n - k\), and the second variable \(b\) raised to the power \(k\); as \(k\) increases by \(1\), the exponent of \(a\) decreases by \(1\) and the exponent of \(b\) increases by \(1\), while the two exponents always add to \(n\). Apply the procedure by identifying \(n\), \(k\), \(a\), and \(b\) for the desired term, substituting them into \(T_{k+1} = \binom{n}{k} a^{n-k} b^{k}\), computing the binomial coefficient and any powers, and multiplying to obtain the term.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The binomial expansion of \((a + b)^n\), where \(n\) is a nonnegative integer, has a general term given by

\[
T_{k+1} = \binom{n}{k} a^{n-k} b^{k},
\]

where \(k\) is the term index running from \(0\) to \(n\), and \(\binom{n}{k} = \frac{n!}{k!(n-k)!}\) is the binomial coefficient. In words, the term with index \(k\) (counting the first term as \(k = 0\), so it is the \((k+1)\)-th term) has coefficient "\(n\) choose \(k\)," the first variable \(a\) raised to the power \(n - k\), and the second variable \(b\) raised to the power \(k\); as \(k\) increases by \(1\), the exponent of \(a\) decreases by \(1\) and the exponent of \(b\) increases by \(1\), while the two exponents always add to \(n\).

**Example 1: Finding the fourth term of \((x + 2)^6\).** Suppose we want the fourth term of the expansion, so \(a = x\), \(b = 2\), \(n = 6\), and the fourth term corresponds to \(k = 3\) (since the first term has \(k = 0\)). Start with the general term formula:

\[
T_{k+1} = \binom{n}{k} a^{n-k} b^{k}.
\]

Substitute \(n = 6\), \(k = 3\), \(a = x\), and \(b = 2\):

\[
T_{4} = \binom{6}{3} x^{6-3} 2^{3}.
\]

Simplify the exponents, since \(6 - 3 = 3\):

\[
T_{4} = \binom{6}{3} x^{3} 2^{3}.
\]

Compute the binomial coefficient:

\[
\binom{6}{3} = \frac{6!}{3! \, 3!} = \frac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = \frac{120}{6} = 20.
\]

Compute \(2^{3} = 8\). Multiply the coefficient by \(8\):

\[
T_{4} = 20 \cdot 8 \cdot x^{3} = 160x^{3}.
\]

So the fourth term is \(160x^{3}\).

**Example 2: Finding the coefficient of \(y^{4}\) in \((3 + y)^7\).** Suppose we want the term containing \(y^{4}\), so \(a = 3\), \(b = y\), \(n = 7\), and we need the exponent of \(b\) to be \(k = 4\). Start with the general term formula:

\[
T_{k+1} = \binom{n}{k} a^{n-k} b^{k}.
\]

Substitute \(n = 7\), \(k = 4\), \(a = 3\), and \(b = y\):

\[
T_{5} = \binom{7}{4} 3^{7-4} y^{4}.
\]

Simplify the exponent, since \(7 - 4 = 3\):

\[
T_{5} = \binom{7}{4} 3^{3} y^{4}.
\]

Compute the binomial coefficient:

\[
\binom{7}{4} = \binom{7}{3} = \frac{7!}{3! \, 4!} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = \frac{210}{6} = 35.
\]

Compute \(3^{3} = 27\). Multiply the coefficient by \(27\):

\[
T_{5} = 35 \cdot 27 \cdot y^{4}.
\]

Compute the product \(35 \cdot 27 = 945\). So the term is

\[
T_{5} = 945y^{4},
\]

and therefore the coefficient of \(y^{4}\) is \(945\). In both examples, the key steps are to identify \(n\), \(k\), \(a\), and \(b\) for the desired term, substitute them into \(T_{k+1} = \binom{n}{k} a^{n-k} b^{k}\), compute the binomial coefficient and any powers, and multiply to obtain the term.
[/detailed-explanation]












[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
