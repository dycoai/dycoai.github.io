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




[task-instruction title="Task Instruction"]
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



[learning-note title="Learning Note"]

- You can vary the wording of task instructions to generate outputs in different formats or styles.
[/learning-note]



[task-instruction title="Task Instruction"]
definition of synthetic division as a method for dividing polynomials with concise explanations in the first paragraph, a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and the conditions for synthetic division to apply in the final paragraph. Make sure that individual mathematical variables are placed within the prose, while longer mathematical expressions or calculation steps are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Synthetic division is a shortcut method for dividing a polynomial by a linear binomial of the form \( x - r \), using only the coefficients instead of the full variable expressions. It arranges the dividend's coefficients in a row, places \( r \) to the left, brings down the first coefficient, then repeatedly multiplies by \( r \) and adds to the next coefficient until the row is complete. The bottom row gives the quotient's coefficients, and the final number is the remainder. It produces exactly the same result as long division but with much less writing, since the powers of \( x \) are implied by position rather than written out.

**Worked example: divide \( 2x^3 - 3x^2 - 8x + 4 \) by \( x - 2 \).**

Step 1 — Set up. The divisor is \( x - 2 \), so \( r = 2 \). The dividend's coefficients in descending order are \( 2, -3, -8, 4 \). Write \( r \) to the left and the coefficients in a row:

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & -8 & 4 \\ & & & & \\ \hline & & & & \end{array}
\]

Step 2 — Bring down the first coefficient. Copy the leading 2 straight down to the bottom row:

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & -8 & 4 \\ & & & & \\ \hline & 2 & & & \end{array}
\]

Step 3 — Multiply and add to the next column. Multiply \( 2 \times 2 = 4 \), write it under \( -3 \), and add the column to get \( 1 \):

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & -8 & 4 \\ & & 4 & & \\ \hline & 2 & 1 & & \end{array}
\]

Step 4 — Multiply and add again. Multiply \( 2 \times 1 = 2 \), write it under \( -8 \), and add to get \( -6 \):

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & -8 & 4 \\ & & 4 & 2 & \\ \hline & 2 & 1 & -6 & \end{array}
\]

Step 5 — Multiply and add one last time. Multiply \( 2 \times (-6) = -12 \), write it under 4, and add to get \( -8 \):

\[
\begin{array}{r|rrrr} 2 & 2 & -3 & -8 & 4 \\ & & 4 & 2 & -12 \\ \hline & 2 & 1 & -6 & -8 \end{array}
\]

Step 6 — Read the result. The bottom row is \( 2, 1, -6, -8 \). The last number is the remainder, and the others are the quotient's coefficients, starting one degree lower than the dividend. Since the dividend was cubic, the quotient is quadratic:

\[
2x^3 - 3x^2 - 8x + 4 = (x - 2)(2x^2 + x - 6) - 8
\]

As a check, the remainder \( -8 \) equals the dividend evaluated at \( x = 2 \), since \( 16 - 12 - 16 + 4 = -8 \), and a nonzero remainder confirms that \( x - 2 \) is not a factor.

Synthetic division applies only when the divisor is linear with leading coefficient exactly 1, written as \( x - r \), where \( r \) may be positive, negative, zero, fractional, or decimal. If the divisor has a leading coefficient other than 1, such as \( 2x + 1 \), synthetic division cannot be used directly, and long division or a preliminary adjustment is required. The dividend must be written in descending order with zero coefficients inserted for any missing powers, as in \( x^3 - 8 \), which becomes coefficients \( 1, 0, 0, -8 \), or the columns will misalign and the result will be wrong. The method works for dividends of any degree 1 or higher, and the quotient's degree is always one less than the dividend's degree when the divisor is linear. The final number in the bottom row is the remainder, which equals the dividend evaluated at \( r \), so a final zero confirms that the divisor is a factor and that \( r \) is a zero of the polynomial. Sign errors are the most common mistake, especially when \( r \) is negative, since subtracting a negative in the divisor becomes adding a positive in the setup.
[/llm-response]


[learning-note title="Learning Note"]
- Synthetic division can also be used to divide polynomials of degree 4 or greater by linear divisors of the form \(x-c\).
- You can use the same task instruction as above to explore how synthetic division can be applied to higher-degree polynomials. Although DeepSeek generates only one example in this instance, you can request additional examples or examples of varying difficulty in the task instructions, depending on your specific learning needs.
[/learning-note]

[task-instruction title="Task Instruction"]
definition of using synthetic division as a method to divide higher-degree polynomials with concise explanations in the first paragraph, a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual mathematical variables are placed within the prose, while longer mathematical expressions or calculation steps are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]

