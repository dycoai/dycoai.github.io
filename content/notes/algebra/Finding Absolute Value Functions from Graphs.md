+++
title = "Finding Absolute Value Functions from Graphs"
description = ""
date = 2026-12-26T14:41:25-08:00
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
Understand how to determine the equation of an absolute value function from its graph using the general form \\(f(x)=a|x-h|+k\\), where \\((h,k)\\) represents the vertex, the sign of \\(a\\) determines whether the graph opens upward or downward, and the magnitude \\(|a|\\) determines the steepness of its arms. Learn how to identify the vertex from the graph, determine the sign of \\(a\\) from the opening direction, calculate its value using the slope of the right arm or another known point on the graph, and substitute the resulting parameters into the general form. Recognize how vertical and horizontal shifts, reflections, stretches, and compressions affect the graph, and verify the resulting equation using a known point, as shown through worked examples of an upward-opening absolute value function with a vertical stretch and a downward-opening absolute value function with a vertical compression.
[/learning-task]

[detailed-explanation title="Detailed Explanation"]
Finding the equation of an absolute value function from its graph means matching the graph's visible features to the parts of the general form. The general mathematical form of a transformed absolute value function is

$$
f(x) = a|x - h| + k
$$

where $(h, k)$ is the vertex, the sharp corner where the V-shaped graph changes direction, and $a$ controls how steep the two arms are and whether they open upward or downward. The vertex gives $h$ and $k$ directly: $h$ is the vertex's horizontal position and $k$ is its height. The sign of $a$ is read from the opening direction, with $a > 0$ opening upward like a V and $a < 0$ opening downward like an upside-down V. The size of $a$ is found from the slope of either arm: starting at the vertex, each step of $1$ to the right rises (or falls) by $|a|$, so measuring the rise over a one-unit horizontal run gives $|a|$. Once $h$, $k$, and $a$ are known, substituting them into the general form produces the equation.

**Worked example 1: an upward-opening absolute value graph.** Suppose a clearly labeled graph shows a V-shaped curve with its vertex at $(2, -3)$, opening upward, and passing through the points $(1, -1)$ and $(3, -1)$. The task is to find its equation.

Step 1 — Read the vertex. The sharp corner is at $(2, -3)$, so $h = 2$ and $k = -3$. Substituting these into the general form gives the partial equation

$$
f(x) = a|x - 2| - 3
$$

Step 2 — Determine the sign of $a$. The arms rise on both sides of the vertex, so the graph opens upward, which means $a > 0$.

Step 3 — Measure the steepness. Start at the vertex $(2, -3)$ and move $1$ unit to the right to $x = 3$. The graph is at height $-1$ there, so the rise is

$$
-1 - (-3) = 2
$$

Since a horizontal run of $1$ produces a vertical change of $2$, the value of $|a|$ is $2$, and because $a > 0$, we get $a = 2$.

Step 4 — Write the equation and check. Substituting $a = 2$ gives

$$
f(x) = 2|x - 2| - 3
$$

Checking the left-side point $(1, -1)$ gives $f(1) = 2|1 - 2| - 3 = 2(1) - 3 = -1$, which matches, confirming the equation.

**Worked example 2: a downward-opening absolute value graph with a fractional steepness.** Suppose a clearly labeled graph shows an upside-down V with its vertex at $(-1, 4)$, opening downward, and passing through the points $(1, 3)$ and $(-3, 3)$. The task is to find its equation.

Step 1 — Read the vertex. The sharp corner is at $(-1, 4)$, so $h = -1$ and $k = 4$. Substituting these into the general form gives

$$
f(x) = a|x + 1| + 4
$$

Step 2 — Determine the sign of $a$. The arms fall on both sides of the vertex, so the graph opens downward, which means $a < 0$.

Step 3 — Measure the steepness. Start at the vertex $(-1, 4)$ and move $2$ units to the right to $x = 1$. The graph is at height $3$ there, so the fall is

$$
3 - 4 = -1
$$

The vertical change is $-1$ over a horizontal run of $2$, so the slope of the arm is $\frac{-1}{2} = -\frac{1}{2}$. The steepness $|a|$ is therefore $\frac{1}{2}$, and because $a < 0$, we get $a = -\frac{1}{2}$.

Step 4 — Write the equation and check. Substituting $a = -\frac{1}{2}$ gives

$$
f(x) = -\frac{1}{2}|x + 1| + 4
$$

Checking the left-side point $(-3, 3)$ gives $f(-3) = -\frac{1}{2}|-3 + 1| + 4 = -\frac{1}{2}(2) + 4 = -1 + 4 = 3$, which matches, confirming the equation. Notice that a fractional $|a|$ less than $1$ makes the arms wider and flatter than the basic $|x|$ graph, while a value greater than $1$, as in the first example, makes them steeper.
[/detailed-explanation]



[alert]
Read carefully, think critically, and verify thoroughly.
[/alert]
