+++
title = "The Factor Theorem"
description = ""
date = 2026-12-10T09:19:04+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "theorem"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++

[learning-note title="Prompt Construction Guide"]
- Do not expect AI to give you the best possible answer in a single run. Always keep in mind that LLMs are probabilistic and context-aware. When you are not satisfied with a particular response from an LLM, you can regenerate the answer or start a new chat. 

- You can also use multiple LLMs to compare and integrate the most essential information relevant to your question. Then, refine your task instructions to make them more self-explanatory, contextually informative, and precise.
[/learning-note]


[task-instruction title="Task Instruction"]
definition of the factor theorem with concise explanations in the first paragraph, 5 examples with concise variable explanations in the subsequent paragraphs, and the conditions for this to apply in the final paragraph. Make sure that individual variables are placed within the prose, while longer mathematical expressions are centered on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The Factor Theorem states that a polynomial \(f(x)\) has a factor \(x - c\) exactly when \(f(c) = 0\), meaning the value of the polynomial at \(c\) is zero. In other words, if substituting \(c\) into the polynomial gives zero, then \(x - c\) divides the polynomial evenly with no remainder, and conversely if \(x - c\) is a factor then \(f(c)\) must equal zero. This makes the theorem a practical test: instead of dividing to check whether something is a factor, you simply evaluate the polynomial at the candidate value.

**Example 1: Confirming a factor.** Show that \(x - 2\) is a factor of \(f(x) = x^3 - 5x^2 + 8x - 4\). Evaluate at \(c = 2\):

\[
f(2) = 8 - 20 + 16 - 4 = 0
\]

Since \(f(2) = 0\), the theorem guarantees that \(x - 2\) is a factor. Here \(x\) is the variable of the polynomial and \(c = 2\) is the candidate root being tested.

**Example 2: Rejecting a candidate factor.** Test whether \(x - 1\) is a factor of \(f(x) = x^3 - 4x + 3\). Evaluate at \(c = 1\):

\[
f(1) = 1 - 4 + 3 = 0
\]

So \(x - 1\) is a factor. Testing a different candidate, \(x - 2\), gives

\[
f(2) = 8 - 8 + 3 = 3
\]

Since \(f(2) \neq 0\), \(x - 2\) is not a factor. The value \(c\) is the number being substituted, and a nonzero result rules the factor out.

**Example 3: A negative candidate.** Show that \(x + 3\) is a factor of \(f(x) = x^3 + 2x^2 - 5x - 6\). Since the factor is \(x - (-3)\), use \(c = -3\):

\[
f(-3) = -27 + 18 + 15 - 6 = 0
\]

Because \(f(-3) = 0\), the factor \(x + 3\) divides the polynomial evenly.

**Example 4: A fractional candidate.** Determine whether \(2x - 1\) is a factor of \(f(x) = 2x^3 + 3x^2 - 8x + 3\). Rewrite \(2x - 1\) as \(2\left(x - \tfrac{1}{2}\right)\), so the candidate is \(c = \tfrac{1}{2}\). Then

\[
f\!\left(\tfrac{1}{2}\right) = 2\left(\tfrac{1}{8}\right) + 3\left(\tfrac{1}{4}\right) - 8\left(\tfrac{1}{2}\right) + 3 = \tfrac{1}{4} + \tfrac{3}{4} - 4 + 3 = 0
\]

Since the value is zero, \(x - \tfrac{1}{2}\) is a factor, and therefore so is \(2x - 1\). Here \(c = \tfrac{1}{2}\) is the root associated with the linear factor.

**Example 5: A repeated factor.** Show that \(x - 1\) is a factor of \(f(x) = x^3 - 3x^2 + 3x - 1\), and check whether it appears more than once. First evaluate at \(c = 1\):

\[
f(1) = 1 - 3 + 3 - 1 = 0
\]

So \(x - 1\) is a factor. Dividing gives \((x - 1)^2(x - 1)\), confirming the factor repeats three times. The variable \(x\) is the polynomial's input, and \(c = 1\) is the root whose multiplicity we are checking.

The Factor Theorem applies whenever the polynomial \(f(x)\) is a genuine polynomial with real or complex coefficients and the candidate factor has the linear form \(x - c\), that is, a variable term with coefficient \(1\). If the factor is \(ax - b\) with \(a \neq 1\), rewrite it as \(a\left(x - \tfrac{b}{a}\right)\) and test the value \(c = \tfrac{b}{a}\); a zero result confirms that \(x - \tfrac{b}{a}\), and hence \(ax - b\), is a factor. The theorem tells you only whether a given linear expression is a factor, not what the remaining quotient is, so after confirming a factor you still need division to find the rest. It also requires the polynomial to be written in standard form with all powers accounted for, using \(0\) for any missing terms, and it does not by itself find candidate values of \(c\)—those typically come from the rational root test or from inspection.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
