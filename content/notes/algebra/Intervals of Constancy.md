+++
title = "Intervals of Constancy"
description = ""
date = 2026-12-26T11:57:19-08:00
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
Understand what an interval of constancy of a function is—an interval on which the function takes the same value \( c \) for every input, written \( f(x) = c \) for every \( x \) in the interval, so its graph is a horizontal segment and the function neither increases nor decreases there—and how such intervals are identified by finding where a formula simplifies to a constant, where a piecewise definition assigns the same value over a range, or where the slope is zero throughout the interval, noting that a single point or a hole is not an interval of constancy, as shown through examples of a piecewise function constant on \( [0, 4] \) and of functions that have no interval of constancy.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
An interval of constancy of a function is an interval on which the function takes the same value for every input, written in general mathematical condition as

\[
f(x) = c \qquad \text{for every } x \text{ in the interval}
\]

where \(c\) is a constant, so the graph is a horizontal segment over that interval and the function neither increases nor decreases there. On an interval of constancy the function's values do not change as the input varies, and such intervals are identified by finding where the formula simplifies to a constant, where a piecewise definition assigns the same value over a range, or where the derivative or slope is zero throughout the interval. A single point where the function happens to equal a value is not an interval of constancy, and the interval must contain more than one input for the function to be constant on it.

**Example 1: a piecewise function with a constant piece.** Consider the piecewise function defined by

\[
f(x) = \begin{cases} 2x + 1 & \text{if } x < 0 \\ 5 & \text{if } 0 \le x \le 4 \\ x^2 - 11 & \text{if } x > 4 \end{cases}
\]

Identify the interval of constancy.

Step 1 — Check each piece for constancy. The first piece \(2x + 1\) is linear with slope 2, so it is not constant on \(x < 0\). The third piece \(x^2 - 11\) is quadratic and varies with \(x\), so it is not constant on \(x > 4\).

Step 2 — Identify the constant piece. The middle piece assigns the value \(5\) for every \(x\) satisfying \(0 \le x \le 4\), so the function equals \(5\) throughout that interval.

Step 3 — State the interval of constancy. The function is constant on the closed interval

\[
[0, 4]
\]

with constant value \(c = 5\), and its graph is a horizontal segment at height 5 from \(x = 0\) to \(x = 4\). At the endpoints the function still equals 5, and the constant piece meets the other pieces at \(x = 0\) and \(x = 4\), but the interval of constancy is precisely \([0, 4]\).

**Example 2: a function whose formula simplifies to a constant on its domain and a function with no interval of constancy.** Consider the functions \(g(x) = (x^2 - 4)/(x - 2)\) and \(h(x) = x^3\).

Step 1 — Simplify \(g(x)\) where it is defined. Factoring the numerator gives

\[
g(x) = \frac{(x - 2)(x + 2)}{x - 2} = x + 2 \qquad \text{for } x \ne 2
\]

so \(g(x)\) is not constant on its domain, since \(x + 2\) varies with \(x\), and the simplification reveals a hole at \(x = 2\) rather than an interval of constancy. This shows that cancelling a common factor does not create an interval of constancy; the remaining expression \(x + 2\) still changes with \(x\).

Step 2 — Check \(h(x) = x^3\) for any interval of constancy. The cube function is strictly increasing, so for any two distinct inputs \(x_1 < x_2\) the outputs satisfy \(x_1^3 < x_2^3\), meaning \(h(x_1) \ne h(x_2)\). Therefore no interval containing more than one point can have the same value throughout.

Step 3 — State the conclusion. The function \(h(x) = x^3\) has no interval of constancy because it is strictly increasing everywhere, and \(g(x) = (x^2 - 4)/(x - 2)\) has no interval of constancy either because it simplifies to the varying expression \(x + 2\) on its domain. A single point where a function equals some value, such as \(h(1) = 1\), is not an interval of constancy because constancy requires the same value over an entire interval of inputs.

In both examples intervals of constancy were identified by finding a range of inputs over which the function's value does not change. The piecewise function was constant on \([0, 4]\) with value \(5\), giving a horizontal segment on the graph, while the functions \(g(x) = (x^2 - 4)/(x - 2)\) and \(h(x) = x^3\) had no intervals of constancy because their values varied with the input, with \(g\) simplifying to \(x + 2\) and \(h\) strictly increasing. A single point or a hole is not an interval of constancy, and cancelling a common factor does not turn a varying expression into a constant one. When the formula or piecewise definition is examined for a range of inputs with the same output, the intervals of constancy are identified accurately.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
