+++
title = "Pascal's Triangle"
description = ""
date = 2026-12-30T13:03:56-08:00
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
subjects = ["combinatorics","algebra","discrete-mathematics","probability"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand that Pascal's triangle is a triangular arrangement of numbers in which each row begins and ends with \(1\) and every interior number is the sum of the two numbers directly above it, built recursively from the top—row \(0\) is \(1\), row \(1\) is \(1, 1\), row \(2\) is \(1, 2, 1\), and each new row is formed by adding adjacent entries of the row above with \(1\)'s at both ends—and that the entries in row \(n\) are the binomial coefficients \(\binom{n}{0}, \binom{n}{1}, \ldots, \binom{n}{n}\), so counting positions from \(0\), the number in position \(k\) of row \(n\) equals \(\binom{n}{k}\), which counts the number of ways to choose \(k\) elements from \(n\) elements. Recognize that these coefficients can be read directly from the triangle to expand a binomial power, with the powers of one variable decreasing and the powers of the other increasing across the terms. Apply the procedure by building each new row from the row above—adding adjacent entries with \(1\)'s at both ends—and then reading row \(n\) to obtain the binomial coefficients \(\binom{n}{k}\) for expanding a binomial power.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Pascal's triangle is a triangular arrangement of numbers in which each row begins and ends with \(1\), and every interior number is the sum of the two numbers directly above it. The rows are built recursively from the top: row \(0\) is \(1\), row \(1\) is \(1, 1\), row \(2\) is \(1, 2, 1\), and each new row is formed by adding adjacent entries of the row above, with \(1\)'s at both ends. The entries in row \(n\) are the binomial coefficients \(\binom{n}{0}, \binom{n}{1}, \ldots, \binom{n}{n}\), so counting positions from \(0\), the number in position \(k\) of row \(n\) equals \(\binom{n}{k}\), which counts the number of ways to choose \(k\) elements from \(n\) elements.

**Example 1: Constructing the first several rows of Pascal's triangle.** Start with row \(0\):

\[
\begin{array}{c}
1
\end{array}
\]

Row \(1\) has \(1\)'s at both ends:

\[
\begin{array}{cc}
1 & 1
\end{array}
\]

Row \(2\) is formed by adding adjacent entries of row \(1\), with \(1\)'s at the ends:

\[
\begin{array}{ccc}
1 & 2 & 1
\end{array}
\]

Row \(3\) is formed from row \(2\): both ends are \(1\), the first interior entry is \(1 + 2 = 3\), and the second interior entry is \(2 + 1 = 3\), giving

\[
\begin{array}{cccc}
1 & 3 & 3 & 1
\end{array}
\]

Row \(4\) is formed from row \(3\): the ends are \(1\), and the interior entries are \(1 + 3 = 4\), \(3 + 3 = 6\), and \(3 + 1 = 4\), giving

\[
\begin{array}{ccccc}
1 & 4 & 6 & 4 & 1
\end{array}
\]

So the first five rows are \(1\); \(1, 1\); \(1, 2, 1\); \(1, 3, 3, 1\); and \(1, 4, 6, 4, 1\), and each interior entry is the sum of the two entries directly above it.

**Example 2: Using Pascal's triangle to expand \((a + b)^4\).** Suppose we want the binomial coefficients for the expansion of \((a + b)^4\). Since the exponent is \(n = 4\), use row \(4\) of Pascal's triangle, which is

\[
\begin{array}{ccccc}
1 & 4 & 6 & 4 & 1
\end{array}
\]

These entries are the coefficients \(\binom{4}{0} = 1\), \(\binom{4}{1} = 4\), \(\binom{4}{2} = 6\), \(\binom{4}{3} = 4\), and \(\binom{4}{4} = 1\). Write the expansion with the powers of \(a\) decreasing from \(4\) to \(0\) and the powers of \(b\) increasing from \(0\) to \(4\):

\[
(a + b)^4 = 1 \cdot a^{4} + 4 \cdot a^{3}b + 6 \cdot a^{2}b^{2} + 4 \cdot ab^{3} + 1 \cdot b^{4}.
\]

Simplify:

\[
(a + b)^4 = a^{4} + 4a^{3}b + 6a^{2}b^{2} + 4ab^{3} + b^{4}.
\]

So row \(4\) of Pascal's triangle gives the coefficients \(1, 4, 6, 4, 1\) of the expansion. In both examples, the key ideas are that each interior entry of Pascal's triangle is the sum of the two entries above it, that row \(n\) lists the binomial coefficients \(\binom{n}{k}\), and that these coefficients can be read directly from the triangle to expand a binomial power.
[/detailed-explanation]














[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
