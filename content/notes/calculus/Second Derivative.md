+++
title = "Second Derivative"
description = ""
date = 2026-12-31T07:44:05+08:00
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
variation = "definition"
subjects = ["calculus","mathematical-analysis","linear-algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand the second derivative \\(f''(x)=\frac{d^2f}{dx^2}\\) as the derivative of the first derivative \\(f'(x)\\), describing how the slope of a function \\(f(x)\\) changes with respect to the independent variable \\(x\\). Learn how to calculate second derivatives by differentiating a function twice and interpret their signs, with \\(f''(x)>0\\) indicating upward concavity and \\(f''(x)<0\\) indicating downward concavity on an interval. Use worked examples involving polynomial and radical functions to practice calculating second derivatives, determining intervals of concavity, and identifying inflection points by checking for changes in concavity. Recognize the second derivative's practical meaning as the rate of change of the first derivative, such as acceleration being the rate of change of velocity.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The second derivative of a function is the derivative of its first derivative, written in the conventional notation

\[
f''(x) = \frac{d}{dx}\left(\frac{df}{dx}\right) = \frac{d^2f}{dx^2}
\]

where \(f'\) is the first derivative and \(f''\) is obtained by differentiating \(f'\) once more with respect to \(x\). The second derivative measures how the first derivative is changing, so it describes the curvature of the graph: where \(f''(x) > 0\) the graph is concave up (bending upward, like a cup), where \(f''(x) < 0\) the graph is concave down (bending downward, like a cap), and where concavity changes there is an inflection point. It also appears in applications as acceleration, the rate of change of velocity.

**Example 1: The second derivative of a cubic polynomial.**

Find and interpret the second derivative of

\[
f(x) = x^3 - 6x^2 + 5x - 2
\]

First, differentiate term by term to find the first derivative using the power rule:

\[
f'(x) = 3x^2 - 12x + 5
\]

Second, differentiate the first derivative term by term to find the second derivative:

\[
f''(x) = 6x - 12
\]

Third, determine where the second derivative is zero:

\[
6x - 12 = 0 \ \Rightarrow \ x = 2
\]

Fourth, determine the sign of \(f''\) on either side of \(x = 2\). For \(x < 2\), say \(x = 0\):

\[
f''(0) = 6(0) - 12 = -12 < 0
\]

so the graph is concave down on \((-\infty, 2)\). For \(x > 2\), say \(x = 3\):

\[
f''(3) = 6(3) - 12 = 6 > 0
\]

so the graph is concave up on \((2, \infty)\). Fifth, because \(f''\) changes sign at \(x = 2\), the point \((2, f(2))\) is an inflection point, where the concavity switches from downward to upward. Computing the height confirms it:

\[
f(2) = 8 - 24 + 10 - 2 = -8
\]

so the inflection point is \((2, -8)\).

**Example 2: The second derivative of a function with a radical.**

Find and interpret the second derivative of

\[
g(x) = \sqrt{x}
\]

for \(x > 0\). First, rewrite the radical as a power so the power rule applies:

\[
g(x) = x^{1/2}
\]

Second, differentiate to find the first derivative:

\[
g'(x) = \frac{1}{2}x^{-1/2} = \frac{1}{2\sqrt{x}}
\]

Third, differentiate the first derivative to find the second derivative:

\[
g''(x) = \frac{1}{2} \cdot \left(-\frac{1}{2}\right) x^{-3/2} = -\frac{1}{4}x^{-3/2}
\]

Fourth, rewrite the result in radical form:

\[
g''(x) = -\frac{1}{4x^{3/2}} = -\frac{1}{4\sqrt{x^3}}
\]

Fifth, interpret the sign. For every \(x > 0\), the denominator \(4\sqrt{x^3}\) is positive, so

\[
g''(x) < 0 \quad \text{for all } x > 0
\]

which means the graph of \(g(x) = \sqrt{x}\) is concave down everywhere on its domain. Sixth, evaluate at a point to see the magnitude, say \(x = 4\):

\[
g''(4) = -\frac{1}{4(4)^{3/2}} = -\frac{1}{4 \cdot 8} = -\frac{1}{32}
\]

The negative value confirms that the graph is concave down. The magnitude of the second derivative becomes smaller as \(x\) increases, indicating that the slope changes more slowly. As \(x\) approaches \(0\) from the right, the second derivative becomes increasingly negative, and its magnitude grows without bound.

These examples show how second derivatives are calculated and read. The first derivative is found by differentiating the function once, and the second derivative is found by differentiating that result once more, with the power rule, product rule, or chain rule applied at each stage as needed. The sign of the second derivative on an interval determines concavity—positive for concave up, negative for concave down—and inflection points are found by identifying points where the second derivative is zero or undefined, then checking whether the concavity changes on either side of each point. A second derivative that never changes sign, as with \(\sqrt{x}\), means the graph has a single concavity across its whole domain. The magnitude of the second derivative indicates how rapidly the slope of the graph changes, rather than directly measuring the geometric curvature. Finally, the notation \(f''(x)\) and \(\frac{d^2f}{dx^2}\) are equivalent, and the second derivative is defined wherever the first derivative is differentiable.
[/detailed-explanation]










[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
