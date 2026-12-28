+++
title = "Geometric Sequences"
description = ""
date = 2026-12-28T12:58:09-08:00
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
subjects = ["algebra","precalculus","finite-mathematics"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand that a geometric sequence is a list of numbers in which each term after the first is obtained by multiplying the previous term by the same fixed nonzero number called the common ratio, with general form \(a, ar, ar^2, ar^3, \ldots\) where \(a \neq 0\) is the first term and \(r \neq 0\) is the common ratio, and that the ratio of any term after the first to its preceding term is always \(r\). Recognize that the formula for the \(n\)-th term is \(a_n = a r^{n-1}\), where \(a_n\) is the term in position \(n\), so you start with the first term and multiply by \(r\) exactly \(n - 1\) times. Apply the procedure by substituting the known values into \(a_n = a r^{n-1}\), simplifying the exponent, and then solving for the unknown quantity, whether finding a later term from the first term and common ratio or finding the common ratio from two given terms.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A geometric sequence is a list of numbers in which each term after the first is obtained by multiplying the previous term by the same fixed nonzero number, called the common ratio. The general form of a geometric sequence is \(a, ar, ar^2, ar^3, \ldots\), where \(a \neq 0\) is the first term and \(r \neq 0\) is the common ratio. The ratio of any term after the first to its preceding term is always \(r\). The formula for the \(n\)-th term is \(a_n = a r^{n-1}\), where \(a_n\) is the term in position \(n\), so you start with the first term and multiply by \(r\) exactly \(n - 1\) times.

**Example 1: Finding a later term from the first term and the common ratio.** Suppose a geometric sequence starts with \(a = 2\) and has common ratio \(r = 3\), and we want the 5th term. Start with the \(n\)-th term formula:

\[
a_n = a r^{n-1}.
\]

Substitute \(a = 2\), \(r = 3\), and \(n = 5\):

\[
a_5 = 2 \cdot 3^{5-1}.
\]

Simplify the exponent first, since \(5 - 1 = 4\):

\[
a_5 = 2 \cdot 3^4.
\]

Compute \(3^4 = 3 \times 3 \times 3 \times 3 = 81\):

\[
a_5 = 2 \cdot 81.
\]

Multiply:

\[
a_5 = 162.
\]

So the 5th term is \(162\).

**Example 2: Finding the common ratio from two terms.** Suppose a geometric sequence has first term \(a = 5\) and 4th term \(a_4 = 40\), and we want the common ratio \(r\). Start with the \(n\)-th term formula applied to the 4th term:

\[
a_4 = a r^{4-1}.
\]

Substitute \(a = 5\) and \(a_4 = 40\):

\[
40 = 5 \cdot r^3.
\]

Divide both sides by \(5\):

\[
8 = r^3.
\]

Take the cube root of both sides, since \(2^3 = 8\):

\[
r = 2.
\]

So the common ratio is \(2\), meaning each term is obtained by multiplying the previous term by \(2\). In both examples, the key steps are to substitute the known values into \(a_n = a r^{n-1}\), simplify the exponent, and then solve for the unknown quantity.
[/detailed-explanation]





[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
