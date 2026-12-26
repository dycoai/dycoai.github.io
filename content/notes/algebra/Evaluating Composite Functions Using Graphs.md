+++
title = "Evaluating Composite Functions Using Graphs"
description = ""
date = 2026-12-26T13:16:00-08:00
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
subjects = ["algebra","precalculus","geometry"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to evaluate a composite function from graphs by reading the inner function's value at the given input from its graph, then using that output as the input to the outer function and reading its value from the outer graph—so the composition \((f \circ g)(x) = f(g(x))\) is defined only when \(x\) lies in the domain of \(g\) and \(g(x)\) lies in the domain of \(f\), as shown through examples of two linear graphs and of a composition where an inner output falls outside the outer function's domain, making the composition undefined.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Evaluating a composite function using graphs means reading function values from the graphs of the inner and outer functions in sequence: first find the inner function's value at the given input from its graph, then use that output as the input to the outer function and read its value from the outer graph. For a composition such as \((f \circ g)(x) = f(g(x))\), the procedure is to locate \(x\) on the horizontal axis of \(g\)'s graph, read the corresponding output \(g(x)\), and then locate that number on the horizontal axis of \(f\)'s graph and read its output. The composition is defined only if \(x\) lies in the domain of \(g\) and \(g(x)\) lies in the domain of \(f\), so each graph read must be checked for whether the required input appears on the graph at all.

**Example 1: A composition of two linear graphs.** Suppose the graph of \(g\) is the line through \((0, 1)\) and \((2, 5)\), and the graph of \(f\) is the line through \((0, 3)\) and \((4, 11)\). Evaluate \((f \circ g)(2)\). First, locate \(x = 2\) on the horizontal axis of \(g\)'s graph. Second, read the output of \(g\) at that input: the line through \((0, 1)\) and \((2, 5)\) has slope

\[
\frac{5 - 1}{2 - 0} = 2
\]

so its equation is \(g(x) = 2x + 1\), and at \(x = 2\) the graph gives

\[
g(2) = 2(2) + 1 = 5
\]

which matches the labeled point \((2, 5)\). Third, take that output \(5\) as the input to \(f\). Fourth, locate \(x = 5\) on the horizontal axis of \(f\)'s graph. The line through \((0, 3)\) and \((4, 11)\) has slope

\[
\frac{11 - 3}{4 - 0} = 2
\]

so its equation is \(f(x) = 2x + 3\), and at \(x = 5\) the graph gives

\[
f(5) = 2(5) + 3 = 13
\]

Fifth, conclude that

\[
(f \circ g)(2) = f(g(2)) = f(5) = 13
\]

Both required values were defined: \(2\) lies in \(g\)'s domain and \(g(2) = 5\) lies in \(f\)'s domain, so the composition could be evaluated.

**Example 2: A composition where a required value is undefined.** Suppose the graph of \(g\) is the portion of the line \(y = x - 2\) drawn for \(0 \le x \le 6\), and the graph of \(f\) is the square-root curve \(y = \sqrt{x}\) drawn for \(x \ge 0\). Evaluate \((f \circ g)(5)\) and \((f \circ g)(1)\). First, locate \(x = 5\) on \(g\)'s graph. Since \(5\) lies in the interval \(0 \le x \le 6\), the graph gives

\[
g(5) = 5 - 2 = 3
\]

Second, take \(3\) as the input to \(f\). Since \(3 \ge 0\), the point lies on \(f\)'s graph, and reading the curve gives

\[
f(3) = \sqrt{3}
\]

so

\[
(f \circ g)(5) = \sqrt{3}
\]

Third, locate \(x = 1\) on \(g\)'s graph. Since \(1\) lies in \(0 \le x \le 6\), the graph gives

\[
g(1) = 1 - 2 = -1
\]

Fourth, take \(-1\) as the input to \(f\). The square-root graph is drawn only for \(x \ge 0\), so there is no point on \(f\)'s graph with horizontal coordinate \(-1\), and \(f(-1)\) is undefined. Fifth, conclude that

\[
(f \circ g)(1) \text{ is undefined}
\]

because the inner output \(-1\) lies outside the domain of the outer function, even though the inner value itself was well defined.

These examples show how composite functions are evaluated from graphs. The inner function is read first at the given input, and its output becomes the input for the outer function, so the order of reading is always inside out. Each read must be checked against the graph's domain, since a value may lie on one graph but fall outside the other's domain, as with \(g(1) = -1\) in Example 2, and in that case the composition is undefined rather than merely difficult to read. Endpoints and excluded points matter as well, so an input at the edge of a drawn interval must be confirmed to be included before its output is used. Finally, writing the intermediate values down explicitly—recording \(g(x)\) before looking it up on \(f\)'s graph—helps prevent the common mistake of reading \(f\) first or of using the original input in place of the inner output.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
