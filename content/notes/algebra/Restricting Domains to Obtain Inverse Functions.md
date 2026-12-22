+++
title = "Restricting Domains to Obtain Inverse Functions"
description = ""
date = 2026-12-14T07:40:32-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "operation"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Explain how to restrict a function's domain so it has an inverse, then work through two concrete examples step by step for readers with limited college algebra background.
[/learning-task]





[detailed-explanation title="Detailed Explanation"]
Restricting the domain of a function to obtain an inverse means choosing a smaller set of inputs on which the function is one-to-one, so that each output can be traced back to exactly one input and an inverse function can be defined. The procedure is to identify where the original function fails the horizontal line test, split the domain at the turning point or point of symmetry, keep only one side—usually the side that includes the vertex or the nonnegative inputs—and then find the inverse on that restricted domain by writing \(y = f(x)\), solving for \(x\) in terms of \(y\), and swapping the variable names. The restricted domain of the original function becomes the range of the inverse, and the range of the restricted function becomes the domain of the inverse, so the two functions trade domains and ranges.

**Example 1: Restricting a quadratic.** Consider

\[
f(x) = x^2
\]

which is not one-to-one on all real numbers, since \(f(2) = 4\) and \(f(-2) = 4\). Restrict the domain to \(x \ge 0\), where the graph is the right half of the parabola and passes the horizontal line test. Now find the inverse on this restricted domain. First, write \(y = x^2\) with the restriction in mind:

\[
y = x^2, \quad x \ge 0
\]

Second, solve for \(x\) by taking the square root of both sides, choosing the nonnegative root because \(x \ge 0\):

\[
x = \sqrt{y}
\]

Third, swap the variable names to write the inverse as a function of \(x\):

\[
f^{-1}(x) = \sqrt{x}
\]

The domain of \(f^{-1}\) is \(x \ge 0\), which is the range of the restricted \(f\), and the range of \(f^{-1}\) is \(y \ge 0\), which is the restricted domain of \(f\). Checking the composition confirms the pair:

\[
f^{-1}(f(x)) = \sqrt{x^2} = x \quad \text{for } x \ge 0
\]

and

\[
f(f^{-1}(x)) = (\sqrt{x})^2 = x \quad \text{for } x \ge 0
\]

Both return the original input on the restricted domain, so the inverse is valid there.

**Example 2: Restricting a quadratic in vertex form.** Consider

\[
g(x) = (x - 3)^2 + 1
\]

which is a parabola with vertex \((3, 1)\) and is not one-to-one on all real numbers, since inputs on either side of \(3\) give the same output. Restrict the domain to \(x \ge 3\), the right half of the parabola, where the function is increasing and one-to-one. Now find the inverse. First, write the equation with the restriction noted:

\[
y = (x - 3)^2 + 1, \quad x \ge 3
\]

Second, isolate the squared term by subtracting \(1\) from both sides:

\[
y - 1 = (x - 3)^2
\]

Third, take the square root of both sides, choosing the nonnegative root because \(x \ge 3\) means \(x - 3 \ge 0\):

\[
\sqrt{y - 1} = x - 3
\]

Fourth, add \(3\) to both sides to solve for \(x\):

\[
x = \sqrt{y - 1} + 3
\]

Fifth, swap the variable names to write the inverse:

\[
g^{-1}(x) = \sqrt{x - 1} + 3
\]

The domain of \(g^{-1}\) is \(x \ge 1\), which is the range of the restricted \(g\), and the range of \(g^{-1}\) is \(y \ge 3\), which is the restricted domain of \(g\). Checking the composition:

\[
g^{-1}(g(x)) = \sqrt{(x - 3)^2 + 1 - 1} + 3 = \sqrt{(x - 3)^2} + 3 = (x - 3) + 3 = x \quad \text{for } x \ge 3
\]

and

\[
g(g^{-1}(x)) = \left(\sqrt{x - 1} + 3 - 3\right)^2 + 1 = (x - 1) + 1 = x \quad \text{for } x \ge 1
\]

Both compositions return the original input on the appropriate domains, confirming the inverse is correct.

Restricting the domain applies whenever the original function is not one-to-one on its full domain but becomes one-to-one on a smaller piece, which is typical for even-degree polynomials, absolute values, and other functions with turning points. The restriction must be chosen so the function is strictly increasing or strictly decreasing on the kept interval, and the split is usually made at the vertex or point of symmetry so that the piece includes the turning point. The restricted domain becomes the range of the inverse, and the range of the restricted function becomes the domain of the inverse, so the square root in the inverse carries the restriction along with it. When solving for \(x\), the sign of the root must be chosen to match the restriction—nonnegative for a right-half restriction, nonpositive for a left-half restriction—since choosing the wrong sign produces the inverse of the other branch. Finally, the inverse should always be checked by composition on the restricted domains, because the algebra alone can produce a formula that is valid only on part of the intended interval.
[/detailed-explanation]





[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
