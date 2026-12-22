+++
title = "Arithmetic Operations in Scientific Notation"
description = ""
date = 2026-12-18T08:59:43-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra","mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++



[learning-task title="Learning Task"]
Understand how to perform multiplication, division, addition, and subtraction with numbers in scientific notation, and explore these procedures through worked examples that show how to combine coefficients while adding or subtracting exponents, match exponents before adding or subtracting, and renormalize results so the coefficient stays between 1 and 10.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Arithmetic with numbers in scientific notation uses the exponent rules together with ordinary arithmetic on the coefficients, keeping the numbers in the compact form \( a \times 10^n \) throughout. To multiply, multiply the coefficients and add the exponents; to divide, divide the coefficients and subtract the exponents; to add or subtract, first rewrite both numbers with the same exponent so the coefficients can be combined directly. The purpose is to handle very large or very small quantities efficiently, since multiplying and dividing powers of 10 is just a matter of adding or subtracting exponents, and the coefficients stay in a manageable range. After each operation the result should be renormalized so the coefficient lies between 1 and 10, adjusting the exponent if necessary.

**Worked example 1: multiply \( (4.2 \times 10^5)(2.5 \times 10^{-3}) \).**

Step 1 — Multiply the coefficients. Multiply \( 4.2 \) by \( 2.5 \):

\[
4.2 \cdot 2.5 = 10.5
\]

Step 2 — Add the exponents. Add \( 5 \) and \( -3 \):

\[
5 + (-3) = 2
\]

Step 3 — Combine the parts. The result is

\[
10.5 \times 10^2
\]

Step 4 — Renormalize. Since \( 10.5 \) is not between 1 and 10, move the decimal one place left to get \( 1.05 \) and increase the exponent by 1:

\[
10.5 \times 10^2 = 1.05 \times 10^3
\]

So the product is \( 1.05 \times 10^3 \), or 1,050.

**Worked example 2: divide \( 8.4 \times 10^7 \) by \( 2.1 \times 10^3 \).**

Step 1 — Divide the coefficients. Divide \( 8.4 \) by \( 2.1 \):

\[
\frac{8.4}{2.1} = 4
\]

Step 2 — Subtract the exponents. Subtract the denominator's exponent from the numerator's exponent:

\[
7 - 3 = 4
\]

Step 3 — Combine the parts. The result is

\[
4 \times 10^4
\]

which is already normalized since 4 lies between 1 and 10, so the quotient is \( 4 \times 10^4 \), or 40,000.

**Worked example 3: add \( 3.2 \times 10^4 \) and \( 5.1 \times 10^3 \).**

Step 1 — Rewrite with the same exponent. Change the smaller exponent to match the larger one by moving the decimal point in the coefficient:

\[
5.1 \times 10^3 = 0.51 \times 10^4
\]

Step 2 — Add the coefficients. With both numbers now at \( 10^4 \), add the coefficients:

\[
3.2 + 0.51 = 3.71
\]

Step 3 — Combine the parts. The result is

\[
3.71 \times 10^4
\]

which is already normalized, so the sum is \( 3.71 \times 10^4 \), or 37,100.

**Worked example 4: subtract \( 6.0 \times 10^{-2} \) from \( 2.5 \times 10^{-1} \).**

Step 1 — Rewrite with the same exponent. Change \( 2.5 \times 10^{-1} \) to exponent \( -2 \) by moving the decimal one place left:

\[
2.5 \times 10^{-1} = 25 \times 10^{-2}
\]

Step 2 — Subtract the coefficients. Subtract \( 6.0 \) from \( 25 \):

\[
25 - 6.0 = 19
\]

Step 3 — Combine the parts. The result is

\[
19 \times 10^{-2}
\]

Step 4 — Renormalize. Since 19 is not between 1 and 10, move the decimal one place left to get \( 1.9 \) and increase the exponent by 1:

\[
19 \times 10^{-2} = 1.9 \times 10^{-1}
\]

So the difference is \( 1.9 \times 10^{-1} \), or 0.19.

In every example the exponent rules do most of the work: multiplication adds exponents, division subtracts them, and addition or subtraction requires matching exponents before combining coefficients. After each operation the coefficient is checked against the range \( 1 \leq |a| < 10 \), and if it falls outside that range the decimal is shifted and the exponent adjusted by the same number of places. The same rules apply to negative exponents and negative numbers, with careful attention to signs in both the coefficients and the exponents. Renormalizing at the end keeps the answer in standard scientific form, and converting back to decimal notation provides a check on the result. When these procedures are followed, arithmetic with very large and very small numbers becomes straightforward and stays accurate.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
