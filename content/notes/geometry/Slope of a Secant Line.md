+++
title = "Slope of a Secant Line"
description = ""
date = 2026-12-26T15:11:17-08:00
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
variation = "definition"
subjects = ["geometry","algebra","precalculus","calculus"]
math = true
related_topics = []

# Optional URL settings; uncomment when needed.
# slug = ""
# url = ""
# aliases = []
+++






[learning-task title="Learning Task"]
Understand what the slope of a secant line is—the slope of the straight line passing through two distinct points \\((x_1,f(x_1))\\) and \\((x_2,f(x_2))\\) on the graph of a function, calculated using the formula \\(m=\frac{f(x_2)-f(x_1)}{x_2-x_1}\\), where \\(x_1\neq x_2\\)—and how it represents the average rate of change of the function between the two input values. Learn how to calculate the secant slope by evaluating the function at both inputs, finding the differences in outputs and inputs, and dividing the change in output by the change in input. Recognize the meaning of positive, negative, and zero slopes and understand that the secant slope describes the overall change between two points rather than the behavior at any individual point, as shown through worked examples of a quadratic function with a positive secant slope and a cubic function with a zero secant slope despite variations in function values between the selected inputs.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
The slope of a secant line is the steepness of the straight line that passes through two distinct points on the graph of a function, and it measures how much the output changes on average between those two inputs. For a function $f$ and two distinct input values $x_1$ and $x_2$, the two points on the graph are $(x_1, f(x_1))$ and $(x_2, f(x_2))$, and the slope of the secant line through them is given by the general formula

$$
m = \frac{f(x_2) - f(x_1)}{x_2 - x_1}
$$

The numerator $f(x_2) - f(x_1)$ is the change in output, often called the rise, and the denominator $x_2 - x_1$ is the change in input, often called the run. Because this slope compares the total change in output to the total change in input over the interval from $x_1$ to $x_2$, it is exactly the average rate of change of the function on that interval. A positive slope means the function rises on average, a negative slope means it falls on average, and a slope of zero means the outputs at the two inputs are equal, even though the function may have risen and fallen in between. The secant line's slope describes only the average behavior over the whole interval, not the steepness at any single point.

**Worked example 1: a secant line on a quadratic function.** Suppose $f(x) = x^2$ and we want the slope of the secant line between $x_1 = 1$ and $x_2 = 4$.

Step 1 — Find the two output values. Substitute each input into the function: $f(1) = 1^2 = 1$ and $f(4) = 4^2 = 16$, so the two points are $(1, 1)$ and $(4, 16)$.

Step 2 — Compute the change in output. Subtract the first output from the second:

$$
f(4) - f(1) = 16 - 1 = 15
$$

Step 3 — Compute the change in input. Subtract the first input from the second:

$$
x_2 - x_1 = 4 - 1 = 3
$$

Step 4 — Divide the change in output by the change in input. Substituting into the slope formula gives

$$
m = \frac{15}{3} = 5
$$

So the slope of the secant line is $5$, which means that between $x = 1$ and $x = 4$ the function $f(x) = x^2$ rises by $5$ units of output per unit of input on average. This is the average rate of change of $f$ on the interval $[1, 4]$.

**Worked example 2: a secant line with a zero slope on a cubic function.** Suppose $f(x) = x^3 - 3x$ and we want the slope of the secant line between $x_1 = -1$ and $x_2 = 2$.

Step 1 — Find the two output values. Substitute each input: $f(-1) = (-1)^3 - 3(-1) = -1 + 3 = 2$ and $f(2) = 2^3 - 3(2) = 8 - 6 = 2$, so the two points are $(-1, 2)$ and $(2, 2)$.

Step 2 — Compute the change in output. Subtract the first output from the second:

$$
f(2) - f(-1) = 2 - 2 = 0
$$

Step 3 — Compute the change in input. Subtract the first input from the second:

$$
x_2 - x_1 = 2 - (-1) = 3
$$

Step 4 — Divide the change in output by the change in input. Substituting into the slope formula gives

$$
m = \frac{0}{3} = 0
$$

So the slope of the secant line is $0$, which means the secant line is horizontal and the average rate of change of $f$ on the interval $[-1, 2]$ is $0$. The outputs at the two endpoints happen to be equal, even though the function decreases to a local minimum and then increases again; the secant slope captures only the net change in output relative to the change in input, not the variations along the way. As a check with a different pair of inputs, using $x_1 = 0$ and $x_2 = 2$ gives $f(0) = 0$ and $f(2) = 2$, so

$$
m = \frac{2 - 0}{2 - 0} = \frac{2}{2} = 1
$$

which confirms that the secant slope depends on which two inputs are chosen.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
