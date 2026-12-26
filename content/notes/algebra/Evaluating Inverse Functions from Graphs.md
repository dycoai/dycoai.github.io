+++
title = "Evaluating Inverse Functions from Graphs"
description = ""
date = 2026-12-26T14:16:06-08:00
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
Understand how to evaluate an inverse function from the graph of the original function by reversing its input-output correspondence—if \\(f(x)=y\\), then \\(f^{-1}(y)=x\\)—by locating the given output on the vertical axis, moving horizontally to the graph, and reading the corresponding input on the horizontal axis. Understand that the graph of an inverse function is the reflection of the original graph across the line \\(y=x\\), and that an inverse function exists only when the original function is one-to-one, as verified using the horizontal line test. Recognize that outputs outside the range of the original function have no corresponding inverse values and that restricting the domain of a non-one-to-one function to an appropriate interval can make its inverse a function, as shown through worked examples of a one-to-one linear function and a parabola examined over both its full and restricted domains.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Evaluating an inverse function from a graph means using the original function's graph to find which input produced a given output. An inverse function reverses the input-output correspondence of the original function: if the original function $f$ sends input $x$ to output $y$, written $f(x) = y$, then the inverse function $f^{-1}$ sends $y$ back to $x$, written $f^{-1}(y) = x$. On a graph of $y = f(x)$, the input is read on the horizontal axis and the output on the vertical axis, so evaluating $f^{-1}$ at a value means starting with that value on the vertical axis, moving horizontally to the curve, and then moving down to read the input on the horizontal axis. Geometrically, the graph of the inverse is the reflection of the original graph across the line $y = x$, which swaps the roles of the two axes. An inverse function exists only when the original function is one-to-one, meaning each output comes from exactly one input; a horizontal line must cross the graph at most once. If some output comes from two or more inputs, as with a parabola that opens upward, the inverse is not a function, because one output would have to map back to several inputs.

**Worked example 1: evaluating an inverse from a one-to-one graph.** Suppose the graph of a function $f$ is a straight line passing through the points $(-2, -3)$, $(0, 1)$, $(1, 3)$, and $(3, 7)$, and the question asks for $f^{-1}(3)$. Because the line rises steadily, no horizontal line meets it more than once, so the function is one-to-one and its inverse exists.

Step 1 — Identify the given value. The request is for $f^{-1}(3)$, so the known value is the output $3$ of the original function. This value is read on the vertical axis, not the horizontal one.

Step 2 — Move horizontally to the curve. Start at $3$ on the vertical axis and move straight right until you reach the line. The line has a point directly to the right of that height.

Step 3 — Move vertically down to the horizontal axis. From that point on the line, move straight down to the horizontal axis and read the value there, which is $1$.

Step 4 — State the result. Therefore

$$
f^{-1}(3) = 1
$$

which corresponds to the point $(1, 3)$ on the original graph. As a check, $f(1) = 3$ confirms the reversal. Reading the same way at output $7$ gives $f^{-1}(7) = 3$, the point $(3, 7)$.

**Worked example 2: an inverse that fails to be a function, and a restricted case.** Suppose the graph of a function $g$ is an upward-opening parabola with its lowest point at $(0, 1)$ and passing through the points $(-2, 5)$, $(-1, 2)$, $(1, 2)$, and $(2, 5)$. The question asks for $g^{-1}(5)$ and then for $g^{-1}(0)$.

Step 1 — Test whether the inverse exists. Draw an imaginary horizontal line at height $5$. It meets the parabola at two points, $(-2, 5)$ and $(2, 5)$, so the output $5$ comes from two different inputs. Therefore $g$ is not one-to-one, and $g^{-1}$ is not a function on its full domain; a single output would have to map back to both $-2$ and $2$.

Step 2 — Read what the graph does show. Starting at $5$ on the vertical axis and moving right meets the curve twice, and moving down from those points gives the inputs $x = -2$ and $x = 2$. So the graph tells us that the output $5$ corresponds to those two inputs, but it does not give a single value for $g^{-1}(5)$.

Step 3 — Handle an output with no input. For $g^{-1}(0)$, start at $0$ on the vertical axis and move right, but the parabola's lowest point is at height $1$, so the graph never reaches height $0$. The output $0$ is not in the range of $g$, so $g^{-1}(0)$ has no value at all.

Step 4 — State the condition and the fix. The inverse fails here because the parabola is not one-to-one. If the domain of $g$ were restricted to $x \geq 0$, only the right half of the parabola would remain, the horizontal line at height $5$ would meet it just once at $(2, 5)$, and the inverse would become a function with

$$
g^{-1}(5) = 2
$$

on that restricted domain. This shows that the horizontal line test, not the shape alone, decides whether an inverse function exists.
[/detailed-explanation]


[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
