+++
title = "Binomial Theorem"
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
variation = "theorem"
subjects = ["algebra", "combinatorics", "probability", "machine-learning"]
math = true
related_topics = []
+++







[learning-task title="Learning Task"]
Understand that the binomial theorem gives a formula for expanding a binomial raised to a nonnegative integer power, written for a nonnegative integer \(n\) as \((x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k = \binom{n}{0}x^n + \binom{n}{1}x^{n-1}y + \cdots + \binom{n}{n}y^n\), where the binomial coefficient \(\binom{n}{k}\) counts the number of ways to select \(y\) from exactly \(k\) of the \(n\) factors of \((x+y)\) and \(x\) from the remaining \(n-k\) factors, so it determines the numerical coefficient of each term. Recognize that each term in the expansion has powers of \(x\) and \(y\) that add to \(n\), and the coefficient of \(x^{n-k}y^k\) is the binomial coefficient \(\binom{n}{k}\). Apply the procedure by writing the expansion using the binomial theorem, computing each binomial coefficient, computing the powers of each term in the binomial, multiplying the coefficients by the powers, and then adding all the terms together.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The binomial theorem gives a formula for expanding a binomial raised to a nonnegative integer power. In general mathematical form, for a nonnegative integer \(n\),

\[
(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k = \binom{n}{0}x^n + \binom{n}{1}x^{n-1}y + \cdots + \binom{n}{n}y^n,
\]

where the binomial coefficient \(\binom{n}{k}\) counts the number of ways to select \(y\) from exactly \(k\) of the \(n\) factors of \((x+y)\) and \(x\) from the remaining \(n-k\) factors, so it determines the numerical coefficient of each term. In words, each term in the expansion has powers of \(x\) and \(y\) that add to \(n\), and the coefficient of \(x^{n-k}y^k\) is the binomial coefficient \(\binom{n}{k}\).

**Example 1: Expanding \((x + y)^3\).** Start with the binomial theorem for \(n = 3\):

\[
(x + y)^3 = \sum_{k=0}^{3} \binom{3}{k} x^{3-k} y^k.
\]

Write out the four terms by listing \(k = 0, 1, 2, 3\):

\[
(x + y)^3 = \binom{3}{0}x^3 + \binom{3}{1}x^2 y + \binom{3}{2}x y^2 + \binom{3}{3}y^3.
\]

Compute each binomial coefficient. For \(k = 0\):

\[
\binom{3}{0} = \frac{3!}{0! \, 3!} = 1.
\]

For \(k = 1\):

\[
\binom{3}{1} = \frac{3!}{1! \, 2!} = \frac{6}{2} = 3.
\]

For \(k = 2\):

\[
\binom{3}{2} = \frac{3!}{2! \, 1!} = \frac{6}{2} = 3.
\]

For \(k = 3\):

\[
\binom{3}{3} = \frac{3!}{3! \, 0!} = 1.
\]

Substitute the coefficients:

\[
(x + y)^3 = 1 \cdot x^3 + 3 \cdot x^2 y + 3 \cdot x y^2 + 1 \cdot y^3 = x^3 + 3x^2 y + 3xy^2 + y^3.
\]

So the expansion is \(x^3 + 3x^2 y + 3xy^2 + y^3\).

**Example 2: Expanding \((2x + 1)^4\).** Start with the binomial theorem for \(n = 4\), treating the first term as \(2x\) and the second as \(1\):

\[
(2x + 1)^4 = \sum_{k=0}^{4} \binom{4}{k} (2x)^{4-k} (1)^k.
\]

Write out the five terms by listing \(k = 0, 1, 2, 3, 4\):

\[
(2x + 1)^4 = \binom{4}{0}(2x)^4 + \binom{4}{1}(2x)^3(1) + \binom{4}{2}(2x)^2(1)^2 + \binom{4}{3}(2x)(1)^3 + \binom{4}{4}(1)^4.
\]

Compute each binomial coefficient. For \(k = 0\):

\[
\binom{4}{0} = 1.
\]

For \(k = 1\):

\[
\binom{4}{1} = 4.
\]

For \(k = 2\):

\[
\binom{4}{2} = \frac{4!}{2! \, 2!} = \frac{24}{4} = 6.
\]

For \(k = 3\):

\[
\binom{4}{3} = 4.
\]

For \(k = 4\):

\[
\binom{4}{4} = 1.
\]

Now compute the powers of \(2x\): \((2x)^4 = 16x^4\), \((2x)^3 = 8x^3\), \((2x)^2 = 4x^2\), and \((2x) = 2x\). Substitute everything:

\[
(2x + 1)^4 = 1 \cdot 16x^4 + 4 \cdot 8x^3 + 6 \cdot 4x^2 + 4 \cdot 2x + 1 \cdot 1.
\]

Multiply each term:

\[
(2x + 1)^4 = 16x^4 + 32x^3 + 24x^2 + 8x + 1.
\]

So the expansion is \(16x^4 + 32x^3 + 24x^2 + 8x + 1\). In both examples, the key steps are to write the expansion using the binomial theorem, compute each binomial coefficient, compute the powers of each term in the binomial, multiply the coefficients by the powers, and then add all the terms together.
[/detailed-explanation]











[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
