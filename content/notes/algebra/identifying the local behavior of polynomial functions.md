+++
title = "Identifying the Local Behavior of Polynomial Functions"
description = ""
date = 2026-12-06T05:59:15+08:00
draft = false
type = "notes"
weight = 100
summary = ""
topic_id = ""
variation = "procedure"
subjects = ["algebra"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++




[task-instruction title="Task Instruction - DeepSeek"]
definition of identifying the local behavior of polynomial functions with simple abstract procedural explanations in the first paragraph, with variables placed in the prose, while the longer mathematical expressions be displayed in the center of the individual lines, then a concrete example of identifying the local behavior of a polynomial function, with concise explanations for each of the identification steps, also make sure the polynomials should be displayed in the center of the individual lines, while the variables should be placed in the prose.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
Identifying the local behavior of a polynomial function means determining how the function behaves near a particular point—typically near its roots and turning points—rather than at the far ends of its graph. The abstract procedure is: first, find the roots of the polynomial by solving where the function equals zero; second, determine the multiplicity of each root by examining how many times its factor appears; third, use the multiplicity to decide whether the graph crosses the x-axis (odd multiplicity) or touches it and turns back (even multiplicity); fourth, locate turning points by finding where the function changes from increasing to decreasing or vice versa; and fifth, describe the sign and shape of the graph on intervals between these key points. For a polynomial

\[
f(x) = a_n x^n + \dots + a_1 x + a_0
\]

the local behavior near a root \( r \) with factor \( (x - r)^m \) is governed by the multiplicity \( m \).

A concrete example is identifying the local behavior of

\[
f(x) = (x - 1)^2 (x + 2)
\]

**Step 1 — Find the roots:** Set the function equal to zero and solve each factor.

\[
(x - 1)^2 = 0 \Rightarrow x = 1, \quad (x + 2) = 0 \Rightarrow x = -2
\]

**Step 2 — Determine the multiplicity of each root:** The factor \( (x - 1) \) appears twice, so the root \( x = 1 \) has multiplicity \( 2 \) (even); the factor \( (x + 2) \) appears once, so the root \( x = -2 \) has multiplicity \( 1 \) (odd).

**Step 3 — Determine crossing or touching behavior:** At \( x = 1 \), the even multiplicity means the graph touches the x-axis and turns back without crossing; at \( x = -2 \), the odd multiplicity means the graph crosses the x-axis.

**Step 4 — Locate turning points:** The degree is \( 3 \), so there are at most \( 2 \) turning points; one occurs at the touch point \( x = 1 \), and the other lies between the roots.

**Step 5 — Describe the local sign and shape:** Between \( x = -2 \) and \( x = 1 \), the factor \( (x - 1)^2 \) is positive and \( (x + 2) \) is positive, so the function is positive; for \( x > 1 \), both factors are positive, so the function remains positive; for \( x < -2 \), the factor \( (x + 2) \) is negative while \( (x - 1)^2 \) is positive, so the function is negative.

Thus the graph of the polynomial rises to touch the x-axis at \( x = 1 \), crosses the x-axis at \( x = -2 \), and stays above the axis between the roots and to the right of \( x = 1 \), while remaining below the axis to the left of \( x = -2 \).
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
for the above concrete example, make each of the explanations to be more detailed and expressed in plain language, and each of the essential terminology to be self-explanatory, such as 'factor', 'crossing', 'touching', 'turns back', etc in the explainations.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
A concrete example is identifying the local behavior of

\[
f(x) = (x - 1)^2 (x + 2)
\]

**Step 1 — Find the roots:** A root is a value of the variable that makes the whole function equal to zero. Because the function is written as a product of pieces, the whole product is zero whenever any one of those pieces is zero. So we set each piece equal to zero and solve.

\[
(x - 1)^2 = 0 \Rightarrow x = 1, \quad (x + 2) = 0 \Rightarrow x = -2
\]

This tells us the graph meets the horizontal axis at two places: \( x = 1 \) and \( x = -2 \).

**Step 2 — Determine the multiplicity of each root:** A factor is one of the pieces being multiplied together—here the factors are \( (x - 1) \) and \( (x + 2) \). The multiplicity of a root is simply how many times its factor is repeated in the product. The factor \( (x - 1) \) is written twice (because of the square), so the root \( x = 1 \) has multiplicity \( 2 \), which is an even number. The factor \( (x + 2) \) is written only once, so the root \( x = -2 \) has multiplicity \( 1 \), which is an odd number.

**Step 3 — Determine crossing or touching behavior:** "Crossing" means the graph passes through the horizontal axis and comes out on the other side. "Touching" means the graph comes down to the axis, meets it, and then "turns back"—that is, it reverses direction and stays on the same side it came from, without passing through. The rule is: an even multiplicity makes the graph touch and turn back, while an odd multiplicity makes the graph cross. So at \( x = 1 \), the even multiplicity \( 2 \) means the graph touches the axis and turns back without crossing. At \( x = -2 \), the odd multiplicity \( 1 \) means the graph crosses the axis and continues to the other side.

**Step 4 — Locate turning points:** A turning point is a place where the graph changes from going up to going down, or from going down to going up—a peak or a valley. The degree of the polynomial (the highest power of the variable after multiplying everything out) is \( 3 \), so the graph can have at most \( 2 \) turning points. One of them is exactly at the touch point \( x = 1 \), where the graph turns back instead of crossing; the other lies somewhere between the two roots.

**Step 5 — Describe the local sign and shape:** "Sign" here means whether the function's value is positive (graph above the axis) or negative (graph below the axis). We check this on the intervals between and beyond the roots by asking whether each factor is positive or negative there. Between \( x = -2 \) and \( x = 1 \), the factor \( (x - 1)^2 \) is always positive (a square is never negative), and \( (x + 2) \) is positive, so the product is positive and the graph is above the axis. For \( x > 1 \), both factors are positive, so the graph stays above the axis. For \( x < -2 \), the factor \( (x + 2) \) is negative while \( (x - 1)^2 \) is positive, so the product is negative and the graph is below the axis.

Putting it all together: the graph of the polynomial comes up from below the axis on the far left, crosses the axis at \( x = -2 \), stays above the axis as it rises to a peak and then comes back down to touch the axis at \( x = 1 \), turns back there without crossing, and then stays above the axis for all values to the right of \( x = 1 \).
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
python code snippets illustrating the crossing or touching behavior of polynomial functions in each of coding blocks with annotations under each of the coding blocks.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
**Block 1: Odd multiplicity — crossing the x-axis**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = x - 1  # factor (x - 1), multiplicity 1 (odd) -> crosses at x = 1

plt.plot(x, y, label=r'$f(x)=x-1$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter([1], [0], color='red', zorder=5, label='crossing at x = 1')
plt.title('Odd Multiplicity: Crossing the x-axis')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = x - 1 \), whose root \( x = 1 \) has multiplicity \( 1 \) (odd). The red point marks the root, where the graph passes straight through the x-axis from negative to positive, illustrating crossing behavior.

**Block 2: Even multiplicity — touching the x-axis and turning back**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = (x - 1)**2  # factor (x - 1)^2, multiplicity 2 (even) -> touches at x = 1

plt.plot(x, y, label=r'$f(x)=(x-1)^2$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter([1], [0], color='red', zorder=5, label='touching at x = 1')
plt.title('Even Multiplicity: Touching the x-axis')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = (x - 1)^2 \), whose root \( x = 1 \) has multiplicity \( 2 \) (even). The red point marks the root, where the graph comes down to the x-axis, touches it, and turns back upward without crossing, illustrating touching behavior.

**Block 3: Mixed multiplicities — crossing and touching in one polynomial**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-4, 3, 400)
y = (x - 1)**2 * (x + 2)  # touches at x = 1 (even), crosses at x = -2 (odd)

