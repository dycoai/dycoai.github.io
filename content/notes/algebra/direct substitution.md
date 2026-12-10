+++
title = "Direct Substitution"
description = ""
date = 2026-12-10T13:08:35+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++









[task-instruction title="Task Instruction"]
definition of direct substitution with concise explanations in the first paragraph, 5 examples with concise variable explanations in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual variables are placed within the prose, while longer mathematical expressions are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]




[llm-response title="LLM Response - DeepSeek"]
Direct substitution means evaluating a polynomial or expression by replacing every occurrence of the variable with a specific number and then computing the result using ordinary arithmetic. In other words, if you want to know the value of \(f(x)\) at \(x = c\), you simply put \(c\) wherever \(x\) appears and work out the sum. This is the most straightforward way to evaluate a polynomial, and it serves as the natural check against shortcut methods like the Remainder Theorem or synthetic division.

**Example 1: A quadratic at a positive value.** Evaluate \(f(x) = x^2 - 3x + 5\) at \(x = 4\). Substitute \(4\) for every \(x\):

\[
f(4) = 16 - 12 + 5 = 9
\]

Here \(x\) is the variable and \(4\) is the value being substituted; the result \(9\) is the value of the polynomial there.

**Example 2: A cubic at a negative value.** Evaluate \(f(x) = 2x^3 + x^2 - 7x + 4\) at \(x = -2\). Substitute \(-2\) carefully, remembering that a negative number cubed stays negative:

\[
f(-2) = 2(-8) + 4 + 14 + 4 = -16 + 22 = 6
\]

The variable \(x\) takes the value \(-2\), and the signs of each power must be tracked to avoid errors.

**Example 3: A polynomial with a fractional value.** Evaluate \(f(x) = 4x^2 - 8x + 3\) at \(x = \tfrac{1}{2}\). Substitute the fraction:

\[
f\!\left(\tfrac{1}{2}\right) = 4\left(\tfrac{1}{4}\right) - 8\left(\tfrac{1}{2}\right) + 3 = 1 - 4 + 3 = 0
\]

Here \(x = \tfrac{1}{2}\) gives a value of \(0\), which tells us that \(x - \tfrac{1}{2}\) is a factor of the polynomial.

**Example 4: A quartic with a missing term.** Evaluate \(f(x) = x^4 - 3x^3 + 2x - 5\) at \(x = -1\). There is no \(x^2\) term, but direct substitution does not require it to be written—just substitute into the terms that exist:

\[
f(-1) = 1 + 3 - 2 - 5 = -3
\]

The variable \(x\) is replaced by \(-1\), and the missing \(x^2\) term simply contributes nothing.

**Example 5: A polynomial at zero.** Evaluate \(f(x) = 3x^3 - 2x^2 + 5x - 7\) at \(x = 0\). Every term containing \(x\) vanishes, leaving only the constant:

\[
f(0) = 0 - 0 + 0 - 7 = -7
\]

Substituting \(x = 0\) always returns the constant term \(d\), which is why the \(y\)-intercept of a polynomial graph is so easy to read off.

Direct substitution applies to any polynomial or algebraic expression, for any real or complex value of the variable, and requires no special conditions beyond careful arithmetic—especially with negative numbers and fractions. It is the most general evaluation method, since it does not depend on the divisor being linear or on the polynomial being arranged in any particular order, though writing the polynomial in standard form helps avoid missed terms. Its main limitation is practical rather than theoretical: for high-degree polynomials the computation involves many powers and products, so errors creep in easily, and shortcut methods like synthetic division are often preferred for that reason. Direct substitution remains the standard way to verify a result obtained by those shortcuts.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
