+++
title = "Binomial Coefficient Notation"
description = ""
date = 2026-12-30T09:09:38+08:00
draft = false
author = ""
author_url = ""
authors = []
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "notation"
subjects = ["mathematical-notation","combinatorics","algebra","probability","statistics"]
math = true
related_topics = []
+++






[learning-task title="Learning Task"]
Understand that binomial coefficient notation is a compact way to write the number of ways to choose a specified number of elements from a finite set when order does not matter, given by \(\binom{n}{k} = {}_nC_k = \frac{n!}{k!(n-k)!}\), where \(n\) is the total number of elements, \(k\) is the number selected, and \(n!\) is the product of all positive integers up to \(n\). The notation \(\binom{n}{k}\) is read as "\(n\) choose \(k\)" and counts the number of distinct subsets of size \(k\) that can be formed from a set of \(n\) elements, defined for integers \(0 \le k \le n\) with \(0! = 1\). Apply the procedure by writing the binomial coefficient in factorial form \(\frac{n!}{k!(n-k)!}\), canceling the common factorial factor, and computing the remaining product and quotient to get the number of unordered selections.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Binomial coefficient notation is a compact way to write the number of ways to choose a specified number of elements from a finite set when the order of selection does not matter. The conventional forms are

\[
\binom{n}{k} = {}_nC_k = \frac{n!}{k!(n-k)!},
\]

where \(n\) is the total number of elements, \(k\) is the number selected, and \(n!\) is the product of all positive integers up to \(n\). The notation \(\binom{n}{k}\) is read as "\(n\) choose \(k\)." In words, \(\binom{n}{k}\) counts the number of distinct subsets of size \(k\) that can be formed from a set of \(n\) elements, and it is defined for integers \(0 \le k \le n\), with the convention that \(0! = 1\).

**Example 1: Choosing \(2\) items from a set of \(5\).** Suppose a set has \(n = 5\) elements and we want the number of ways to select \(k = 2\) of them without regard to order. Start with the formula:

\[
\binom{5}{2} = \frac{5!}{2!(5-2)!}.
\]

Simplify the factorial in the denominator, since \(5 - 2 = 3\):

\[
\binom{5}{2} = \frac{5!}{2! \, 3!}.
\]

Expand the factorials, noting that \(5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1\) and \(3! = 3 \cdot 2 \cdot 1\), so the common factor \(3!\) cancels:

\[
\binom{5}{2} = \frac{5 \cdot 4 \cdot 3!}{2! \cdot 3!} = \frac{5 \cdot 4}{2 \cdot 1} = \frac{20}{2} = 10.
\]

So there are \(10\) ways to choose \(2\) elements from a set of \(5\).

**Example 2: Choosing \(3\) items from a set of \(7\).** Suppose a set has \(n = 7\) elements and we want the number of ways to select \(k = 3\) of them without regard to order. Start with the formula:

\[
\binom{7}{3} = \frac{7!}{3!(7-3)!}.
\]

Simplify the factorial in the denominator, since \(7 - 3 = 4\):

\[
\binom{7}{3} = \frac{7!}{3! \, 4!}.
\]

Expand the factorials, noting that \(7! = 7 \cdot 6 \cdot 5 \cdot 4!\), so the common factor \(4!\) cancels:

\[
\binom{7}{3} = \frac{7 \cdot 6 \cdot 5 \cdot 4!}{3! \cdot 4!} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1}.
\]

Compute the numerator and denominator:

\[
\frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = \frac{210}{6} = 35.
\]

So there are \(35\) ways to choose \(3\) elements from a set of \(7\). In both examples, the key steps are to write the binomial coefficient in factorial form, cancel the common factorial factor, and then compute the remaining product and quotient to get the number of unordered selections.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