plt.plot(x, y, label=r'$f(x)=(x-1)^2(x+2)$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter([1], [0], color='red', zorder=5, label='touching at x = 1 (even)')
plt.scatter([-2], [0], color='green', zorder=5, label='crossing at x = -2 (odd)')
plt.title('Mixed Multiplicities: Crossing and Touching')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = (x - 1)^2(x + 2) \), which has two roots with different multiplicities. The red point at \( x = 1 \) marks an even-multiplicity root where the graph touches and turns back; the green point at \( x = -2 \) marks an odd-multiplicity root where the graph crosses the x-axis, showing both behaviors in a single polynomial.

**Block 4: Higher even multiplicity — flat touching at the x-axis**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-2, 2, 400)
y = (x - 1)**4  # factor (x - 1)^4, multiplicity 4 (even) -> flat touch at x = 1

plt.plot(x, y, label=r'$f(x)=(x-1)^4$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.scatter([1], [0], color='red', zorder=5, label='flat touching at x = 1')
plt.title('Higher Even Multiplicity: Flatter Touching')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = (x - 1)^4 \), whose root \( x = 1 \) has multiplicity \( 4 \) (even). The red point marks the root, where the graph touches the x-axis and turns back, but the curve is noticeably flatter near the axis than in the multiplicity-\( 2 \) case, illustrating how higher even multiplicities produce a flatter touch.
[/llm-response]



[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
