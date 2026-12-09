+++
title = "Synthetic Division"
description = ""
date = 2026-12-09T14:27:26+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "method"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
definition of synthetic division with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph, and the conditions under which they hold with concise explanations in the third paragraph, with explanatory variables placed in the prose and longer mathematical expressions or calculation steps centered on individual lines, for readers without much background in college algebra.
[/task-instruction]





[llm-response title="LLM Response - DeepSeek"]
Synthetic division is a shortcut method for dividing a polynomial by a linear binomial of the form \( x - r \), using only the coefficients rather than the full expressions. The method writes the coefficients of the dividend in a row, places the value \( r \) to the left, brings down the first coefficient, then repeatedly multiplies by \( r \) and adds to the next coefficient until the row is finished. The bottom row gives the coefficients of the quotient, and the final number is the remainder. It produces the same result as long division but with far less writing, because the variable parts are implied by position rather than written out.

A simple example is dividing \( x^2 - 5x + 6 \) by \( x - 2 \), so \( r = 2 \) and the coefficients are \( 1, -5, 6 \):

\[
\begin{array}{r|rrr} 2 & 1 & -5 & 6 \\ & & 2 & -6 \\ \hline & 1 & -3 & 0 \end{array}
\]

Bring down the 1, multiply \( 2 \times 1 = 2 \) and add to \( -5 \) to get \( -3 \), then multiply \( 2 \times (-3) = -6 \) and add to 6 to get 0. The bottom row gives quotient coefficients \( 1, -3 \) and remainder 0, so

\[
x^2 - 5x + 6 = (x - 2)(x - 3)
\]

As a check, the remainder 0 matches \( f(2) = 4 - 10 + 6 = 0 \), confirming that \( x - 2 \) is a factor.

Synthetic division applies only when the divisor is linear with leading coefficient exactly 1, written as \( x - r \), where \( r \) can be positive, negative, zero, fractional, or decimal. If the divisor has a leading coefficient other than 1, such as \( 2x + 1 \), synthetic division cannot be used directly and long division or a preliminary adjustment is required. The dividend must be written in descending order with zero coefficients inserted for any missing powers, as in \( x^3 - 8 \) where the \( x^2 \) and \( x \) coefficients are both zero, or the columns will misalign and the result will be wrong. The method works for dividends of any degree 1 or higher, and the quotient's degree is always one less than the dividend's degree when the divisor is linear. The final number in the bottom row is the remainder, which equals the dividend evaluated at \( r \), so a final zero confirms that the divisor is a factor and \( r \) is a zero of the polynomial. The procedure can be repeated to divide further, which is how it is used to factor higher-degree polynomials completely once one zero is known. Because only coefficients are manipulated, sign errors are the most common mistake, especially when \( r \) is negative, since subtracting a negative value in the divisor becomes adding a positive value in the setup.
[/llm-response]

[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
