+++
title = "Axis of Symmetry"
description = ""
date = 2026-12-07T13:08:53-08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "definition"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[learning-task title="Learning Task"]
Define an axis of symmetry, illustrate with a simple example, and state the conditions that apply.
[/learning-task]


[detailed-explanation title="Detailed Explanation"]
The axis of symmetry is the vertical line that divides a parabola into two mirror-image halves. For a quadratic function written as

\[
f(x) = ax^{2} + bx + c
\]

with \( a \neq 0 \), the axis of symmetry is the line

\[
x = -\frac{b}{2a}
\]

which passes through the vertex, the parabola's turning point. In plain terms, if you fold the graph along this line, the two sides match exactly: every point on one side has a matching point at the same height on the other side, the same distance from the line.

A simple example is

\[
f(x) = x^{2} - 4x + 1
\]

Here \( a = 1 \), \( b = -4 \), and \( c = 1 \). The axis of symmetry is the line

\[
x = -\frac{-4}{2(1)} = 2
\]

so the vertical line \( x = 2 \) splits the parabola into two matching halves. Checking points confirms the mirror effect: \( f(1) = 1 - 4 + 1 = -2 \) and \( f(3) = 9 - 12 + 1 = -2 \), so the inputs \( 1 \) and \( 3 \) sit equally far from \( 2 \) on opposite sides and give the same output. The vertex lies on this line, at the point \( (2, -3) \), which is the lowest point since \( a = 1 > 0 \).

These statements hold whenever \( a \), \( b \), and \( c \) are real numbers with \( a \neq 0 \), which guarantees a genuine parabola with exactly one axis of symmetry. The axis is always the vertical line through the vertex, given by

\[
x = -\frac{b}{2a}
\]

and it applies whether the parabola opens upward (\( a > 0 \)) or downward (\( a < 0 \)). The symmetry means that inputs equally distant from this line on either side always produce equal outputs, and the axis is the only vertical line with this property for the parabola. If \( a = 0 \), the squared term disappears and the graph is a straight line, which has no such mirror symmetry about a vertical line, so the nonzero condition on \( a \) is essential. In practice, the axis of symmetry helps locate the vertex and the optimal value in quadratic models — such as the time at which a thrown object reaches its peak height — as long as the leading coefficient is nonzero and the coefficients are fixed.
[/detailed-explanation]


[alert]
Learning with AI: read carefully, think critically, and verify thoroughly.
[/alert]
