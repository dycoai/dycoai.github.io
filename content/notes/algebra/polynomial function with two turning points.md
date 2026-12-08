+++
title = "Polynomial Function with Two Turning Points"
description = ""
date = 2026-12-06T06:06:14+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "code-snippets"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
python code snippets illustrating a polynomial function with two turning points, with annotations under this coding block.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = x**3 - 3*x  # degree 3 -> at most 2 turning points

plt.plot(x, y, label=r'$f(x)=x^3-3x$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter([-1], [2], color='red', zorder=5, label='local maximum at x = -1')
plt.scatter([1], [-2], color='green', zorder=5, label='local minimum at x = 1')
plt.title('Polynomial with Two Turning Points')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = x^3 - 3x \), a degree-\( 3 \) polynomial, which can have at most \( 2 \) turning points. The red point at \( (-1, 2) \) marks a local maximum, where the graph changes from increasing to decreasing; the green point at \( (1, -2) \) marks a local minimum, where the graph changes from decreasing to increasing—together illustrating the two turning points of the function.
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
python code snippeets illustrating the polynomial function f(x) = (x-1)^2(x+2)with its turning points highlighted, with annotations under this coding block.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = (x - 1)**2 * (x + 2)  # degree 3 -> at most 2 turning points

# Find turning points numerically: expand to x^3 - 3x + 2, derivative 3x^2 - 3 = 0 -> x = ±1
turning_x = np.array([-1.0, 1.0])
turning_y = (turning_x - 1)**2 * (turning_x + 2)

plt.plot(x, y, label=r'$f(x)=(x-1)^2(x+2)$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter(turning_x, turning_y, color='red', zorder=5, label='turning points')
plt.annotate('local maximum\n(-1, 4)', xy=(-1, 4), xytext=(-2.6, 5),
             arrowprops=dict(arrowstyle='->'), fontsize=9)
plt.annotate('local minimum\n(1, 0)', xy=(1, 0), xytext=(1.4, 1.5),
             arrowprops=dict(arrowstyle='->'), fontsize=9)
plt.scatter([-2], [0], color='green', zorder=5, label='x-intercept (crossing) at x = -2')
plt.title(r'Turning Points of $f(x)=(x-1)^2(x+2)$')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = (x - 1)^2(x + 2) \), a degree-\( 3 \) polynomial, which can have at most \( 2 \) turning points. Expanding gives \( f(x) = x^3 - 3x + 2 \), whose derivative \( 3x^2 - 3 \) vanishes at \( x = -1 \) and \( x = 1 \), so these are the turning points. The red points mark the local maximum at \( (-1, 4) \), where the graph changes from increasing to decreasing, and the local minimum at \( (1, 0) \), where the graph changes from decreasing to increasing—the latter coinciding with the even-multiplicity root where the graph touches the x-axis. The green point at \( (-2, 0) \) marks the odd-multiplicity root where the graph crosses the x-axis, showing how the turning points relate to the local behavior of the function.
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
