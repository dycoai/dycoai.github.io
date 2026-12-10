+++
title = "Using the Factor Theorem to Solve a Polynomial Equation"
description = ""
date = 2026-12-10T13:00:47+08:00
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
definition of using the factor theorem to solve a polynomial equation with concise explanations in the first paragraph, a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual mathematical variables are placed within the prose, while longer mathematical expressions or calculation steps are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
Using the factor theorem to solve a polynomial equation means testing candidate values to find a zero, then using that zero to build a linear factor and divide it out, reducing the equation to a simpler one that can be solved by familiar methods. The factor theorem says that \( x - r \) is a factor of a polynomial exactly when \( f(r) = 0 \), so each successful test both confirms a solution and provides a factor to divide by. The process repeats on the reduced polynomial until what remains is quadratic or linear, at which point factoring or the quadratic formula finishes the job.

**Worked example: solve \( x^3 - 2x^2 - 5x + 6 = 0 \).**

Step 1 — Identify candidates. The polynomial has integer coefficients, so the rational root theorem says any rational solution must be a divisor of the constant term 6 divided by a divisor of the leading coefficient 1. The candidates are therefore \( \pm 1, \pm 2, \pm 3, \pm 6 \), and testing starts with the simplest.

Step 2 — Test \( x = 1 \) using the factor theorem. Evaluate

\[
f(1) = 1 - 2 - 5 + 6 = 0
\]

Since the result is zero, \( x = 1 \) is a solution and \( x - 1 \) is a factor.

Step 3 — Divide out the factor with synthetic division, using \( r = 1 \) and coefficients \( 1, -2, -5, 6 \):

\[
\begin{array}{r|rrrr} 1 & 1 & -2 & -5 & 6 \\ & & 1 & -1 & -6 \\ \hline & 1 & -1 & -6 & 0 \end{array}
\]

The bottom row gives quotient coefficients \( 1, -1, -6 \) and remainder 0, so

\[
x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)
\]

Step 4 — Solve the reduced quadratic. The equation is now \( (x - 1)(x^2 - x - 6) = 0 \), and the quadratic factors as

\[
x^2 - x - 6 = (x - 3)(x + 2)
\]

so the full factorization is \( (x - 1)(x - 3)(x + 2) = 0 \).

Step 5 — Read off all solutions. Setting each factor to zero gives \( x = 1 \), \( x = 3 \), and \( x = -2 \). Checking \( f(3) = 27 - 18 - 15 + 6 = 0 \) and \( f(-2) = -8 - 8 + 10 + 6 = 0 \) confirms both remaining roots, so the solutions are

\[
x = 1, \quad x = 3, \quad x = -2
\]

The method applies to any polynomial equation with real coefficients once it is rearranged so that one side equals zero, and it works best when the polynomial has at least one rational solution. The rational root theorem supplies candidates only when the coefficients are integers, so fractional or decimal coefficients should first be cleared by multiplying through if possible. Each successful test requires the factor theorem's condition \( f(r) = 0 \), and each division requires a linear factor of the form \( x - r \) with leading coefficient 1; if a factor like \( 2x - 1 \) appears, the test uses \( r = \frac{1}{2} \) and the division needs long division or an adjustment. The process reduces the degree by one each time, so a cubic needs one successful test to reach a quadratic, a quartic needs up to two, and so on, until the remaining polynomial is quadratic or linear and can be solved directly. A candidate that gives a nonzero value is not a solution and is discarded, but its nonzero result is the remainder from the remainder theorem and can be checked against the division. The theorem finds only linear factors with real zeros, so a polynomial with no rational roots, such as \( x^3 - 2 \), cannot be solved this way and requires numerical methods or the cubic formula. Repeated roots are handled by testing the same value again after division, since a factor like \( (x - 2)^2 \) requires two successful tests at \( x = 2 \) to be fully removed.
[/llm-response]







[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
