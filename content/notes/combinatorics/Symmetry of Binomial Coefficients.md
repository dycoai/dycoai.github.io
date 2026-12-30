+++
title = "Symmetry of Binomial Coefficients"
description = ""
date = 2026-12-30T13:24:34-08:00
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
variation = "theorem"
subjects = ["combinatorics","algebra","set-theory","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand that the symmetry identity for binomial coefficients states that choosing \(k\) elements from a set of \(n\) elements gives the same number of possibilities as choosing the \(n - k\) elements left out, written for integers \(0 \le k \le n\) as \(\binom{n}{k} = \binom{n}{n - k}\)—because every subset of size \(k\) corresponds to exactly one complementary subset of size \(n - k\), so the number of ways to select a subset equals the number of ways to select its complement. Apply the procedure by applying \(\binom{n}{k} = \binom{n}{n-k}\), rewriting the coefficient with the smaller index when convenient, and then computing the factorial expression to confirm the equal counts.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The symmetry identity for binomial coefficients states that choosing \(k\) elements from a set of \(n\) elements gives the same number of possibilities as choosing the \(n - k\) elements left out. In general mathematical form, for integers \(0 \le k \le n\),

\[
\binom{n}{k} = \binom{n}{n - k}.
\]

In words, every subset of size \(k\) corresponds to exactly one complementary subset of size \(n - k\), so the number of ways to select a subset equals the number of ways to select its complement.

**Example 1: Verifying \(\binom{7}{2} = \binom{7}{5}\).** Start with the left side:

\[
\binom{7}{2} = \frac{7!}{2!(7-2)!} = \frac{7!}{2! \, 5!}.
\]

Expand the factorials and cancel the common \(5!\):

\[
\binom{7}{2} = \frac{7 \cdot 6 \cdot 5!}{2 \cdot 1 \cdot 5!} = \frac{7 \cdot 6}{2} = \frac{42}{2} = 21.
\]

Now compute the right side:

\[
\binom{7}{5} = \frac{7!}{5!(7-5)!} = \frac{7!}{5! \, 2!}.
\]

This is the same expression as above, so

\[
\binom{7}{5} = 21.
\]

Since both sides equal \(21\), the identity \(\binom{7}{2} = \binom{7}{5}\) holds. The two counts match because choosing \(2\) elements to include is the same as choosing the \(5\) elements to leave out.

**Example 2: Using symmetry to simplify \(\binom{10}{8}\).** Suppose we want to compute \(\binom{10}{8}\). Direct computation with \(8!\) and \(2!\) is possible, but the symmetry identity lets us use the smaller index \(10 - 8 = 2\):

\[
\binom{10}{8} = \binom{10}{10 - 8} = \binom{10}{2}.
\]

Now compute the simpler expression:

\[
\binom{10}{2} = \frac{10!}{2!(10-2)!} = \frac{10!}{2! \, 8!} = \frac{10 \cdot 9}{2 \cdot 1} = \frac{90}{2} = 45.
\]

So \(\binom{10}{8} = 45\), and the symmetry identity reduced the calculation to choosing \(2\) elements instead of \(8\). In both examples, the key steps are to apply \(\binom{n}{k} = \binom{n}{n-k}\), rewrite the coefficient with the smaller index when convenient, and then compute the factorial expression to confirm the equal counts.
[/detailed-explanation]









[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
