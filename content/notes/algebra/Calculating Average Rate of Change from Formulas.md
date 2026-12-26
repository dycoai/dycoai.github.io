+++
title = "Calculating Average Rate of Change from Formulas"
description = ""
date = 2026-12-26T11:14:01-08:00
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
variation = "procedure"
subjects = ["algebra","geometry","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to calculate the average rate of change of a function from its formula by evaluating the function at two distinct inputs \( x_1 \) and \( x_2 \), subtracting to find the change in function values and the change in input values, and forming the ratio \( \frac{f(x_2) - f(x_1)}{x_2 - x_1} \) with the order kept consistent in both differences—yielding the average amount by which the function changes per one-unit increase in the input over that interval, equal to the slope of the secant line through the two points—as shown through worked examples of a quadratic function with a positive average rate of change and a rational function with a negative one.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Calculating the average rate of change of a function from its formula means evaluating the function at two distinct input values, finding the change in the function values and the change in the input values, and dividing the output change by the input change. The procedure is to choose the two inputs \(x_1\) and \(x_2\), substitute each into the formula to compute \(f(x_1)\) and \(f(x_2)\), subtract to find \(f(x_2) - f(x_1)\) and \(x_2 - x_1\), and form the ratio

\[
\frac{f(x_2) - f(x_1)}{x_2 - x_1}
\]

keeping the order consistent in both differences so the sign is correct. The result is the average amount by which the function changes per one-unit increase in the input over that interval, and it equals the slope of the secant line through the two points on the graph.

**Worked example 1: average rate of change of a quadratic function over an interval.** Calculate the average rate of change of \(f(x) = 2x^2 - 3x + 1\) between \(x_1 = 2\) and \(x_2 = 5\).

Step 1 — Evaluate the function at \(x_1 = 2\):

\[
f(2) = 2(2)^2 - 3(2) + 1 = 2(4) - 6 + 1 = 8 - 6 + 1 = 3
\]

Step 2 — Evaluate the function at \(x_2 = 5\):

\[
f(5) = 2(5)^2 - 3(5) + 1 = 2(25) - 15 + 1 = 50 - 15 + 1 = 36
\]

Step 3 — Compute the change in the function values:

\[
f(5) - f(2) = 36 - 3 = 33
\]

Step 4 — Compute the change in the input values:

\[
5 - 2 = 3
\]

Step 5 — Form the ratio:

\[
\frac{f(5) - f(2)}{5 - 2} = \frac{33}{3} = 11
\]

so the average rate of change between \(x = 2\) and \(x = 5\) is \(11\), meaning the function's output increases by an average of 11 units for each one-unit increase in the input over that interval. Geometrically, the secant line through \((2, 3)\) and \((5, 36)\) has slope \(11\), and the positive value confirms that the function is increasing on average over the interval.

**Worked example 2: average rate of change of a rational function over an interval.** Calculate the average rate of change of \(f(x) = 1/x\) between \(x_1 = 1\) and \(x_2 = 4\).

Step 1 — Evaluate the function at \(x_1 = 1\):

\[
f(1) = \frac{1}{1} = 1
\]

Step 2 — Evaluate the function at \(x_2 = 4\):

\[
f(4) = \frac{1}{4}
\]

Step 3 — Compute the change in the function values:

\[
f(4) - f(1) = \frac{1}{4} - 1 = \frac{1}{4} - \frac{4}{4} = -\frac{3}{4}
\]

Step 4 — Compute the change in the input values:

\[
4 - 1 = 3
\]

Step 5 — Form the ratio:

\[
\frac{f(4) - f(1)}{4 - 1} = \frac{-3/4}{3} = -\frac{3}{4} \cdot \frac{1}{3} = -\frac{1}{4}
\]

so the average rate of change between \(x = 1\) and \(x = 4\) is \(-\frac{1}{4}\), meaning the function's output decreases by an average of \(\frac{1}{4}\) of a unit for each one-unit increase in the input over that interval. The negative value confirms that the function is decreasing on average, and geometrically the secant line through \((1, 1)\) and \((4, 1/4)\) slopes downward with slope \(-\frac{1}{4}\).

In both examples the average rate of change was computed by evaluating the function at the two inputs, subtracting the function values, subtracting the inputs in the same order, and dividing. For \(f(x) = 2x^2 - 3x + 1\) the values \(f(2) = 3\) and \(f(5) = 36\) gave the ratio \(33/3 = 11\), a positive average rate of change showing increase over the interval. For \(f(x) = 1/x\) the values \(f(1) = 1\) and \(f(4) = 1/4\) gave the ratio \((-3/4)/3 = -1/4\), a negative average rate of change showing decrease over the interval. The sign of the result indicated whether the function increased or decreased on average, the magnitude indicated how fast, and the order of subtraction had to be consistent in the numerator and denominator to obtain the correct sign. When the function values are evaluated and the ratio is formed carefully, the average rate of change of a function from its formula is calculated accurately and interpreted correctly.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
