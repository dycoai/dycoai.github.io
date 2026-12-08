+++
title = "End Behavior of Polynomial Functions"
description = ""
date = 2026-11-30T15:47:47+08:00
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
definition of end behavior of a polynomial function with concise explanations in the first paragraph, a simple example with concise explanations in the second paragraph.
[/task-instruction]


[llm-response title="LLM Response - DeepSeek"]
The end behavior of a polynomial function describes how the graph behaves as \( x \to \infty \) and as \( x \to -\infty \)—that is, whether the two ends of the graph rise or fall. It is determined entirely by the degree (even or odd) and the sign of the leading coefficient, giving four possible patterns: even degree with positive leading coefficient (both ends rise), even degree with negative leading coefficient (both ends fall), odd degree with positive leading coefficient (left end falls, right end rises), and odd degree with negative leading coefficient (left end rises, right end falls).

A simple example is \( f(x) = -2x^3 + 5x - 1 \). The degree is \( 3 \) (odd) and the leading coefficient is \( -2 \) (negative), so the left end rises and the right end falls: as \( x \to -\infty \), \( f(x) \to \infty \), and as \( x \to \infty \), \( f(x) \to -\infty \).
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
four distinct examples illustrating four behavior patterns of polynomial functions with concise explanations in each of four paragraphs.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
**Even degree, positive leading coefficient:** For \( f(x) = 2x^2 - 3x + 1 \), the degree is \( 2 \) (even) and the leading coefficient is \( 2 \) (positive), so both ends rise: as \( x \to \infty \), \( f(x) \to \infty \), and as \( x \to -\infty \), \( f(x) \to \infty \). The graph opens upward on both sides, like a U-shaped parabola.

**Even degree, negative leading coefficient:** For \( f(x) = -x^4 + 2x^2 + 5 \), the degree is \( 4 \) (even) and the leading coefficient is \( -1 \) (negative), so both ends fall: as \( x \to \infty \), \( f(x) \to -\infty \), and as \( x \to -\infty \), \( f(x) \to -\infty \). The graph opens downward on both sides, like an inverted W.

**Odd degree, positive leading coefficient:** For \( f(x) = x^3 - 3x \), the degree is \( 3 \) (odd) and the leading coefficient is \( 1 \) (positive), so the left end falls and the right end rises: as \( x \to -\infty \), \( f(x) \to -\infty \), and as \( x \to \infty \), \( f(x) \to \infty \). The graph descends on the left and ascends on the right, like an upward-sloping S-curve.

**Odd degree, negative leading coefficient:** For \( f(x) = -2x^3 + 5x - 1 \), the degree is \( 3 \) (odd) and the leading coefficient is \( -2 \) (negative), so the left end rises and the right end falls: as \( x \to -\infty \), \( f(x) \to \infty \), and as \( x \to \infty \), \( f(x) \to -\infty \). The graph ascends on the left and descends on the right, like a downward-sloping S-curve.
[/llm-response]



[task-instruction title="Task Instruction - DeepSeek"]
Python code snippets graphing each of previous four polynomial functions in each of four coding blocks with annotations under each of the four coding blocks.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
**Block 1: Even degree, positive leading coefficient — \( f(x) = 2x^2 - 3x + 1 \)**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-5, 5, 400)
y = 2*x**2 - 3*x + 1

plt.plot(x, y, label=r'$f(x)=2x^2-3x+1$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Even Degree, Positive Leading Coefficient')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = 2x^2 - 3x + 1 \) over \( x \in [-5, 5] \), producing an upward-opening parabola. Both ends rise because the degree is even and the leading coefficient \( 2 \) is positive, matching the even-positive end behavior pattern.

**Block 2: Even degree, negative leading coefficient — \( f(x) = -x^4 + 2x^2 + 5 \)**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = -x**4 + 2*x**2 + 5

plt.plot(x, y, label=r'$f(x)=-x^4+2x^2+5$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Even Degree, Negative Leading Coefficient')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = -x^4 + 2x^2 + 5 \) over \( x \in [-3, 3] \), producing an inverted W-shaped curve. Both ends fall because the degree is even and the leading coefficient \( -1 \) is negative, matching the even-negative end behavior pattern.

