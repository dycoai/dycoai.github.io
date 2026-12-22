+++
title = "Symmetry of Inverse Function Graphs"
description = ""
date = 2026-12-14T08:31:36-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra","precalculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++


[learning-task title="Learning Task"]
Understand why the graphs of inverse functions are reflections of each other across the line \\(y=x\\), explore this symmetry through two simple examples, and learn how one-to-one functions, domain restrictions, and the interchange of domain and range ensure that the reflected graph represents a valid inverse function.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The graph of an inverse function is the mirror image of the original function's graph across the line \(y = x\), because the inverse swaps the roles of input and output. If a point \((a, b)\) lies on the graph of \(f\), then the point \((b, a)\) lies on the graph of \(f^{-1}\), and reflecting across \(y = x\) exchanges the coordinates exactly this way. This symmetry is a visual signature of inverse pairs: whenever two curves are reflections of each other across that diagonal line, the functions they represent undo each other, and the line \(y = x\) itself is the fixed reference that neither curve crosses in a way the other does not mirror.

**Example 1: A linear pair.** Consider

\[
f(x) = 2x + 1 \quad \text{and} \quad f^{-1}(x) = \frac{x - 1}{2}
\]

The graph of \(f\) is a line with slope \(2\) and \(y\)-intercept \(1\), passing through \((0, 1)\) and \((1, 3)\). The graph of \(f^{-1}\) is a line with slope \(\tfrac{1}{2}\) and \(y\)-intercept \(-\tfrac{1}{2}\), passing through \((1, 0)\) and \((3, 1)\). Each point on one line has a mirror partner on the other: \((0, 1)\) on \(f\) corresponds to \((1, 0)\) on \(f^{-1}\), and \((1, 3)\) corresponds to \((3, 1)\). Reflecting the first line across \(y = x\) produces the second, which confirms the pair is genuinely inverse. The variable \(x\) plays the role of input in each function, and the coordinates swap under reflection.

**Example 2: A quadratic and its square root.** Consider the restricted quadratic

\[
f(x) = x^2, \quad x \ge 0
\]

and its inverse

\[
f^{-1}(x) = \sqrt{x}, \quad x \ge 0
\]

The graph of \(f\) is the right half of a parabola, passing through \((0, 0)\), \((1, 1)\), and \((2, 4)\). The graph of \(f^{-1}\) is the square-root curve, passing through \((0, 0)\), \((1, 1)\), and \((4, 2)\). The shared point \((1, 1)\) sits on the line \(y = x\) itself, so it is its own mirror image, while \((2, 4)\) on the parabola corresponds to \((4, 2)\) on the square root. Reflecting the right half of the parabola across \(y = x\) produces the square-root curve, and the restriction \(x \ge 0\) is essential—without it, the full parabola would not pass the horizontal line test and no inverse function would exist.

These symmetries hold under clear conditions. The original function must be one-to-one on its domain, since otherwise the reflection across \(y = x\) would fail the vertical line test and would not represent a function; this is why the quadratic in Example 2 had to be restricted to \(x \ge 0\). The line \(y = x\) is the fixed reference for the reflection, and any point where the graph crosses that line is its own mirror image, as with \((1, 1)\) above. The domain and range swap between the pair: the domain of \(f\) becomes the range of \(f^{-1}\), and the range of \(f\) becomes the domain of \(f^{-1}\), so the reflected graph occupies exactly the region the original's swapped coordinates require. Vertical and horizontal asymptotes also swap roles under the reflection—a vertical asymptote of \(f\) becomes a horizontal asymptote of \(f^{-1}\)—and the symmetry describes the entire graphs rather than isolated points. Finally, the reflection is exact only when the inverse is defined on the full reflected domain, so excluded values and restricted intervals must be carried through the reflection along with the curve itself.
[/detailed-explanation]




[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
