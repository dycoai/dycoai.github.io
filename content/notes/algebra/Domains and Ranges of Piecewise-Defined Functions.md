+++
title = "Domains and Ranges of Piecewise-Defined Functions"
description = ""
date = 2026-12-26T13:06:38-08:00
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
subjects = ["algebra","precalculus","set-theory"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand what the domain and range of a piecewise-defined function are—the domain is the union of the input intervals attached to each piece (together with any restrictions built into the formulas), and the range is the union of the output values each piece produces over its own interval—and how to determine them piece by piece by finding each piece's output set on its assigned interval, paying attention to increasing or decreasing behavior and endpoint inclusion, and then combining the sets, as shown through worked examples of a two-piece linear function with full real domain and a piecewise function with a restricted domain.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
A piecewise-defined function is a function given by different formulas on different parts of its domain, and its overall domain is the union of the input conditions attached to each piece, while its overall range is the union of the output values each piece produces on its own interval. The domain is determined by collecting every input for which at least one piece applies, so the intervals in the piece definitions, together with any restrictions built into the formulas themselves, fix the domain. The range is determined piece by piece: for each piece, find the set of outputs it produces over its assigned interval, and then combine those output sets, since a value is in the overall range if at least one piece produces it.

**Example 1: A piecewise function with two linear pieces.** Consider

\[
f(x) = \begin{cases} x + 2, & x < 1 \\ 3x - 1, & x \ge 1 \end{cases}
\]

First, determine the domain by collecting the input conditions of both pieces. The first piece applies for \(x < 1\) and the second for \(x \ge 1\), and together these cover every real number:

\[
(-\infty, 1) \cup [1, \infty) = (-\infty, \infty)
\]

so the domain is all real numbers. Second, find the range of the first piece on its interval \(x < 1\). The expression \(x + 2\) is increasing, and as \(x\) approaches \(1\) from below the output approaches \(3\), while as \(x\) decreases without bound the output decreases without bound:

\[
x < 1 \ \Rightarrow \ x + 2 < 3
\]

so the first piece produces the outputs \((-\infty, 3)\). Third, find the range of the second piece on its interval \(x \ge 1\). The expression \(3x - 1\) is increasing, and at \(x = 1\) it gives

\[
3(1) - 1 = 2
\]

so the second piece produces the outputs \([2, \infty)\). Fourth, combine the two output sets:

\[
(-\infty, 3) \cup [2, \infty) = (-\infty, \infty)
\]

so the overall range is all real numbers. Checking the junction at \(x = 1\), the first piece approaches \(3\) while the second piece starts at \(2\), so the graph has a jump at \(x = 1\), yet the two output sets still overlap and together cover every real number.

**Example 2: A piecewise function with a restricted domain.** Consider

\[
g(x) = \begin{cases} x^2, & -2 \le x \le 0 \\ 2x + 1, & 0 < x \le 3 \end{cases}
\]

First, determine the domain by combining the input conditions. The first piece applies on \([-2, 0]\) and the second on \((0, 3]\), and together they cover the interval from \(-2\) to \(3\):

\[
[-2, 0] \cup (0, 3] = [-2, 3]
\]

so the domain is \([-2, 3]\). Second, find the range of the first piece on \([-2, 0]\). The expression \(x^2\) decreases from \(4\) at \(x = -2\) to \(0\) at \(x = 0\), since squaring makes the output nonnegative and the interval lies on the negative side of the vertex:

\[
x \in [-2, 0] \ \Rightarrow \ x^2 \in [0, 4]
\]

so the first piece produces the outputs \([0, 4]\). Third, find the range of the second piece on \((0, 3]\). The expression \(2x + 1\) is increasing, and as \(x\) approaches \(0\) from above the output approaches \(1\), while at \(x = 3\) it gives

\[
2(3) + 1 = 7
\]

so the second piece produces the outputs \((1, 7]\). Fourth, combine the two output sets:

\[
[0, 4] \cup (1, 7] = [0, 7]
\]

so the overall range is \([0, 7]\). Checking the junction at \(x = 0\), the first piece gives \(0\) while the second piece approaches \(1\), so the graph jumps there, but the intervals of outputs overlap on \((1, 4]\) and together fill the single interval from \(0\) to \(7\).

These examples show how the domain and range of a piecewise function are assembled. The domain is the union of the input intervals stated in the piece definitions, and if a piece contains a formula with its own restriction—such as a denominator or an even root—that restriction must be applied within the piece's interval before the domain is finalized. The range is found piece by piece by determining the outputs each formula produces over its assigned interval, paying attention to whether the formula is increasing or decreasing there and whether the interval's endpoints are included or excluded. The overall range is the union of the piecewise output sets, and overlapping output intervals merge into a single interval while gaps remain gaps, as the junction checks illustrate. Finally, the endpoints at the boundaries between pieces deserve explicit attention, since one piece may include the boundary input while the other excludes it, and the corresponding output at the junction may or may not be produced by either piece.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