**Block 3: Odd degree, positive leading coefficient — \( f(x) = x^3 - 3x \)**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = x**3 - 3*x

plt.plot(x, y, label=r'$f(x)=x^3-3x$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Odd Degree, Positive Leading Coefficient')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = x^3 - 3x \) over \( x \in [-3, 3] \), producing an S-shaped curve with two turning points. The left end falls and the right end rises because the degree is odd and the leading coefficient \( 1 \) is positive, matching the odd-positive end behavior pattern.

**Block 4: Odd degree, negative leading coefficient — \( f(x) = -2x^3 + 5x - 1 \)**

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 400)
y = -2*x**3 + 5*x - 1

plt.plot(x, y, label=r'$f(x)=-2x^3+5x-1$')
plt.axhline(0, color='black', linewidth=0.8)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Odd Degree, Negative Leading Coefficient')
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()
```

This block plots \( f(x) = -2x^3 + 5x - 1 \) over \( x \in [-3, 3] \), producing a downward-sloping S-shaped curve. The left end rises and the right end falls because the degree is odd and the leading coefficient \( -2 \) is negative, matching the odd-negative end behavior pattern.
[/llm-response]


[task-instruction title="Task Instruction - DeepSeek"]
describe four end behavior patterns of polynomial functions symbolically with concise explanations in each of four paragraphs, make sure the symbolic expressions should not be displayed in the prose, but in the center of individual lines for longer math expressions, where one line for one symbolic expression.
[/task-instruction]




[llm-response title="LLM Response - DeepSeek"]
**Even degree, positive leading coefficient:** Both ends of the graph rise, so the graph opens upward on both sides like a U-shaped parabola.

\[
x \to \infty,\quad f(x) \to \infty
\]

\[
x \to -\infty,\quad f(x) \to \infty
\]

**Even degree, negative leading coefficient:** Both ends of the graph fall, so the graph opens downward on both sides like an inverted W.

\[
x \to \infty,\quad f(x) \to -\infty
\]

\[
x \to -\infty,\quad f(x) \to -\infty
\]

**Odd degree, positive leading coefficient:** The left end falls and the right end rises, giving an upward-sloping S-curve.

\[
x \to -\infty,\quad f(x) \to -\infty
\]

\[
x \to \infty,\quad f(x) \to \infty
\]

**Odd degree, negative leading coefficient:** The left end rises and the right end falls, giving a downward-sloping S-curve.

\[
x \to -\infty,\quad f(x) \to \infty
\]

\[
x \to \infty,\quad f(x) \to -\infty
\]
[/llm-response]



[task-instruction title="Task Instruction - DeepSeek"]
a concrete example of procedure of identifying the end behavior of a polynomial function with concise explanations for each of the essential steps.
[/task-instruction]



[llm-response title="LLM Response - DeepSeek"]
**Example:** Identify the end behavior of \( f(x) = -3x^5 + 2x^4 - x + 8 \).

**Step 1 — Write the polynomial in standard form:** Arrange terms from highest to lowest degree: \( f(x) = -3x^5 + 2x^4 - x + 8 \). It is already in standard form, so the highest-degree term is easy to locate.

**Step 2 — Identify the degree:** The highest exponent with a nonzero coefficient is \( 5 \), so the degree is \( 5 \), which is odd.

**Step 3 — Identify the leading coefficient:** The coefficient of the highest-degree term \( -3x^5 \) is \( -3 \), which is negative.

**Step 4 — Apply the end behavior rule:** Odd degree means the two ends go in opposite directions, and a negative leading coefficient means the right end falls. Therefore the left end rises and the right end falls.

**Step 5 — State the result symbolically:** As \( x \to -\infty \), \( f(x) \to \infty \), and as \( x \to \infty \), \( f(x) \to -\infty \).
[/llm-response]




[alert]
AI-generated responses may contain errors and should be checked against reliable sources.
[/alert]
