+++
title = "Degree of a Polynomial"
description = ""
date = 2026-12-13T09:22:19-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = ""
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Define the degree of a polynomial, illustrate with a simple example, and state the conditions that apply.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The degree of a polynomial is the largest exponent on the variable once the polynomial is written in simplified form with all like terms combined. For a polynomial written as

\[
y = a_n x^n + \cdots + a_1 x + a_0
\]

the degree is \( n \), the highest power of \( x \) that appears, and the coefficient \( a_n \) on that term must be nonzero. The degree is always a nonnegative whole number, and it tells you the polynomial's basic family: degree 1 is linear, degree 2 is quadratic, degree 3 is cubic, and so on. The degree controls how many zeros the polynomial can have and how the graph behaves at its far ends.

A simple example is the polynomial \( y = 4x^3 - 7x^5 + 2x - 9 \). At first glance the term \( 4x^3 \) appears early, but the largest exponent is actually 5, from the term \( -7x^5 \). Reordering from highest to lowest power gives

\[
y = -7x^5 + 4x^3 + 2x - 9
\]

so the degree is 5, making it a quintic polynomial, and the leading coefficient is \( -7 \).

The definition holds for any polynomial once it is fully simplified, as long as at least one term contains the variable; if all variable terms cancel and only a nonzero constant remains, the polynomial is constant and its degree is 0. If every term cancels to zero, the result is the zero polynomial, for which the degree is undefined, since no term has a nonzero coefficient to serve as the leading one. The degree is always a whole number, never negative and never a fraction, because polynomial exponents must be nonnegative integers. Combining like terms before identifying the degree is essential, since an unsimplified expression can hide the true highest power, as when \( 3x^2 \) and \( -3x^2 \) cancel. A polynomial of degree \( n \) has at most \( n \) real zeros and at most \( n - 1 \) turning points, and its end behavior is governed by whether \( n \) is even or odd together with the sign of the leading coefficient. When these conditions are met, the largest exponent in the simplified form gives the degree exactly.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
