+++
title = "Zeros and Multiplicity of a Polynomial Function"
description = ""
date = 2026-12-05T13:09:10+08:00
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






[task-instruction title="Task Instruction - DeepSeek"]
definitions of zeros and multiplicity of a polynomial function with concise explanations, then the functions of these two terminologies in a polynomial function with concise explanations, then the relationships between these two terminologies in a polynomial function, and then a concrete example of finding the zeros and multiplicities with concise explanations. All in structured combination of paragraphs as prose and lines for demonstrations of mathematical expressions, with variables placed in the prose, while the longer mathematical expressions placed in the center of individual lines.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The zeros of a polynomial function are the values of the variable that make the polynomial equal zero, so if \( f(x) \) is a polynomial, then \( x = c \) is a zero whenever \( f(c) = 0 \). The multiplicity of a zero is the number of times its corresponding factor appears in the fully factored form of the polynomial, which is the exponent on the factor \( (x - c) \). Together, these two terms describe not only where the graph meets the horizontal axis but also how it behaves at each of those points.

In a polynomial function, zeros serve the function of identifying the input values that produce an output of zero, which correspond to the horizontal intercepts of the graph. Multiplicity serves the function of describing the local behavior at each zero: an odd multiplicity means the graph crosses the axis, while an even multiplicity means the graph touches the axis and turns around, and a higher multiplicity produces a flatter approach to the axis. For example, a factor raised to the third power indicates a zero where the graph crosses but flattens noticeably:

\[
(x - c)^3
\]

The relationship between zeros and multiplicity is that every zero arises from a factor of the polynomial, and the multiplicity is simply the exponent attached to that factor, so the two terms are linked through the factored form. The sum of all multiplicities equals the degree of the polynomial, which means the zeros together with their multiplicities account for all the roots, counted with repetition. This relationship can be expressed as:

\[
f(x) = a(x - r_1)^{m_1}(x - r_2)^{m_2} \cdots (x - r_k)^{m_k}
\]

where each \( r_i \) is a zero and each \( m_i \) is its multiplicity.

A concrete example is the polynomial \( f(x) = (x + 2)^2(x - 1)(x - 4)^3 \). Setting each factor equal to zero gives the zeros \( x = -2 \), \( x = 1 \), and \( x = 4 \), and reading the exponents gives their multiplicities:

\[
(x + 2)^2 \Rightarrow \text{zero } x = -2, \text{ multiplicity } 2
\]

\[
(x - 1)^1 \Rightarrow \text{zero } x = 1, \text{ multiplicity } 1
\]

\[
(x - 4)^3 \Rightarrow \text{zero } x = 4, \text{ multiplicity } 3
\]

Because the multiplicity at \( x = -2 \) is even, the graph touches the axis and turns around there, while the odd multiplicities at \( x = 1 \) and \( x = 4 \) mean the graph crosses the axis at those points, with a flatter crossing at \( x = 4 \) due to the multiplicity of 3. The sum of the multiplicities is \( 2 + 1 + 3 = 6 \), so the polynomial has degree 6 and six zeros counted with multiplicity.
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
