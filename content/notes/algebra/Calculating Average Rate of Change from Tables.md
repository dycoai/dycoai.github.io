+++
title = "Calculating Average Rate of Change from Tables"
description = ""
date = 2026-12-26T11:20:50-08:00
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
subjects = ["algebra","mathematical-modeling"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++







[learning-task title="Learning Task"]
Understand how to calculate the average rate of change of a function from a table of values by selecting two distinct input values, reading their corresponding output values from the table, subtracting the outputs in the same order as the inputs, and forming the ratio \( \frac{f(x_2) - f(x_1)}{x_2 - x_1} \)—which gives the average amount the function changes per one-unit increase in the input over that interval, with the sign indicating whether the function increases or decreases on average—as shown through worked examples of a linear function whose average rate of change is constant over equal-length intervals and a nonlinear function whose average rate of change increases as the function grows steeper.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Calculating the average rate of change of a function from a table of values means selecting two distinct input values and reading their corresponding output values from the table, then dividing the change in the function values by the change in the input values. The procedure is to pick two rows of the table with inputs \(x_1\) and \(x_2\), read the matching outputs \(f(x_1)\) and \(f(x_2)\), subtract the outputs in the same order as the inputs, and form the ratio

\[
\frac{f(x_2) - f(x_1)}{x_2 - x_1}
\]

which gives the average amount the function changes per one-unit increase in the input over that interval. The table provides the function values directly without needing a formula, so the calculation reduces to careful reading and consistent subtraction, and the sign of the result tells whether the function increases or decreases on average.

**Worked example 1: average rate of change from a table of a linear function.** The table below gives values of a linear function \(f\).

\[
\begin{array}{c|c}
x & f(x) \\
\hline
1 & 5 \\
3 & 11 \\
5 & 17 \\
7 & 23
\end{array}
\]

Calculate the average rate of change between \(x = 1\) and \(x = 5\), and between \(x = 3\) and \(x = 7\).

Step 1 — Read the values for the first interval. From the table, \(f(1) = 5\) and \(f(5) = 17\).

Step 2 — Compute the change in the function values:

\[
f(5) - f(1) = 17 - 5 = 12
\]

Step 3 — Compute the change in the input values:

\[
5 - 1 = 4
\]

Step 4 — Form the ratio:

\[
\frac{f(5) - f(1)}{5 - 1} = \frac{12}{4} = 3
\]

so the average rate of change between \(x = 1\) and \(x = 5\) is \(3\).

Step 5 — Read and compute for the second interval. From the table, \(f(3) = 11\) and \(f(7) = 23\), so

\[
\frac{f(7) - f(3)}{7 - 3} = \frac{23 - 11}{4} = \frac{12}{4} = 3
\]

and the average rate of change between \(x = 3\) and \(x = 7\) is also \(3\). The two equal results show that the function has a constant average rate of change of \(3\) over equal-length intervals, consistent with a linear function whose slope is \(3\).

**Worked example 2: average rate of change from a table of a nonlinear function over two different intervals.** The table below gives values of a function \(g\).

\[
\begin{array}{c|c}
x & g(x) \\
\hline
0 & 1 \\
1 & 4 \\
2 & 9 \\
3 & 16 \\
4 & 25
\end{array}
\]

Calculate the average rate of change between \(x = 0\) and \(x = 2\), and between \(x = 2\) and \(x = 4\).

Step 1 — Read the values for the first interval. From the table, \(g(0) = 1\) and \(g(2) = 9\).

Step 2 — Compute the change in the function values:

\[
g(2) - g(0) = 9 - 1 = 8
\]

Step 3 — Compute the change in the input values:

\[
2 - 0 = 2
\]

Step 4 — Form the ratio:

\[
\frac{g(2) - g(0)}{2 - 0} = \frac{8}{2} = 4
\]

so the average rate of change between \(x = 0\) and \(x = 2\) is \(4\).

Step 5 — Read and compute for the second interval. From the table, \(g(2) = 9\) and \(g(4) = 25\), so

\[
\frac{g(4) - g(2)}{4 - 2} = \frac{25 - 9}{2} = \frac{16}{2} = 8
\]

and the average rate of change between \(x = 2\) and \(x = 4\) is \(8\).

Step 6 — Interpret the comparison. The average rate of change increased from \(4\) to \(8\) over the two equal-length intervals of length 2, showing that the function is increasing at a faster average rate as \(x\) grows larger. The values in the table are the squares of the inputs plus one, \(g(x) = x^2 + 1\), so the function is quadratic and its graph is a parabola that becomes steeper as \(x\) increases, which is reflected in the increasing average rate of change.

In both examples the average rate of change was calculated by reading two input-output pairs from the table and dividing the change in outputs by the change in inputs. For the linear function the intervals from \(x = 1\) to \(x = 5\) and from \(x = 3\) to \(x = 7\) both gave the ratio \(12/4 = 3\), showing a constant average rate of change. For the nonlinear function the interval from \(x = 0\) to \(x = 2\) gave the ratio \(8/2 = 4\), while the interval from \(x = 2\) to \(x = 4\) gave the ratio \(16/2 = 8\), showing an increasing average rate of change as the function grew steeper. The sign of the ratio indicated whether the function increased or decreased on average, and comparing equal-length intervals revealed whether the average rate of change was constant or changing. When the values are read from the table and the ratio is formed with consistent subtraction, the average rate of change is calculated accurately and interpreted correctly.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
