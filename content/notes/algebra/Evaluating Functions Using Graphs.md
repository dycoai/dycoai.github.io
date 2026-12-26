+++
title = "Evaluating Functions Using Graphs"
description = ""
date = 2026-12-27T07:04:03-08:00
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
subjects = ["algebra","geometry","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Understand how to evaluate a function using its graph by locating the given input \( x \) on the horizontal axis, moving vertically to the point on the graph whose first coordinate is \( x \), and reading its vertical coordinate as the output \( f(x) \)—so each point \( (x, f(x)) \) on the graph pairs an input with its output, and an input with no corresponding point on the graph lies outside the domain and makes the function value undefined—as shown through worked examples of a linear graph, a parabola, and a square-root graph.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Evaluating a function using its graph means finding the output value \(f(x)\) that corresponds to a given input \(x\) by locating the point on the graph whose horizontal coordinate is \(x\) and reading its vertical coordinate. Each point on the graph of \(f\) has coordinates \((x, f(x))\), so the horizontal coordinate is the input and the vertical coordinate is the corresponding output, and evaluating the function is therefore the process of reading the second coordinate of the point whose first coordinate is the given input. If no point on the graph has the given horizontal coordinate, the input is not in the domain and the function value is undefined; if the graph is not a function and a vertical line meets it more than once, the given input does not determine a single output.

**Worked example 1: evaluating a linear function and a quadratic function from their graphs.** The graph of \(f\) is the line through \((0, 1)\), \((2, 5)\), and \((4, 9)\), so \(f(x) = 2x + 1\), and the graph of \(g\) is the parabola through \((0, 4)\), \((1, 1)\), \((2, 0)\), \((3, 1)\), and \((4, 4)\), so \(g(x) = (x - 2)^2\). Evaluate \(f(2)\) and \(g(1)\) from the graphs.

Step 1 — Locate the input on the graph of \(f\). Find \(x = 2\) on the horizontal axis of the graph of \(f\) and move vertically to the line, which reaches the point \((2, 5)\).

Step 2 — Read the output as the vertical coordinate. The vertical coordinate of the point is \(5\), so

\[
f(2) = 5
\]

which agrees with \(2(2) + 1 = 5\) and shows how the point \((2, 5)\) pairs the input \(2\) with the output \(5\).

Step 3 — Locate the input on the graph of \(g\). Find \(x = 1\) on the horizontal axis of the graph of \(g\) and move vertically to the parabola, which reaches the point \((1, 1)\).

Step 4 — Read the output as the vertical coordinate. The vertical coordinate of the point is \(1\), so

\[
g(1) = 1
\]

which agrees with \((1 - 2)^2 = 1\), and evaluating \(g(2)\) similarly reaches the vertex \((2, 0)\) and gives \(g(2) = 0\), the lowest output of the parabola, illustrating how each point on the graph provides one input-output pair.

**Worked example 2: evaluating a function from its graph and recognizing an undefined input.** The graph of \(h\) is the square root curve through \((0, 0)\), \((1, 1)\), and \((4, 2)\), so \(h(x) = \sqrt{x}\) with domain \(x \ge 0\). Evaluate \(h(4)\) and \(h(1)\), and explain why \(h(-1)\) cannot be evaluated from the graph.

Step 1 — Evaluate \(h(4)\). Locate \(x = 4\) on the horizontal axis of the graph of \(h\) and move vertically to the curve, which reaches the point \((4, 2)\), so the vertical coordinate gives

\[
h(4) = 2
\]

which agrees with \(\sqrt{4} = 2\).

Step 2 — Evaluate \(h(1)\). Locate \(x = 1\) on the horizontal axis and move vertically to the curve, which reaches the point \((1, 1)\), so

\[
h(1) = 1
\]

which agrees with \(\sqrt{1} = 1\), and the point \((0, 0)\) similarly shows that \(h(0) = 0\), the endpoint of the graph.

Step 3 — Attempt to evaluate \(h(-1)\). Locate \(x = -1\) on the horizontal axis, but the graph of \(h\) exists only for \(x \ge 0\) and has no point with horizontal coordinate \(-1\), so there is no vertical coordinate to read. Therefore \(h(-1)\) is undefined, because \(-1\) is not in the domain of the function, and the graph makes this visible by the absence of any point to the left of the origin. A graph that failed the vertical line test would similarly leave the output undetermined because more than one point would share the same input.

In both examples the function was evaluated by locating the input on the horizontal axis, moving vertically to the graph, and reading the vertical coordinate of the point as the output. For the linear graph the point \((2, 5)\) gave \(f(2) = 5\), and for the parabola the point \((1, 1)\) gave \(g(1) = 1\) with the vertex \((2, 0)\) giving \(g(2) = 0\). For the square root graph the points \((4, 2)\) and \((1, 1)\) gave \(h(4) = 2\) and \(h(1) = 1\), while the absence of any point with horizontal coordinate \(-1\) showed that \(h(-1)\) is undefined because \(-1\) lies outside the domain. Each point \((x, f(x))\) on the graph therefore pairs one input with its output, and the domain is visible as the set of horizontal coordinates for which the graph has a point. When the input is located and the vertical coordinate is read with the domain check applied, functions are evaluated accurately from their graphs.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
