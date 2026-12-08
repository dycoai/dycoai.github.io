+++
title = "Expanding a Quadratic Function into General Form"
description = ""
date = 2026-12-08T07:00:24+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction - DeepSeek"]
how to expand a quadratic function into general form with concise explanations in the first paragraph, two simple worked examples with step-by-step concise explanations in the following two paragraphs, with variables placed in the prose and longer mathematical expressions centered on individual lines, for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Expanding a quadratic function into general form means rewriting it as \( y = ax^2 + bx + c \), where \( a \), \( b \), and \( c \) are constants and \( a \neq 0 \). The most common starting point is vertex form \( y = a(x - h)^2 + k \) or factored form \( y = a(x - r)(x - s) \). The process uses two basic moves: multiply out the squared binomial or the two binomials, then distribute the constant \( a \) and combine like terms. "Like terms" are terms with the same power of \( x \), such as the \( x \) terms, which can be added together.

First worked example: expand \( y = 2(x - 3)^2 + 1 \). Start by squaring the binomial:

\[
(x - 3)^2 = x^2 - 6x + 9
\]

Then distribute the 2:

\[
2(x^2 - 6x + 9) = 2x^2 - 12x + 18
\]

Finally add the constant 1 and combine like terms:

\[
y = 2x^2 - 12x + 18 + 1 = 2x^2 - 12x + 19
\]

So the general form is \( y = 2x^2 - 12x + 19 \), with \( a = 2 \), \( b = -12 \), and \( c = 19 \).

Second worked example: expand \( y = 3(x - 2)(x + 4) \). Start by multiplying the two binomials using FOIL (First, Outer, Inner, Last):

\[
(x - 2)(x + 4) = x^2 + 4x - 2x - 8 = x^2 + 2x - 8
\]

Then distribute the 3:

\[
3(x^2 + 2x - 8) = 3x^2 + 6x - 24
\]

So the general form is \( y = 3x^2 + 6x - 24 \), with \( a = 3 \), \( b = 6 \), and \( c = -24 \).
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
two more worked examples with more detailed step-by-step explanations in sequential order
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Here are two more worked examples of expanding a quadratic function into general form \( y = ax^2 + bx + c \), with every step explained in order.

**Worked example 1: expand \( y = -2(x + 1)^2 + 5 \).**

Step 1 — Identify the structure. The expression is in vertex form, with \( a = -2 \), \( h = -1 \), and \( k = 5 \). The squared binomial is \( (x + 1)^2 \), so the first job is to multiply it out.

Step 2 — Write the binomial twice and multiply. Squaring means multiplying the binomial by itself:

\[
(x + 1)^2 = (x + 1)(x + 1)
\]

Step 3 — Apply FOIL. Multiply the First terms, the Outer terms, the Inner terms, and the Last terms:

\[
(x + 1)(x + 1) = x^2 + x + x + 1
\]

Step 4 — Combine like terms. The two middle \( x \) terms add to \( 2x \):

\[
x^2 + x + x + 1 = x^2 + 2x + 1
\]

Step 5 — Distribute the \( a \) value. Multiply each term inside the parentheses by \( -2 \), watching the signs carefully:

\[
-2(x^2 + 2x + 1) = -2x^2 - 4x - 2
\]

Step 6 — Add the constant \( k \). Bring down the \( +5 \) and combine it with the constant term:

\[
y = -2x^2 - 4x - 2 + 5
\]

Step 7 — Combine the constants. The numbers \( -2 \) and \( 5 \) add to \( 3 \):

\[
y = -2x^2 - 4x + 3
\]

The general form is \( y = -2x^2 - 4x + 3 \), with \( a = -2 \), \( b = -4 \), and \( c = 3 \). Because \( a \) is negative, the parabola opens downward.

**Worked example 2: expand \( y = \frac{1}{2}(x - 4)(x + 6) \).**

Step 1 — Identify the structure. This is factored form with \( a = \frac{1}{2} \) and the two factors \( (x - 4) \) and \( (x + 6) \). The first job is to multiply the two binomials together.

Step 2 — Apply FOIL to the binomials. Multiply First, Outer, Inner, and Last:

\[
(x - 4)(x + 6) = x^2 + 6x - 4x - 24
\]

Step 3 — Combine like terms. The middle terms \( 6x \) and \( -4x \) combine to \( 2x \):

\[
x^2 + 6x - 4x - 24 = x^2 + 2x - 24
\]

Step 4 — Distribute the \( a \) value. Multiply each term by \( \frac{1}{2} \), which is the same as dividing each term by 2:

\[
\frac{1}{2}(x^2 + 2x - 24) = \frac{1}{2}x^2 + x - 12
\]

Check the middle term: \( \frac{1}{2} \cdot 2x = x \), which is the same as \( 1x \). Check the constant: \( \frac{1}{2} \cdot (-24) = -12 \).

Step 5 — State the result. There is no separate constant to add, so the general form is already complete:

\[
y = \frac{1}{2}x^2 + x - 12
\]

The general form is \( y = \frac{1}{2}x^2 + x - 12 \), with \( a = \frac{1}{2} \), \( b = 1 \), and \( c = -12 \). Because \( a \) is positive but less than 1, the parabola opens upward and is wider than the basic parabola \( y = x^2 \).
[/llm-response]





[alert]
AI-generated responses may contain errors. Please review carefully.
[/alert]
