+++
title = "One-Sided Arrow Notation"
description = ""
date = 2026-12-12T12:43:30+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "notation"
subjects = ["mathematical-notation"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction"]
Define one-sided arrow notation with concise explanations in the first paragraph. Present multiple typical examples with concise explanations in the following paragraphs, and explain the conditions under which the notation applies in the last paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
One-sided arrow notation is a shorthand way of describing how a function behaves as the input approaches a particular value from only one direction, either from below (the left) or from above (the right). Instead of saying "as \(x\) gets closer and closer to \(c\) from values smaller than \(c\)," you write \(x \to c^-\), where the minus sign means approaching from the left; similarly, \(x \to c^+\) means approaching from the right. The notation pairs naturally with limit and value statements, such as \(f(x) \to L\) as \(x \to c^-\), which says the output settles toward \(L\) when the input creeps up on \(c\) from below. The superscript is a direction label, not an exponent and not a negative number.

**Example 1: A jump in the graph.** Consider a function that equals \(2\) for all \(x < 1\) and equals \(5\) for all \(x \ge 1\). As \(x\) approaches \(1\) from the left, the output stays at \(2\), so

\[
f(x) \to 2 \ \text{as} \ x \to 1^-
\]

As \(x\) approaches \(1\) from the right, the output stays at \(5\), so

\[
f(x) \to 5 \ \text{as} \ x \to 1^+
\]

Here \(x\) is the input variable, \(1\) is the point being approached, and the two different one-sided results reveal that the function jumps at \(x = 1\).

**Example 2: A vertical asymptote from one side.** Consider \(f(x) = \frac{1}{x}\) near \(x = 0\). Approaching from the left, the inputs are small negatives, so the outputs are large negatives:

\[
f(x) \to -\infty \ \text{as} \ x \to 0^-
\]

Approaching from the right, the inputs are small positives, so the outputs are large positives:

\[
f(x) \to +\infty \ \text{as} \ x \to 0^+
\]

The variable \(x\) never equals \(0\) here, since the function is undefined there, but the one-sided notation still describes the trend as \(x\) closes in on \(0\).

**Example 3: A square-root function at its endpoint.** Consider \(f(x) = \sqrt{x}\) near \(x = 0\). The function only accepts nonnegative inputs, so only the right-hand approach is meaningful:

\[
f(x) \to 0 \ \text{as} \ x \to 0^+
\]

Writing \(x \to 0^-\) would be meaningless here, because there are no inputs just below \(0\) in the function's domain. The variable \(x\) is restricted to values where the expression is defined.

**Example 4: A hole in the graph.** Consider \(f(x) = \frac{x^2 - 4}{x - 2}\) near \(x = 2\). Factoring the top gives \((x - 2)(x + 2)\), so for \(x \neq 2\) the function equals \(x + 2\). From either side the output approaches \(4\):

\[
f(x) \to 4 \ \text{as} \ x \to 2^- \quad \text{and} \quad f(x) \to 4 \ \text{as} \ x \to 2^+
\]

The one-sided results agree, which signals that the two-sided limit exists even though the function itself is undefined at \(x = 2\), leaving a hole. The variable \(x\) approaches \(2\) without ever equaling it.

**Example 5: One-sided notation with an inequality.** Consider a function defined piecewise with \(f(x) = 3x\) for \(x < 2\) and \(f(x) = x + 4\) for \(x > 2\). As \(x\) approaches \(2\) from the left, the first rule applies and the output approaches \(6\):

\[
f(x) \to 6 \ \text{as} \ x \to 2^-
\]

As \(x\) approaches \(2\) from the right, the second rule applies and the output also approaches \(6\):

\[
f(x) \to 6 \ \text{as} \ x \to 2^+
\]

Because both one-sided results match, the two-sided limit is \(6\), even though which formula applies depends on the direction of approach. Here \(x\) is the input, \(2\) is the boundary between the two rules, and the direction label determines which piece of the definition to use.

One-sided arrow notation applies whenever a function's behavior near a point can differ depending on direction, which includes jump discontinuities, vertical asymptotes, endpoints of a domain, and piecewise definitions. It requires a point \(c\) that the variable \(x\) can approach from at least one side within the function's domain; if the function is undefined on one side—as with \(\sqrt{x}\) below zero—only the meaningful direction is written. The notation describes a trend, not an arrival, so \(x\) never actually equals \(c\), and the function need not be defined at \(c\) for the one-sided statement to make sense. The superscript must be read as a direction marker rather than an exponent or a negative sign, and the two one-sided results together determine whether the ordinary two-sided limit exists: they must agree for it to exist, and disagreement means the two-sided limit does not exist even though each one-sided trend is perfectly well defined.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
