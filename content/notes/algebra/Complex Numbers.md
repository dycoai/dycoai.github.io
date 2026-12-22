+++
title = "Complex Numbers"
description = ""
date = 2026-12-20T11:04:48-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand what a complex number is—a number written in the standard form \( a + bi \), where \( a \) is the real part, \( b \) is the imaginary part, and \( i^2 = -1 \)—and explore calculations with complex numbers through worked examples that show how to add by combining real and imaginary parts, multiply using the distributive property and replacing \( i^2 \) with \( -1 \), and divide by multiplying numerator and denominator by the conjugate.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A complex number is a number that combines a real part with an imaginary part, written in the standard algebraic form

\[
a + bi
\]

where \( a \) and \( b \) are real numbers and \( i \) is the imaginary unit defined by \( i^2 = -1 \). The number \( a \) is called the real part and \( b \) is called the imaginary part, and the form extends the real numbers by allowing square roots of negative quantities. When \( b = 0 \) the complex number is just the real number \( a \), so every real number is also a complex number, and when \( a = 0 \) the number is called purely imaginary. Complex numbers can be added, subtracted, multiplied, and divided using the ordinary rules of algebra together with the fact that \( i^2 = -1 \).

**Worked example 1: adding and multiplying two complex numbers.** Given \( z_1 = 3 + 2i \) and \( z_2 = 1 - 4i \), find \( z_1 + z_2 \) and \( z_1 \cdot z_2 \).

Step 1 — Add the complex numbers by combining real parts and imaginary parts separately:

\[
z_1 + z_2 = (3 + 2i) + (1 - 4i) = (3 + 1) + (2 - 4)i = 4 - 2i
\]

so the sum is \( 4 - 2i \).

Step 2 — Multiply the complex numbers using the distributive property:

\[
z_1 \cdot z_2 = (3 + 2i)(1 - 4i) = 3(1) + 3(-4i) + 2i(1) + 2i(-4i)
\]

Step 3 — Simplify each term, using \( i^2 = -1 \) for the last term:

\[
= 3 - 12i + 2i - 8i^2 = 3 - 12i + 2i + 8
\]

Step 4 — Combine real parts and imaginary parts:

\[
= (3 + 8) + (-12 + 2)i = 11 - 10i
\]

so the product is \( 11 - 10i \).

**Worked example 2: dividing two complex numbers by multiplying by the conjugate.** Given \( z_1 = 4 + 3i \) and \( z_2 = 2 - i \), find the quotient \( z_1 / z_2 \).

Step 1 — Write the quotient as a fraction:

\[
\frac{z_1}{z_2} = \frac{4 + 3i}{2 - i}
\]

Step 2 — Multiply numerator and denominator by the conjugate of the denominator, which is \( 2 + i \):

\[
\frac{4 + 3i}{2 - i} \cdot \frac{2 + i}{2 + i} = \frac{(4 + 3i)(2 + i)}{(2 - i)(2 + i)}
\]

Step 3 — Simplify the denominator using the difference of squares:

\[
(2 - i)(2 + i) = 2^2 - i^2 = 4 - (-1) = 5
\]

Step 4 — Simplify the numerator by distributing:

\[
(4 + 3i)(2 + i) = 8 + 4i + 6i + 3i^2 = 8 + 10i - 3 = 5 + 10i
\]

Step 5 — Write the quotient and separate the real and imaginary parts:

\[
\frac{5 + 10i}{5} = 1 + 2i
\]

so the quotient is \( 1 + 2i \), and checking by multiplying \( (2 - i)(1 + 2i) = 2 + 4i - i - 2i^2 = 2 + 3i + 2 = 4 + 3i \) confirms the result.

In both examples complex numbers are manipulated using ordinary algebra together with the rule \( i^2 = -1 \). Addition and subtraction combine real parts with real parts and imaginary parts with imaginary parts, multiplication uses the distributive property and replaces \( i^2 \) with \( -1 \), and division clears the imaginary unit from the denominator by multiplying by the conjugate. The result is always written in the standard form \( a + bi \) with real and imaginary parts clearly separated. When these steps are followed, complex number calculations are performed accurately and the results are checked.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
