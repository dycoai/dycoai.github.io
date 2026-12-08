+++
title = "Minimum and Maximum of Quadratic Functions"
description = ""
date = 2026-12-07T06:02:35+08:00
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


[task-instruction title="Task Instruction - DeepSeek"]
definitions of minimum and maximum of quadratic functions with concise explanations in the first two paragraphs, two simple examples with concise explanations in the third and fourth paragraphs, with variables placed in the prose, and longer mathematical expressions in the center of individual lines for longer mathematical expressions, Python code snippets graphing the minimum and maximum of quadratic functions that each of these two with detailed comments for each line of the snippets, in the fifth and sixth paragraphs. For readers without much college algebra background.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A quadratic function has the form \(f(x)=ax^2+bx+c\), where \(a\neq 0\). Its graph is a parabola: a U-shaped curve that opens upward when \(a>0\) and downward when \(a<0\). The minimum or maximum of the function is the lowest or highest point on that parabola, called the vertex. If the parabola opens upward, the vertex is the minimum; if it opens downward, the vertex is the maximum.

For a quadratic written as \(f(x)=a(x-h)^2+k\), the vertex is at \((h,k)\). The value \(k\) is the minimum when \(a>0\) and the maximum when \(a<0\). Equivalently, for \(f(x)=ax^2+bx+c\), the vertex occurs at

\[
x=-\frac{b}{2a},
\]

and the minimum or maximum value is \(f\!\left(-\frac{b}{2a}\right)\). A positive \(a\) gives a minimum; a negative \(a\) gives a maximum.

Example 1 (minimum): Let \(f(x)=x^2-4x+3\). Here \(a=1\), \(b=-4\), and \(c=3\). The vertex is at

\[
x=-\frac{-4}{2(1)}=2,
\]

and

\[
f(2)=2^2-4(2)+3=-1.
\]

Because \(a>0\), the parabola opens upward, so the minimum value is \(-1\), occurring at \(x=2\). The function has no maximum because it grows without bound as \(x\) moves away from \(2\) in either direction.

Example 2 (maximum): Let \(g(x)=-2x^2+8x-5\). Here \(a=-2\), \(b=8\), and \(c=-5\). The vertex is at

\[
x=-\frac{8}{2(-2)}=2,
\]

and

\[
g(2)=-2(2)^2+8(2)-5=3.
\]

Because \(a<0\), the parabola opens downward, so the maximum value is \(3\), occurring at \(x=2\). The function has no minimum because it decreases without bound as \(x\) moves away from \(2\) in either direction.

Python code for Example 1 (minimum), with detailed comments for each line:

```python
import numpy as np                      # Import NumPy for numerical arrays and square roots
import matplotlib.pyplot as plt         # Import Matplotlib's plotting module

a, b, c = 1, -4, 3                      # Set coefficients of f(x) = ax^2 + bx + c

x_vertex = -b / (2 * a)                 # Compute the x-coordinate of the vertex
y_vertex = a * x_vertex**2 + b * x_vertex + c  # Compute the minimum value at the vertex

x = np.linspace(x_vertex - 3, x_vertex + 3, 400)  # Create 400 x-values around the vertex
y = a * x**2 + b * x + c                # Evaluate the quadratic at all x-values

plt.plot(x, y, label="f(x)=x^2-4x+3")   # Plot the parabola
plt.scatter([x_vertex], [y_vertex], color="red", zorder=5, label="minimum")  # Mark the minimum point
plt.axhline(y_vertex, color="red", linestyle="--", alpha=0.5)  # Draw a horizontal guide at the minimum
plt.axvline(x_vertex, color="red", linestyle="--", alpha=0.5)  # Draw a vertical guide at the vertex x
plt.title("Minimum of a Quadratic Function")  # Add a title
plt.xlabel("x")                         # Label the horizontal axis
plt.ylabel("f(x)")                      # Label the vertical axis
plt.legend()                            # Show the legend
plt.grid(True)                          # Add a grid for readability
plt.show()                              # Display the graph
```

Python code for Example 2 (maximum), with detailed comments for each line:

```python
import numpy as np                      # Import NumPy for numerical arrays and square roots
import matplotlib.pyplot as plt         # Import Matplotlib's plotting module

a, b, c = -2, 8, -5                     # Set coefficients of g(x) = ax^2 + bx + c

x_vertex = -b / (2 * a)                 # Compute the x-coordinate of the vertex
y_vertex = a * x_vertex**2 + b * x_vertex + c  # Compute the maximum value at the vertex

x = np.linspace(x_vertex - 3, x_vertex + 3, 400)  # Create 400 x-values around the vertex
y = a * x**2 + b * x + c                # Evaluate the quadratic at all x-values

plt.plot(x, y, label="g(x)=-2x^2+8x-5") # Plot the parabola
plt.scatter([x_vertex], [y_vertex], color="red", zorder=5, label="maximum")  # Mark the maximum point
plt.axhline(y_vertex, color="red", linestyle="--", alpha=0.5)  # Draw a horizontal guide at the maximum
plt.axvline(x_vertex, color="red", linestyle="--", alpha=0.5)  # Draw a vertical guide at the vertex x
plt.title("Maximum of a Quadratic Function")  # Add a title
plt.xlabel("x")                         # Label the horizontal axis
plt.ylabel("g(x)")                      # Label the vertical axis
plt.legend()                            # Show the legend
plt.grid(True)                          # Add a grid for readability
plt.show()                              # Display the graph
```
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
