+++
title = "Chain Rule"
description = ""
date = 2026-12-31T08:16:20-08:00
draft = false
# Empty author fields inherit the site defaults.
# A nonempty author uses its own author_url (empty means no link).
author = ""
author_url = ""
# For multiple authors, replace [] with [{ name = "Name", url = "" }, ...].
authors = []
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "formula"
subjects = ["calculus","mathematical-analysis","machine-learning","neural-network","large-language-models"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand the chain rule as a method for differentiating composite functions of the form \\(y=f(g(x))\\), where \\(f\\) is the outer function, \\(g\\) is the inner function, and \\(x\\) is the independent variable. Learn how to introduce an intermediate variable \\(u=g(x)\\), calculate the derivatives \\(dy/du\\) and \\(du/dx\\), and combine them using the chain rule \\(dy/dx=(dy/du)(du/dx)\\). Use worked examples involving power and trigonometric functions to practice identifying inner and outer functions, applying the chain rule, and simplifying the resulting derivatives.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The **chain rule** is a fundamental rule of differentiation used to find the derivative of a composite function. If \(y=f(g(x))\), where \(f\) and \(g\) are differentiable functions, then the chain rule states that

\[
\frac{dy}{dx}=f'(g(x))\,g'(x)
\]

In other words, the derivative of a composite function is obtained by differentiating the outer function with respect to the inner function and then multiplying the result by the derivative of the inner function with respect to \(x\). Equivalently, if \(y=f(u)\) and \(u=g(x)\), then

\[
\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}.
\]

**Example 1: Differentiating a composite power function**

Consider the function

\[
y=(3x^2+2)^4.
\]

First, identify the inner function \(u=3x^2+2\) and the outer function \(y=u^4\).

Next, differentiate the outer function with respect to \(u\) using the power rule:

\[
\frac{dy}{du}=4u^3.
\]

Then, differentiate the inner function with respect to \(x\):

\[
\frac{du}{dx}=6x.
\]

Finally, apply the chain rule, substitute the original expression for \(u\), and simplify:

\[
\begin{aligned}
\frac{dy}{dx} &=\frac{dy}{du}\cdot\frac{du}{dx}\\
&=4(3x^2+2)^3\cdot6x\\
&=24x(3x^2+2)^3.
\end{aligned}
\]

**Example 2: Differentiating a composite trigonometric function**

Consider the function

\[
y=\sin(5x^2-x).
\]

First, identify the inner function \(u=5x^2-x\) and the outer function \(y=\sin u\).

Next, differentiate the outer function with respect to \(u\):

\[
\frac{dy}{du}=\cos u.
\]

Then, differentiate the inner function with respect to \(x\):

\[
\frac{du}{dx}=10x-1.
\]

Finally, apply the chain rule and substitute the original expression for \(u\):

\[
\begin{aligned}
\frac{dy}{dx} &=\frac{dy}{du}\cdot\frac{du}{dx}\\
&=\cos(5x^2-x)(10x-1)\\
&=(10x-1)\cos(5x^2-x).
\end{aligned}
\]

Both examples demonstrate the essential principle of the chain rule: differentiate the outer function while leaving the inner function unchanged, and then multiply by the derivative of the inner function.
[/detailed-explanation]














[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
