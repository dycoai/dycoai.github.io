+++
title = "Using the Remainder Theorem to Evaluate a Polynomial"
description = ""
date = 2026-12-10T10:42:24+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "task"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[task-instruction title="Task Instruction"]
definition of using the remainder theorem to evaluate a polynomial with concise explanations in the first paragraph, a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual mathematical variables are placed within the prose, while longer mathematical expressions or calculation steps are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]





[llm-response title="LLM Response - DeepSeek"]
Using the remainder theorem to evaluate a polynomial means computing the value \( f(r) \) by treating it as the remainder of dividing \( f(x) \) by \( x - r \), and in practice the fastest way to do this is synthetic division. The theorem guarantees that the remainder left by dividing \( f(x) \) by \( x - r \) equals \( f(r) \), so the final number in the synthetic division row is the polynomial's value at \( r \). This turns evaluation into a sequence of simple multiply-and-add steps on the coefficients, avoiding the large powers and careful arithmetic that direct substitution would require for higher-degree polynomials.

**Worked example: evaluate \( f(x) = 2x^4 - 3x^3 + 5x^2 - 7x + 4 \) at \( x = 3 \).**

Step 1 — Set up. Since \( r = 3 \), write 3 to the left and the coefficients \( 2, -3, 5, -7, 4 \) in a row, with no missing powers to fill in:

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & & & & \\ \hline & & & & & \end{array}
\]

Step 2 — Bring down the first coefficient. Copy the leading 2 straight down to the bottom row:

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & & & & \\ \hline & 2 & & & & \end{array}
\]

Step 3 — Multiply and add to the next column. Multiply \( 3 \times 2 = 6 \), write it under \( -3 \), and add to get \( 3 \):

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & 6 & & & \\ \hline & 2 & 3 & & & \end{array}
\]

Step 4 — Multiply and add again. Multiply \( 3 \times 3 = 9 \), write it under 5, and add to get \( 14 \):

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & 6 & 9 & & \\ \hline & 2 & 3 & 14 & & \end{array}
\]

Step 5 — Multiply and add. Multiply \( 3 \times 14 = 42 \), write it under \( -7 \), and add to get \( 35 \):

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & 6 & 9 & 42 & \\ \hline & 2 & 3 & 14 & 35 & \end{array}
\]

Step 6 — Multiply and add one last time. Multiply \( 3 \times 35 = 105 \), write it under 4, and add to get \( 109 \):

\[
\begin{array}{r|rrrrr} 3 & 2 & -3 & 5 & -7 & 4 \\ & & 6 & 9 & 42 & 105 \\ \hline & 2 & 3 & 14 & 35 & 109 \end{array}
\]

Step 7 — Read the result. The final number in the bottom row is the remainder, and by the remainder theorem it equals \( f(3) \). So

\[
f(3) = 109
\]

A direct substitution check confirms this: \( 2(81) - 3(27) + 5(9) - 7(3) + 4 = 162 - 81 + 45 - 21 + 4 = 109 \). The other bottom-row numbers \( 2, 3, 14, 35 \) are the quotient's coefficients and are not part of the evaluation.

The method applies whenever a polynomial is divided by a linear divisor of the form \( x - r \), where \( r \) may be positive, negative, zero, fractional, or decimal, and the resulting remainder equals \( f(r) \). The divisor must have leading coefficient exactly 1; if it is something like \( 2x - 1 \), the synthetic division setup uses \( r = \frac{1}{2} \), and the remainder still equals \( f\left(\frac{1}{2}\right) \), but the quotient is scaled differently and should not be read as the ordinary quotient. The polynomial must be written in descending order with zero coefficients inserted for any missing powers, as in \( x^4 - 1 \), which becomes coefficients \( 1, 0, 0, 0, -1 \), or the columns will misalign and the evaluated value will be wrong. The method works for polynomials of any degree 1 or higher, and it is most valuable for higher degrees, where direct substitution would require computing large powers. Sign errors are the most common mistake, especially when \( r \) is negative, since subtracting a negative in the divisor becomes adding a positive in the setup, so every multiply-and-add step should be checked. The theorem gives only the value \( f(r) \) and, as a byproduct, the quotient's coefficients; it says nothing about zeros unless the final number happens to be zero, in which case \( r \) is a zero and \( x - r \) is a factor.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
