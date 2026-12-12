+++
title = "Inverse Functions"
description = ""
date = 2026-12-12T14:27:30+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction"]
Define inverse functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
An inverse function is a function that undoes the work of another function, sending each output back to the input that produced it. If a function \(f\) takes an input \(x\) to an output \(y\), then its inverse, written \(f^{-1}\), takes that \(y\) back to \(x\), so the two functions cancel each other when applied in sequence. Formally, \(f^{-1}\) reverses the pairing of \(f\): every point \((x, y)\) on the graph of \(f\) corresponds to a point \((y, x)\) on the graph of \(f^{-1}\), which is why the two graphs mirror each other across the line \(y = x\).

A simple example makes this concrete. Consider the linear function

\[
f(x) = 3x + 1
\]

To find its inverse, start by writing \(y = 3x + 1\) and solve for \(x\) in terms of \(y\). Subtract 1 from both sides:

\[
y - 1 = 3x
\]

Then divide by 3:

\[
x = \frac{y - 1}{3}
\]

Swapping the variable names so the inverse is written as a function of \(x\) gives

\[
f^{-1}(x) = \frac{x - 1}{3}
\]

The cancellation can be checked directly. Applying \(f\) and then \(f^{-1}\) returns the original input:

\[
f^{-1}(f(x)) = \frac{(3x + 1) - 1}{3} = \frac{3x}{3} = x
\]

and applying them in the other order does the same:

\[
f(f^{-1}(x)) = 3\left(\frac{x - 1}{3}\right) + 1 = (x - 1) + 1 = x
\]

Both compositions return \(x\), which confirms the two functions are genuine inverses.

These inverses hold under specific conditions. The original function must be one-to-one, meaning no two different inputs produce the same output, because otherwise an output could not be traced back to a single input and the inverse would not be a function. Graphically this means the original graph must pass the horizontal line test, and the inverse graph then passes the vertical line test automatically. The domain and range swap between a function and its inverse: the domain of \(f\) becomes the range of \(f^{-1}\), and the range of \(f\) becomes the domain of \(f^{-1}\), so any restriction on one becomes a restriction on the other. A function that fails the test on its full domain may still have an inverse on a restricted domain, as with \(f(x) = x^2\) limited to nonnegative inputs, where the inverse is the square root. Finally, the notation \(f^{-1}\) means the inverse function and is not the same as the reciprocal \(\frac{1}{f(x)}\), a distinction worth keeping clear when working with these expressions.
[/llm-response]



[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
