+++
title = "Reconstruction of Polynomial Functions"
description = ""
date = 2026-12-12T11:54:10+08:00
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
Explain what it means to reconstruct a polynomial function from graph features or prescribed zeros and a point with concise explanations in the first paragraph. Present a worked example with concise explanations for each calculation step in sequential order in the subsequent paragraphs, and explain the conditions under which this applies in the final paragraph. Place individual mathematical variables within the prose and center longer mathematical expressions or calculation steps on separate lines. Write for readers without much background in college mathematics.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Reconstructing a polynomial function from graph features or prescribed zeros and a point means working backward from information about where the graph crosses the horizontal axis and one known location on the graph to build the polynomial's equation. If the zeros are known, each one corresponds to a factor of the form \(x - r\), and the multiplicity of each zero tells you how many times that factor repeats; an unknown constant multiplier \(a\) is then determined by substituting the known point. The result is a polynomial whose graph passes through the given zeros and the given point, matching the prescribed features.

A worked example makes this concrete. Suppose a polynomial has zeros at \(x = -1\), \(x = 2\), and \(x = 3\), with the zero at \(x = 2\) having multiplicity 2 (so the graph touches the axis there rather than crossing), and suppose the graph passes through the point \((0, 12)\). Start by writing each zero as a factor, repeating the factor for the zero of multiplicity 2:

\[
f(x) = a(x + 1)(x - 2)^2(x - 3)
\]

Now walk through the steps in order. First, translate each zero \(r\) into the factor \(x - r\), noting that the zero \(x = -1\) gives \(x + 1\), the zero \(x = 2\) with multiplicity 2 gives \((x - 2)^2\), and the zero \(x = 3\) gives \(x - 3\):

\[
x = -1 \rightarrow (x + 1), \quad x = 2 \rightarrow (x - 2)^2, \quad x = 3 \rightarrow (x - 3)
\]

Second, include the unknown leading constant \(a\), since infinitely many polynomials share the same zeros but differ by a vertical stretch:

\[
f(x) = a(x + 1)(x - 2)^2(x - 3)
\]

Third, use the known point \((0, 12)\) by substituting \(x = 0\) and setting the result equal to 12:

\[
12 = a(0 + 1)(0 - 2)^2(0 - 3)
\]

Fourth, evaluate the factors on the right side:

\[
12 = a(1)(4)(-3)
\]

Fifth, multiply the numbers:

\[
12 = -12a
\]

Sixth, solve for \(a\) by dividing both sides by \(-12\):

\[
a = -1
\]

Seventh, substitute \(a = -1\) back into the factored form to write the final polynomial:

\[
f(x) = -(x + 1)(x - 2)^2(x - 3)
\]

This polynomial has the required zeros with the correct multiplicities and passes through \((0, 12)\), so it matches every prescribed feature.

This method applies under specific conditions. The zeros must be known, along with their multiplicities, since a zero of even multiplicity makes the graph touch the axis and a zero of odd multiplicity makes it cross; if the multiplicities are not given, they must be inferred from the graph's behavior at each intercept. Exactly one additional point is needed to determine the constant \(a\), and that point must not itself be a zero, since substituting a zero would give \(0 = 0\) and leave \(a\) undetermined. The degree of the polynomial is fixed by the total of the multiplicities, so the number of factors must match the stated degree; if the graph shows additional turning points beyond those explained by the known zeros, further factors may be required. The method assumes the polynomial has only the stated zeros and no others, and it produces a unique answer only when the multiplicities and one non-zero point are both specified. Finally, if the graph's end behavior is given, it can confirm the sign of \(a\), since a positive \(a\) makes both ends rise for even degree and a negative \(a\) makes them fall.
[/llm-response]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
