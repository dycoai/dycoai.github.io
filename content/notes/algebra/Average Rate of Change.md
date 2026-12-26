+++
title = "Average Rate of Change"
description = ""
date = 2026-12-26T11:12:17-08:00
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
subjects = ["algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand what the average rate of change of a function is—the ratio of the change in function values to the corresponding change in input values between two distinct inputs, written \( \frac{f(x_2) - f(x_1)}{x_2 - x_1} \)—and how it represents the average amount by which the output changes for each one-unit increase in the input, geometrically the slope of the secant line through the two points on the graph, with a positive value meaning the function increases on average, a negative value meaning it decreases, and a zero value meaning the endpoint outputs are equal, as shown through examples of a linear function whose average rate of change is constant and a quadratic function whose average rate of change grows over successive intervals.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The average rate of change of a function \(f\) between two distinct inputs \(x_1\) and \(x_2\) is the ratio of the change in the function's values to the corresponding change in the input values over that interval, written in general mathematical form as

\[
\frac{f(x_2) - f(x_1)}{x_2 - x_1}
\]

where \(f(x_2) - f(x_1)\) is the change in the output and \(x_2 - x_1\) is the change in the input. It represents the average amount by which the output changes for each one-unit increase in the input between the two points, and geometrically it is the slope of the secant line through the points \((x_1, f(x_1))\) and \((x_2, f(x_2))\) on the graph. A positive value means the function increases on average over the interval, a negative value means it decreases on average, and a zero value means the outputs at the two endpoints are equal.

**Example 1: average rate of change of a linear function over an interval.** Find the average rate of change of \(f(x) = 3x + 2\) between \(x_1 = 1\) and \(x_2 = 5\).

Step 1 — Compute the function values at the endpoints. Substituting gives

\[
f(1) = 3(1) + 2 = 5
\]

and

\[
f(5) = 3(5) + 2 = 17
\]

Step 2 — Compute the change in the output:

\[
f(5) - f(1) = 17 - 5 = 12
\]

Step 3 — Compute the change in the input:

\[
x_2 - x_1 = 5 - 1 = 4
\]

Step 4 — Form the ratio:

\[
\frac{f(5) - f(1)}{5 - 1} = \frac{12}{4} = 3
\]

so the average rate of change is \(3\), meaning the output increases by an average of 3 units for each one-unit increase in the input. Because the function is linear with slope 3, the average rate of change is the same \(3\) over every interval, which matches the constant slope of the line.

**Example 2: average rate of change of a quadratic function over two different intervals.** Find the average rate of change of \(f(x) = x^2\) between \(x_1 = 1\) and \(x_2 = 3\), and also between \(x_1 = 3\) and \(x_2 = 5\).

Step 1 — Compute the endpoint values for the first interval:

\[
f(1) = 1^2 = 1 \qquad \text{and} \qquad f(3) = 3^2 = 9
\]

Step 2 — Form the ratio for the first interval:

\[
\frac{f(3) - f(1)}{3 - 1} = \frac{9 - 1}{2} = \frac{8}{2} = 4
\]

so the average rate of change between \(x = 1\) and \(x = 3\) is \(4\).

Step 3 — Compute the endpoint values for the second interval:

\[
f(3) = 3^2 = 9 \qquad \text{and} \qquad f(5) = 5^2 = 25
\]

Step 4 — Form the ratio for the second interval:

\[
\frac{f(5) - f(3)}{5 - 3} = \frac{25 - 9}{2} = \frac{16}{2} = 8
\]

so the average rate of change between \(x = 3\) and \(x = 5\) is \(8\).

Step 5 — Interpret the comparison. The average rate of change increased from \(4\) to \(8\) over the two equal-length intervals of length 2, showing that the quadratic function \(f(x) = x^2\) is increasing at a faster average rate as \(x\) grows larger, in contrast to the constant average rate of change of the linear function in Example 1. Geometrically, the secant line through \((3, 9)\) and \((5, 25)\) is steeper than the secant line through \((1, 1)\) and \((3, 9)\), reflecting the increasing steepness of the parabola.

In both examples the average rate of change was computed as the ratio of the output change to the input change between two distinct inputs. For the linear function \(f(x) = 3x + 2\) the average rate of change was \(3\) between \(x = 1\) and \(x = 5\), matching the constant slope of the line, while for the quadratic function \(f(x) = x^2\) the average rate of change was \(4\) between \(x = 1\) and \(x = 3\) and \(8\) between \(x = 3\) and \(x = 5\), showing that the average rate of change depends on the interval and increased as the input grew. The sign of the ratio indicated whether the function increased or decreased on average, the magnitude indicated how fast, and the geometric meaning was the slope of the secant line through the two endpoints. When the output change and input change are computed and divided, the average rate of change of a function over an interval is found accurately and interpreted in context.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
