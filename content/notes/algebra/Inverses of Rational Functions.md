+++
title = "Inverses of Rational Functions"
description = ""
date = 2026-12-12T14:49:11+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "task"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction"]
Explain what it means to find inverses of rational functions with concise explanations in the first paragraph. Present a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and explain the conditions under which this applies in the final paragraph. Place individual mathematical variables within the prose and center longer mathematical expressions or calculation steps on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Finding the inverse of a rational function means finding a new function that undoes the original one, so that applying the original and then its inverse returns the starting input. For a rational function—one polynomial divided by another—the process is to write \(y = f(x)\), swap the roles of \(x\) and \(y\), and then solve the resulting equation for \(y\) in terms of \(x\); the result is \(f^{-1}(x)\). Because rational functions often fail to be one-to-one across their whole domain, the inverse may exist only after restricting the domain, and the algebra frequently produces another rational function rather than a polynomial.

A worked example makes this concrete. Find the inverse of

\[
f(x) = \frac{2x + 3}{x - 1}
\]

Walk through the steps in order. First, replace \(f(x)\) with \(y\) to work with an equation:

\[
y = \frac{2x + 3}{x - 1}
\]

Second, swap \(x\) and \(y\), since the inverse reverses the input-output pairing:

\[
x = \frac{2y + 3}{y - 1}
\]

Third, clear the denominator by multiplying both sides by \(y - 1\):

\[
x(y - 1) = 2y + 3
\]

Fourth, distribute the \(x\) on the left side:

\[
xy - x = 2y + 3
\]

Fifth, gather all terms containing \(y\) on one side by subtracting \(2y\) from both sides and adding \(x\) to both sides:

\[
xy - 2y = x + 3
\]

Sixth, factor out \(y\) on the left side:

\[
y(x - 2) = x + 3
\]

Seventh, divide both sides by \(x - 2\) to isolate \(y\):

\[
y = \frac{x + 3}{x - 2}
\]

Eighth, replace \(y\) with \(f^{-1}(x)\) to state the inverse:

\[
f^{-1}(x) = \frac{x + 3}{x - 2}
\]

Ninth, check the result by composing the two functions. Applying \(f\) and then \(f^{-1}\) should return \(x\):

\[
f^{-1}(f(x)) = \frac{\frac{2x + 3}{x - 1} + 3}{\frac{2x + 3}{x - 1} - 2}
\]

Multiplying top and bottom by \(x - 1\) gives

\[
\frac{(2x + 3) + 3(x - 1)}{(2x + 3) - 2(x - 1)} = \frac{2x + 3 + 3x - 3}{2x + 3 - 2x + 2} = \frac{5x}{5} = x
\]

which confirms the inverse is correct.

This method applies under specific conditions. The original function must be one-to-one on the domain considered, since otherwise an output could trace back to more than one input and the inverse would not be a function; for rational functions this often requires restricting the domain to one side of a vertical asymptote or one branch of the graph. The denominator must not be zero at any input in the domain, and after solving, the inverse's own denominator must not be zero either, so the excluded values of both functions should be identified—here \(x = 1\) is excluded from \(f\)'s domain and \(x = 2\) from \(f^{-1}\)'s. The algebra assumes the equation can be solved for \(y\), which requires that the terms containing \(y\) can be collected and factored, as they were in the fifth and sixth steps; if the original function is not rational or the equation becomes unsolvable in closed form, this approach stalls. Finally, the domain and range swap between the function and its inverse, so the horizontal asymptote of one becomes relevant to the other, and the check by composition is the reliable confirmation that the domain restrictions have been handled correctly.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
