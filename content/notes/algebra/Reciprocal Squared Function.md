+++
title = "Reciprocal Squared Function"
description = ""
date = 2026-12-13T09:50:40-08:00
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







[learning-task title="Learning Task"]
Define the reciprocal squared function, illustrate with a simple example, and state the conditions under which it is defined.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A reciprocal squared function is a function of the form

\[
f(x) = \frac{1}{x^2}
\]

which takes an input, squares it, and then divides 1 by that square. Because squaring makes every nonzero input positive, the output is always positive, so the graph lies entirely above the horizontal axis and is symmetric about the vertical axis. The function is undefined at \(x = 0\), where the denominator is zero, and near that point the outputs grow without bound, producing a vertical asymptote; for large inputs the outputs shrink toward zero, producing a horizontal asymptote along the \(x\)-axis. The graph has two branches, one on each side of the vertical asymptote, both rising toward it and both flattening toward zero at the far ends.

A simple example makes this concrete. Evaluate the function at a few inputs. At \(x = 2\):

\[
f(2) = \frac{1}{2^2} = \frac{1}{4}
\]

At \(x = -2\):

\[
f(-2) = \frac{1}{(-2)^2} = \frac{1}{4}
\]

so positive and negative inputs of the same size give the same output, confirming the symmetry about the vertical axis. At \(x = \frac{1}{2}\):

\[
f\!\left(\tfrac{1}{2}\right) = \frac{1}{\left(\tfrac{1}{2}\right)^2} = \frac{1}{\tfrac{1}{4}} = 4
\]

which shows that inputs close to zero produce large outputs. At \(x = 10\):

\[
f(10) = \frac{1}{100} = 0.01
\]

which shows that large inputs produce outputs close to zero. In each case the variable \(x\) is the input, and the output is the reciprocal of its square.

These functions hold under clear conditions. The input \(x\) may be any real number except zero, since \(x = 0\) makes the denominator zero and the function undefined; this excluded value is the location of the vertical asymptote. The output is always positive, so the range is all positive real numbers, and the function is never zero, though it approaches zero for large inputs. The function is even, satisfying

\[
f(-x) = f(x)
\]

which is why the graph mirrors across the vertical axis, and it is not one-to-one on its full domain, since \(f(2)\) and \(f(-2)\) agree—so an inverse exists only after restricting the domain to one side of the asymptote. The function is continuous on each branch but has a break at \(x = 0\) that no single value can repair, and its graph approaches the horizontal asymptote \(y = 0\) without ever touching it. Finally, transformations such as \(f(x) = \frac{a}{(x - h)^2} + k\) shift the asymptotes to \(x = h\) and \(y = k\) and stretch or flip the branches, with a negative \(a\) reflecting the graph below the horizontal asymptote while preserving the undefined point at \(x = h\).
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
