+++
title = "One-to-One Functions"
description = ""
date = 2026-12-12T14:23:07+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[task-instruction title="Task Instruction"]
Define one-to-one functions with concise explanations in the first paragraph. Present a simple example with concise explanations in the second paragraph, and explain the conditions under which they hold with concise explanations in the third paragraph. Place variables within the prose and center longer mathematical expressions on individual lines. Write for readers without much background in college algebra.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A one-to-one function is a function in which every output value comes from exactly one input value, so no two different inputs ever produce the same output. In other words, if \(f(a) = f(b)\) for two inputs \(a\) and \(b\), then it must be that \(a = b\); the function never repeats a \(y\)-value. Graphically, a one-to-one function passes the horizontal line test: any horizontal line drawn across the graph touches it at most once, which is what rules out two inputs sharing an output.

A simple example makes this concrete. Consider the linear function

\[
f(x) = 3x + 1
\]

To check whether it is one-to-one, suppose two inputs give the same output:

\[
3a + 1 = 3b + 1
\]

Subtracting 1 from both sides gives \(3a = 3b\), and dividing by 3 gives \(a = b\). Since equal outputs force equal inputs, the function is one-to-one, and its graph is a straight line that no horizontal line can hit twice. Now compare the quadratic

\[
g(x) = x^2
\]

Here \(g(2) = 4\) and \(g(-2) = 4\), so two different inputs share the same output, and the horizontal line \(y = 4\) crosses the graph twice. The function \(g\) is therefore not one-to-one, because the squaring wipes out the sign of the input and makes different inputs collapse to the same result.

These conditions hold under specific rules. The defining test is that \(f(a) = f(b)\) must always imply \(a = b\), which can be checked algebraically as above or graphically with the horizontal line test. A function must first be a genuine function—each input assigned exactly one output—before the one-to-one question even arises, since the property concerns whether outputs are shared, not whether inputs are ambiguous. For polynomials, an even-degree function such as \(x^2\) or \(x^4\) is never one-to-one on its entire domain, because it eventually turns around and revisits the same outputs, while an odd-degree function with a strictly increasing or strictly decreasing trend, such as \(x^3\) or a line with nonzero slope, is one-to-one on all real numbers. A function that fails the test on its full domain may still be one-to-one on a restricted domain, as \(g(x) = x^2\) is one-to-one when \(x\) is limited to nonnegative values, which is the idea behind restricting a domain before finding an inverse. Finally, being one-to-one is exactly the condition that guarantees an inverse function exists, since only then can each output be traced back to a single input.
[/llm-response]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
