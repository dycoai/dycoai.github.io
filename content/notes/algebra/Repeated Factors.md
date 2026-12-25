+++
title = "Repeated Factors"
description = ""
date = 2026-12-25T06:39:37-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
A repeated factor of a polynomial is a factor that occurs more than once in the factorization, written with an exponent equal to the number of times it appears as \( (x - r)^m \) where \( m \ge 2 \) is its multiplicity—so \( (x - r)^3 \) means the factor \( x - r \) appears three times and the polynomial has a zero at \( x = r \) of multiplicity 3—and this multiplicity both counts toward the polynomial's degree and determines the graph's behavior at that zero, with even multiplicities producing touch-and-turn behavior and odd multiplicities producing crossing behavior, as shown through examples of a repeated linear factor of even multiplicity and a polynomial with repeated factors of odd and even multiplicities.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
A repeated factor of a polynomial is a factor that occurs more than once in the factorization, represented in general by writing the factor with an exponent equal to the number of times it appears, as in

\[
(x - r)^m
\]

where \(x - r\) is the factor and the positive whole-number exponent \(m \ge 2\) is its multiplicity. The exponent records how many times the factor is repeated, so \((x - r)^3\) means the factor \(x - r\) appears three times and the polynomial has a zero at \(x = r\) of multiplicity 3. A repeated factor affects both the degree of the polynomial, since the exponent counts toward the total degree, and the behavior of the graph at the corresponding zero, with even multiplicities producing touch-and-turn behavior and odd multiplicities producing crossing behavior with flattening.

**Example 1: a polynomial with a repeated linear factor of even multiplicity.** Consider

\[
f(x) = (x - 2)^2(x + 5)
\]

The factor \(x - 2\) appears twice, as shown by the exponent 2, so it is a repeated factor and the zero \(x = 2\) has multiplicity 2, which is even. The factor \(x + 5\) appears once, so the zero \(x = -5\) has multiplicity 1, which is odd. The degree of the polynomial is the sum of the exponents,

\[
2 + 1 = 3
\]

so the polynomial has degree 3, and at \(x = 2\) the graph touches the x-axis and turns back without crossing because of the even multiplicity, while at \(x = -5\) the graph crosses the axis because of the odd multiplicity. Expanding confirms the repeated factor: \((x - 2)^2 = x^2 - 4x + 4\), and multiplying by \(x + 5\) gives \(x^3 + x^2 - 16x + 20\).

**Example 2: a polynomial with a repeated factor of odd multiplicity greater than one.** Consider

\[
g(x) = -2(x + 1)^3(x - 4)^2
\]

The factor \(x + 1\) appears three times, so the zero \(x = -1\) has multiplicity 3, which is odd, and the factor \(x - 4\) appears twice, so the zero \(x = 4\) has multiplicity 2, which is even. Both factors are repeated because each exponent is greater than 1, and the degree is the sum of the exponents,

\[
3 + 2 = 5
\]

so the polynomial has degree 5. At \(x = -1\) the odd multiplicity of 3 means the graph crosses the x-axis with a flattening near the intercept, while at \(x = 4\) the even multiplicity of 2 means the graph touches the axis and turns back without crossing. The negative leading coefficient \( -2 \) means the ends of the graph eventually fall, and the repeated factors determine the behavior at both intercepts without changing the location of the zeros.

In both examples a repeated factor is written with an exponent greater than 1, and the exponent is the multiplicity of the corresponding zero and also counts toward the degree of the polynomial. An even multiplicity produces touch-and-turn behavior at the zero, while an odd multiplicity produces crossing behavior, with higher odd multiplicities adding flattening near the intercept. Repeated factors do not change where the zeros are located, only how the graph behaves at them and how much of the degree they consume. When the exponents on the factors are read correctly, the repeated factors, the multiplicities, the behavior at each zero, and the degree of the polynomial are all determined accurately.
[/detailed-explanation]






[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
