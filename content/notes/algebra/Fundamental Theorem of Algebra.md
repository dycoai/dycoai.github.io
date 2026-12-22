+++
title = "Fundamental Theorem of Algebra"
description = ""
date = 2026-12-13T07:55:20-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "theorem"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
State the fundamental theorem of algebra, illustrate with five examples, and state the conditions under which it applies.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The fundamental theorem of algebra states that every polynomial equation with complex coefficients and degree at least 1 has at least one complex solution, and therefore has exactly as many solutions as its degree when multiplicities are counted. For a polynomial written as

\[
a_n x^n + \cdots + a_1 x + a_0 = 0
\]

with \( n \geq 1 \) and \( a_n \neq 0 \), the theorem guarantees \( n \) complex zeros, counted with multiplicity, though some or all of them may be real numbers. It says nothing about how to find the zeros, only that they exist within the complex numbers, and it is the reason every polynomial can be completely factored into linear factors over the complex numbers.

**Example 1: \( x^2 - 5x + 6 = 0 \).** This has degree 2, so the theorem guarantees 2 complex zeros. Factoring gives

\[
(x - 2)(x - 3) = 0
\]

so the zeros are \( x = 2 \) and \( x = 3 \), both real, and the count of 2 matches the degree.

**Example 2: \( x^2 + 1 = 0 \).** This has degree 2, so there are 2 complex zeros. Solving gives \( x^2 = -1 \), so

\[
x = i \quad \text{and} \quad x = -i
\]

both non-real, showing that the guaranteed zeros need not be real numbers.

**Example 3: \( x^3 - 6x^2 + 11x - 6 = 0 \).** This has degree 3, so there are 3 complex zeros. Factoring gives

\[
(x - 1)(x - 2)(x - 3) = 0
\]

so the zeros are \( x = 1 \), \( x = 2 \), and \( x = 3 \), all real, and the count of 3 matches the degree.

**Example 4: \( (x - 2)^2(x + 1) = 0 \).** This has degree 3, so there are 3 zeros counted with multiplicity. The factor \( (x - 2)^2 \) gives the zero \( x = 2 \) with multiplicity 2, and the factor \( (x + 1) \) gives \( x = -1 \) with multiplicity 1, so the three zeros are

\[
x = 2, \quad x = 2, \quad x = -1
\]

and the count of 3 matches the degree even though only two distinct values appear.

**Example 5: \( x^4 + 1 = 0 \).** This has degree 4, so there are 4 complex zeros. None are real, since \( x^4 = -1 \) has no real solution, but the four complex zeros exist and can be written in the form

\[
x = \pm\frac{\sqrt{2}}{2} \pm \frac{\sqrt{2}}{2} i
\]

showing that all four guaranteed zeros can lie off the real number line.

The theorem applies to every polynomial equation with complex coefficients and degree at least 1, which includes all polynomials with real coefficients as a special case. The polynomial must be written in expanded form with a nonzero leading coefficient, since a zero leading coefficient would reduce the true degree and change the guaranteed count. The zeros are counted with multiplicity, so a repeated factor contributes as many zeros as its exponent, and the total always equals the degree exactly. The theorem guarantees existence only, not a method, so finding the zeros still requires factoring, the quadratic formula, or numerical methods. For polynomials with real coefficients, any non-real zeros occur in conjugate pairs, so a real polynomial of odd degree must have at least one real zero. The theorem does not apply to equations that are not polynomial, such as those involving exponentials or logarithms, and a constant polynomial of degree 0 is excluded since it has no zeros unless it is identically zero.
[/detailed-explanation]



[learning-task title="Learning Task"]
Explain why real zeros are also complex zeros.
[/learning-task]



[detailed-explanation title="Detailed Explanation"]
The fundamental theorem of algebra states that every polynomial equation with complex coefficients and degree at least 1 has at least one complex solution, and therefore has exactly as many solutions as its degree when multiplicities are counted. For a polynomial written as

\[
a_n x^n + \cdots + a_1 x + a_0 = 0
\]

with \( n \geq 1 \) and \( a_n \neq 0 \), the theorem guarantees \( n \) complex zeros, counted with multiplicity, though some or all of them may be real numbers. It is important to understand that real zeros are also complex zeros: every real number is a complex number with an imaginary part of zero, so when the theorem says "complex zeros," it includes the real ones as a special case. The theorem says nothing about how to find the zeros, only that they exist within the complex numbers, and it is the reason every polynomial can be completely factored into linear factors over the complex numbers.

**Example 1: \( x^2 - 5x + 6 = 0 \).** This has degree 2, so the theorem guarantees 2 complex zeros. Factoring gives

\[
(x - 2)(x - 3) = 0
\]

so the zeros are \( x = 2 \) and \( x = 3 \). Both are real, and since real numbers are also complex numbers, these count as 2 complex zeros, matching the degree.

**Example 2: \( x^2 + 1 = 0 \).** This has degree 2, so there are 2 complex zeros. Solving gives \( x^2 = -1 \), so

\[
x = i \quad \text{and} \quad x = -i
\]

both non-real, showing that the guaranteed zeros need not be real numbers.

**Example 3: \( x^3 - 6x^2 + 11x - 6 = 0 \).** This has degree 3, so there are 3 complex zeros. Factoring gives

\[
(x - 1)(x - 2)(x - 3) = 0
\]

so the zeros are \( x = 1 \), \( x = 2 \), and \( x = 3 \). All three are real, and therefore all three are also complex zeros, and the count of 3 matches the degree.

**Example 4: \( (x - 2)^2(x + 1) = 0 \).** This has degree 3, so there are 3 zeros counted with multiplicity. The factor \( (x - 2)^2 \) gives the zero \( x = 2 \) with multiplicity 2, and the factor \( (x + 1) \) gives \( x = -1 \) with multiplicity 1, so the three zeros are

\[
x = 2, \quad x = 2, \quad x = -1
\]

All three are real and therefore also complex zeros, and the count of 3 matches the degree even though only two distinct values appear.

**Example 5: \( x^4 + 1 = 0 \).** This has degree 4, so there are 4 complex zeros. None are real, since \( x^4 = -1 \) has no real solution, but the four complex zeros exist and can be written in the form

\[
x = \pm\frac{\sqrt{2}}{2} \pm \frac{\sqrt{2}}{2} i
\]

showing that all four guaranteed zeros can lie off the real number line.

The theorem applies to every polynomial equation with complex coefficients and degree at least 1, which includes all polynomials with real coefficients as a special case. The polynomial must be written in expanded form with a nonzero leading coefficient, since a zero leading coefficient would reduce the true degree and change the guaranteed count. The zeros are counted with multiplicity, so a repeated factor contributes as many zeros as its exponent, and the total always equals the degree exactly. The theorem guarantees existence only, not a method, so finding the zeros still requires factoring, the quadratic formula, or numerical methods. For polynomials with real coefficients, any non-real zeros occur in conjugate pairs, so a real polynomial of odd degree must have at least one real zero. Remember that every real zero is automatically a complex zero, since real numbers are complex numbers with zero imaginary part, which is why the theorem's guarantee of complex zeros covers real zeros too. The theorem does not apply to equations that are not polynomial, such as those involving exponentials or logarithms, and a constant polynomial of degree 0 is excluded since it has no zeros unless it is identically zero.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
