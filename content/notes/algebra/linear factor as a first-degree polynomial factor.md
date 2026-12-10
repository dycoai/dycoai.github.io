+++
title = "Linear Factor as a First-Degree Polynomial Factor"
description = ""
date = 2026-12-10T07:57:02+08:00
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






[task-instruction title="Task Instruction"]
definition of linear factor as a first-degree polynomial factor with concise explanations in the first paragraph, 5 examples with concise variable explanations in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual variables are placed within the prose, while longer mathematical expressions are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A linear factor is a first-degree polynomial factor, meaning a factor of the form \( x - r \) or more generally \( ax + b \) with \( a \neq 0 \). When a polynomial is written as a product that includes such a factor, that factor corresponds to a zero of the polynomial: the factor \( x - r \) equals zero exactly when \( x = r \), so \( r \) is a zero and the graph crosses or touches the horizontal axis at that point. Linear factors are the simplest building blocks of factored polynomials, and a polynomial of degree \( n \) can have at most \( n \) linear factors when multiplicities are counted.

**Example 1: \( x - 3 \).** This is a linear factor with \( r = 3 \). It equals zero when \( x = 3 \), so any polynomial containing it as a factor has a zero at \( x = 3 \). For instance,

\[
x^2 - 5x + 6 = (x - 2)(x - 3)
\]

contains \( x - 3 \) as a factor, confirming the zero at 3.

**Example 2: \( x + 4 \).** This is a linear factor that can be rewritten as \( x - (-4) \), so \( r = -4 \). It equals zero when \( x = -4 \), so a polynomial containing it has a zero at \( x = -4 \). For instance,

\[
x^2 + x - 12 = (x + 4)(x - 3)
\]

contains \( x + 4 \), confirming the zero at \( -4 \).

**Example 3: \( 2x - 1 \).** This is a linear factor with leading coefficient 2, and it equals zero when \( x = \frac{1}{2} \). A polynomial containing it has a zero at \( x = \frac{1}{2} \), as in

\[
2x^2 - 5x + 2 = (2x - 1)(x - 2)
\]

where the factor \( 2x - 1 \) produces the zero \( \frac{1}{2} \).

**Example 4: \( (x - 1)^3 \).** This is a repeated linear factor, since \( x - 1 \) appears three times. It still equals zero only when \( x = 1 \), but the polynomial has a zero of multiplicity 3 at \( x = 1 \), so the graph crosses the axis there with a flattening. For instance,

\[
(x - 1)^3(x + 2)
\]

has a zero of multiplicity 3 at \( x = 1 \) and a simple zero at \( x = -2 \).

**Example 5: \( x \).** This is a linear factor that can be written as \( x - 0 \), so \( r = 0 \). It equals zero when \( x = 0 \), meaning the polynomial has a zero at the origin, as in

\[
x^3 - 4x = x(x - 2)(x + 2)
\]

where the factor \( x \) produces an x-intercept at \( (0, 0) \).

The idea of a linear factor applies to any polynomial that can be factored over the real numbers, with the factor being first-degree and its corresponding zero being the value that makes it equal zero. A linear factor may have a leading coefficient other than 1, as in \( 2x - 1 \), and the zero is still found by setting the factor to zero and solving, giving \( x = \frac{1}{2} \) in that case. Repeated linear factors count as multiple factors, and the exponent on a repeated factor is the multiplicity of the corresponding zero. A polynomial has a linear factor \( x - r \) exactly when \( r \) is a zero of the polynomial, which is the factor theorem, so checking for linear factors is the same as checking for zeros. Not every polynomial has linear factors over the real numbers; some have irreducible quadratic factors such as \( x^2 + 1 \), which produce no real zeros and cannot be broken into real linear factors. When a polynomial is fully factored over the real numbers, it is a product of linear factors and irreducible quadratic factors, with the leading coefficient carried out front.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
