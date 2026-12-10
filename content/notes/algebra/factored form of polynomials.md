+++
title = "Factored Form of Polynomials"
description = ""
date = 2026-12-09T06:46:17+08:00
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
definition of factored form of polynomials with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]



[llm-response title="LLM Response"]
The factored form of a polynomial is a way of writing it as a product of simpler polynomial factors, usually linear factors like \( (x - r) \) or irreducible quadratic factors, rather than as a sum of terms. Instead of \( y = a_n x^n + \cdots + a_0 \), the factored form looks like

\[
y = a(x - r_1)(x - r_2)\cdots(x - r_n)
\]

where \( a \) is the leading coefficient and each \( r \) is a zero of the polynomial. This form is useful because each factor directly reveals a zero or x-intercept, and the multiplicity of a zero is visible as the exponent on its factor. Factored form and expanded (standard) form describe the same function, just emphasizing different information.

A simple example is the polynomial \( y = x^3 - 6x^2 + 11x - 6 \), which in factored form is

\[
y = (x - 1)(x - 2)(x - 3)
\]

Reading the factors gives the zeros \( x = 1 \), \( x = 2 \), and \( x = 3 \) immediately, which are the x-intercepts of the graph. Multiplying the factors back out returns the original expanded polynomial, confirming they are the same function. A quadratic example is \( y = x^2 - 5x + 6 = (x - 2)(x - 3) \), where the factored form shows the two x-intercepts at once.

The factored form holds for any polynomial that can be factored into real linear or irreducible quadratic factors, with the leading coefficient \( a \) carried out front and each zero appearing as the constant in a factor \( (x - r) \). A zero of multiplicity \( m \) appears as a factor raised to the power \( m \), as in \( (x - 2)^3 \), so multiplicities are read directly from the factored form. Not every polynomial factors completely over the real numbers; some have irreducible quadratic factors such as \( x^2 + 1 \), which produce complex zeros and no real x-intercepts, so the fully factored form may contain quadratic pieces rather than only linear ones. The leading coefficient \( a \) must be nonzero, since otherwise the polynomial collapses to zero, and it is factored out separately so the zeros remain readable. The factored form is unique up to the order of the factors and the placement of the leading coefficient, so different-looking factorizations that multiply to the same polynomial are equivalent. Factored form makes solving \( f(x) = 0 \) easy through the zero-product property, while expanded form is often better for identifying the degree, leading coefficient, and y-intercept.
[/llm-response]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
