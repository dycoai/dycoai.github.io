+++
title = "Dividing a Polynomial by a Binomial"
description = ""
date = 2026-12-09T08:15:56+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
definition of dividing a polynomial by a binomial with concise explanations in the first paragraph, a worked example with concise calculation step explanations in the following, and conditions for which to apply with concise explanations in the third paragraph, with variables in the propose, while the calculation steps in the center of individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Dividing a polynomial by a binomial means rewriting the polynomial as the product of the binomial and a quotient, plus a possible remainder. When the binomial is linear, such as \( x - r \), the division can be done with long division or the faster synthetic division, and the result takes the form

\[
f(x) = (x - r)\,q(x) + R
\]

where \( q(x) \) is the quotient and \( R \) is a constant remainder. The remainder equals \( f(r) \), the value of the polynomial at \( x = r \), which is the remainder theorem, so the division also tests whether the binomial is a factor: if \( R = 0 \), then \( x - r \) divides the polynomial evenly.

Here is a worked example dividing \( 2x^3 - 3x^2 + 4x - 5 \) by \( x - 2 \), using synthetic division with \( r = 2 \). Write the coefficients \( 2, -3, 4, -5 \) in a row and bring down the first coefficient:

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & 4 & -5 \\ & & 4 & 2 & 12 \\ \hline & 2 & 1 & 6 & 7 \end{array}
\]

Step 1: bring down the 2. Step 2: multiply \( 2 \times 2 = 4 \), write it under \( -3 \), and add to get \( 1 \). Step 3: multiply \( 2 \times 1 = 2 \), write it under \( 4 \), and add to get \( 6 \). Step 4: multiply \( 2 \times 6 = 12 \), write it under \( -5 \), and add to get \( 7 \). The bottom row gives quotient coefficients \( 2, 1, 6 \) and remainder \( 7 \), so

\[
2x^3 - 3x^2 + 4x - 5 = (x - 2)(2x^2 + x + 6) + 7
\]

As a check, the remainder 7 equals \( f(2) = 16 - 12 + 8 - 5 = 7 \), and since the remainder is not zero, \( x - 2 \) is not a factor.

The method applies whenever you divide a polynomial by a nonzero binomial, with long division working for any binomial such as \( x + 3 \) or \( 2x - 1 \) and synthetic division working only when the binomial is linear with leading coefficient 1, written as \( x - r \). The polynomial's degree must be at least 1, and the divisor's degree must be no larger than the dividend's, though if it is larger the quotient is zero and the remainder is the original polynomial. The remainder is always a constant when dividing by a linear binomial, since the remainder must have smaller degree than the divisor, and it equals the polynomial evaluated at the value that makes the binomial zero. If the remainder comes out zero, the binomial is a factor, which confirms a zero of the polynomial and connects directly to factoring and to finding x-intercepts. Coefficients may be positive, negative, fractional, or decimal, but synthetic division requires writing them carefully in order and including zeros for any missing powers, as in \( x^3 + 2 \) where the \( x^2 \) and \( x \) coefficients are both zero.
[/llm-response]


[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]