[llm-response title="LLM Response - DeepSeek"]
Using synthetic division to divide higher-degree polynomials is the same shortcut method used for quadratics and cubics, extended to dividends of degree 4 or more. It divides a polynomial by a linear binomial of the form \( x - r \), working only with the coefficients, and it becomes especially valuable for higher degrees because long division would require many more rows of writing. The method arranges the dividend's coefficients in a row, places \( r \) to the left, brings down the first coefficient, then repeatedly multiplies by \( r \) and adds to the next coefficient. The bottom row gives the quotient's coefficients, one degree lower than the dividend, and the final number is the remainder.

**Worked example: divide \( x^5 - 4x^4 + 3x^3 - 2x^2 + 7x - 6 \) by \( x - 3 \).**

Step 1 — Set up. The divisor is \( x - 3 \), so \( r = 3 \). The dividend is already in descending order with no missing powers, so its coefficients are \( 1, -4, 3, -2, 7, -6 \). Write \( r \) to the left and the coefficients in a row:

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & & & & & \\ \hline & & & & & & \end{array}
\]

Step 2 — Bring down the first coefficient. Copy the leading 1 straight down to the bottom row:

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & & & & & \\ \hline & 1 & & & & & \end{array}
\]

Step 3 — Multiply and add to the next column. Multiply \( 3 \times 1 = 3 \), write it under \( -4 \), and add the column to get \( -1 \):

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & 3 & & & & \\ \hline & 1 & -1 & & & & \end{array}
\]

Step 4 — Multiply and add again. Multiply \( 3 \times (-1) = -3 \), write it under 3, and add to get \( 0 \):

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & 3 & -3 & & & \\ \hline & 1 & -1 & 0 & & & \end{array}
\]

Step 5 — Multiply and add. Multiply \( 3 \times 0 = 0 \), write it under \( -2 \), and add to get \( -2 \):

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & 3 & -3 & 0 & & \\ \hline & 1 & -1 & 0 & -2 & & \end{array}
\]

Step 6 — Multiply and add. Multiply \( 3 \times (-2) = -6 \), write it under 7, and add to get \( 1 \):

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & 3 & -3 & 0 & -6 & \\ \hline & 1 & -1 & 0 & -2 & 1 & \end{array}
\]

Step 7 — Multiply and add one last time. Multiply \( 3 \times 1 = 3 \), write it under \( -6 \), and add to get \( -3 \):

\[
\begin{array}{r|rrrrrr} 3 & 1 & -4 & 3 & -2 & 7 & -6 \\ & & 3 & -3 & 0 & -6 & 3 \\ \hline & 1 & -1 & 0 & -2 & 1 & -3 \end{array}
\]

Step 8 — Read the result. The bottom row is \( 1, -1, 0, -2, 1, -3 \). The last number is the remainder, and the others are the quotient's coefficients, starting one degree lower than the dividend. Since the dividend had degree 5, the quotient has degree 4:

\[
x^5 - 4x^4 + 3x^3 - 2x^2 + 7x - 6 = (x - 3)(x^4 - x^3 + 0x^2 - 2x + 1) - 3
\]

As a check, the remainder \( -3 \) equals the dividend evaluated at \( x = 3 \), since \( 243 - 324 + 81 - 18 + 21 - 6 = -3 \), and the nonzero remainder confirms that \( x - 3 \) is not a factor.

The method applies only when the divisor is linear with leading coefficient exactly 1, written as \( x - r \), where \( r \) may be positive, negative, zero, fractional, or decimal. If the divisor has a leading coefficient other than 1, such as \( 2x + 1 \), synthetic division cannot be used directly, and long division or a preliminary adjustment is required. The dividend must be written in descending order with zero coefficients inserted for any missing powers, as in \( x^5 + 2x^2 - 1 \), which becomes coefficients \( 1, 0, 0, 2, 0, -1 \), or the columns will misalign and the result will be wrong. Higher-degree dividends are where the method saves the most effort, since long division would require one row per term, but the procedure is identical to the quadratic and cubic cases. The quotient's degree is always one less than the dividend's degree when the divisor is linear, so a degree-5 dividend produces a degree-4 quotient. The final number in the bottom row is the remainder, which equals the dividend evaluated at \( r \), so a final zero confirms that the divisor is a factor and that \( r \) is a zero of the polynomial. A zero remainder also means the quotient can be divided again by the same or another linear factor, which is how synthetic division is used repeatedly to factor a higher-degree polynomial completely once one zero is known. Sign errors are the most common mistake, especially when \( r \) is negative, since subtracting a negative in the divisor becomes adding a positive in the setup, and every multiplication-and-add step should be checked.
[/llm-response]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
