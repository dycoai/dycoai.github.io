+++
title = "Evaluating Composite Functions Using Tables"
description = ""
date = 2026-12-26T13:19:28-08:00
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
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++





[learning-task title="Learning Task"]
Understand how to evaluate a composite function \( (f \circ g)(x) = f(g(x)) \) using tables by looking up the inner function's value \( g(x) \) in the table for \( g \) and then using that output as the input to look up \( f(g(x)) \) in the table for \( f \)—so the composite value can be determined only when the given input appears in the inner function's table and the inner output appears as an input in the outer function's table, with the order of composition mattering because \( f(g(x)) \) and \( g(f(x)) \) use the tables in opposite sequences, as shown through worked examples that also identify when a required table entry is missing.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
Evaluating a composite function \( (f \circ g)(x) = f(g(x)) \) using tables means looking up the value of the inner function \(g\) at the given input in the table for \(g\), then using that output as the input to look up the value of the outer function \(f\) in the table for \(f\). The procedure is to find \(x\) in the input column of the table for \(g\) and read the corresponding output \(g(x)\), then find that output value in the input column of the table for \(f\) and read the corresponding output \(f(g(x))\), and if either lookup fails because the required input does not appear in the table, the composite value cannot be determined from the given tables. The output of the inner function becomes the input of the outer function, so the inner output must appear as an input in the outer function's table for the composite value to be found, and the order of composition matters because \(f(g(x))\) and \(g(f(x))\) use the tables in opposite sequences.

**Worked example 1: evaluating a composite function when both required table entries exist.** Suppose the table for \(g\) gives the values

\[
\begin{array}{c|cccc}
x & 1 & 2 & 3 & 4 \\
\hline
g(x) & 4 & 1 & 3 & 2
\end{array}
\]

and the table for \(f\) gives the values

\[
\begin{array}{c|ccccc}
x & 1 & 2 & 3 & 4 & 5 \\
\hline
f(x) & 5 & 3 & 1 & 4 & 2
\end{array}
\]

Evaluate \((f \circ g)(2)\) and \((g \circ f)(1)\).

Step 1 — Evaluate the inner function at the given input using the table for \(g\). Locate \(x = 2\) in the input row of the table for \(g\), and the corresponding output is \(g(2) = 1\).

Step 2 — Use the inner output as the input to the outer function. The value \(1\) becomes the input to \(f\), so locate \(1\) in the input row of the table for \(f\), and the corresponding output is \(f(1) = 5\). Since \(1\) appears in the table for \(f\), the composite value is determined, giving

\[
(f \circ g)(2) = f(g(2)) = f(1) = 5
\]

Step 3 — Evaluate the reverse composition \((g \circ f)(1)\). Locate \(x = 1\) in the table for \(f\), giving \(f(1) = 5\), and then use \(5\) as the input to \(g\). However, the table for \(g\) lists inputs only \(1, 2, 3, 4\), so \(5\) does not appear as an input in the table for \(g\), and \(g(5)\) cannot be determined from the given table. Therefore

\[
(g \circ f)(1) = g(f(1)) = g(5)
\]

cannot be evaluated from the given tables, even though \((f \circ g)(2)\) could, showing that a composite value depends on whether the inner output appears among the outer function's listed inputs.

**Worked example 2: evaluating a composite function and recognizing when a table entry is missing.** Suppose the table for \(h\) gives the values

\[
\begin{array}{c|ccc}
x & 0 & 2 & 4 \\
\hline
h(x) & 3 & 0 & 2
\end{array}
\]

and the table for \(k\) gives the values

\[
\begin{array}{c|cccc}
x & 0 & 1 & 2 & 3 \\
\hline
k(x) & 2 & 4 & 1 & 0
\end{array}
\]

Evaluate \((k \circ h)(2)\) and \((k \circ h)(4)\).

Step 1 — Evaluate \((k \circ h)(2)\). Locate \(x = 2\) in the table for \(h\), giving \(h(2) = 0\), and then use \(0\) as the input to \(k\). Since \(0\) appears in the table for \(k\) with \(k(0) = 2\), the composite value is

\[
(k \circ h)(2) = k(h(2)) = k(0) = 2
\]

Step 2 — Evaluate \((k \circ h)(4)\). Locate \(x = 4\) in the table for \(h\), giving \(h(4) = 2\), and then use \(2\) as the input to \(k\). Since \(2\) appears in the table for \(k\) with \(k(2) = 1\), the composite value is

\[
(k \circ h)(4) = k(h(4)) = k(2) = 1
\]

Step 3 — Consider an input not listed in the table for \(h\). For instance, evaluating \((k \circ h)(1)\) is impossible from the given tables because \(1\) does not appear as an input in the table for \(h\), so \(h(1)\) cannot be determined and the composite value is unavailable. Even though \(1\) appears in the table for \(k\), the inner function must be evaluated first, and its missing input blocks the evaluation.

In both examples the composite function was evaluated by looking up the inner value in the table for the inner function and then using that value as the input in the table for the outer function. In the first example \((f \circ g)(2)\) was found as \(f(1) = 5\) because the inner output \(1\) appeared in the table for \(f\), while \((g \circ f)(1)\) could not be evaluated because the inner output \(5\) did not appear in the table for \(g\). In the second example \((k \circ h)(2) = k(0) = 2\) and \((k \circ h)(4) = k(2) = 1\) were both determined because the inner outputs \(0\) and \(2\) appeared in the table for \(k\), while \((k \circ h)(1)\) was unavailable because the inner input \(1\) was missing from the table for \(h\). The output of the inner function must therefore appear as an input in the outer function's table, and the inner input must appear in the inner function's table, for a composite value to be determined. When the tables are read in the correct order and missing entries are recognized, composite functions are evaluated accurately from tables and indeterminate cases are identified.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
